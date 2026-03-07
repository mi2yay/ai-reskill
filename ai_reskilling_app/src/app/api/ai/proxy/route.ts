import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import Anthropic from '@anthropic-ai/sdk';
import { authOptions } from '@/lib/auth';

// Simple in-memory rate limiter (per user, per hour)
// In production, replace with Redis-backed rate limiting
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const RATE_LIMIT = parseInt(process.env.AI_PROXY_RATE_LIMIT ?? '20', 10);
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_INPUT_LENGTH = 4000; // characters

const ProxyRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(MAX_INPUT_LENGTH),
      })
    )
    .min(1)
    .max(20),
  systemPrompt: z.string().max(2000).optional(),
  model: z.enum(['claude-haiku-4-5-20251001', 'claude-sonnet-4-6']).default('claude-haiku-4-5-20251001'),
  maxTokens: z.number().int().min(100).max(2000).default(500),
});

function checkRateLimit(userId: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const existing = rateLimitMap.get(userId);

  if (!existing || existing.resetAt < now) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT - 1 };
  }

  if (existing.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  existing.count += 1;
  return { allowed: true, remaining: RATE_LIMIT - existing.count };
}

// POST /api/ai/proxy — proxies requests to the Anthropic API
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { allowed, remaining } = checkRateLimit(session.user.id);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please wait before sending more requests.' },
      {
        status: 429,
        headers: { 'X-RateLimit-Remaining': '0', 'Retry-After': '3600' },
      }
    );
  }

  try {
    const body = await req.json();
    const parsed = ProxyRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const { messages, systemPrompt, model, maxTokens } = parsed.data;

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'AI service is not configured on this server.' },
        { status: 503 }
      );
    }

    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages,
    });

    const text = response.content[0]?.type === 'text' ? response.content[0].text : '';

    return NextResponse.json(
      { text, usage: response.usage },
      { headers: { 'X-RateLimit-Remaining': String(remaining) } }
    );
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `AI API error: ${error.message}` },
        { status: error.status ?? 500 }
      );
    }
    console.error('[POST /api/ai/proxy]', error);
    return NextResponse.json({ error: 'Failed to call AI service' }, { status: 500 });
  }
}
