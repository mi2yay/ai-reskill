'use client';

import { useState, useRef } from 'react';
import { Send, RotateCcw, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { clsx } from 'clsx';

interface PromptSandboxProps {
  title?: string;
  hint?: string;
  systemPrompt?: string;
  placeholder?: string;
  onComplete?: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function PromptSandbox({
  title = 'Prompt Sandbox',
  hint,
  systemPrompt = 'You are a helpful AI tutor for an AI reskilling course. Keep responses educational, concise, and encouraging. Do not answer questions outside of AI, technology, and learning topics.',
  placeholder = 'Type your prompt here…',
  onComplete,
}: PromptSandboxProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rateLimited, setRateLimited] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { role: 'user', content: trimmed };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          systemPrompt,
          model: 'claude-haiku-4-5-20251001',
          maxTokens: 600,
        }),
      });

      if (res.status === 429) {
        setRateLimited(true);
        setError('Rate limit reached. Please wait before sending more messages.');
        setLoading(false);
        return;
      }

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? 'Request failed');
      }

      const data = await res.json();
      const assistantMsg: Message = { role: 'assistant', content: data.text };
      setMessages((prev) => [...prev, assistantMsg]);

      // First successful exchange counts as activity
      if (newMessages.length === 1) onComplete?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to get response. Please try again.');
    } finally {
      setLoading(false);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    setError('');
    setRateLimited(false);
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-primary-50 to-white px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">💬</span>
          <span className="font-semibold text-slate-900">{title}</span>
        </div>
        {messages.length > 0 && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Hint */}
      {hint && messages.length === 0 && (
        <div className="border-b border-dashed border-slate-200 bg-amber-50 px-4 py-3">
          <p className="text-sm text-amber-800">
            <span className="font-medium">Hint: </span>{hint}
          </p>
        </div>
      )}

      {/* Messages */}
      <div className="h-64 overflow-y-auto bg-slate-50 px-4 py-3 space-y-3">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Start typing to chat with the AI…
          </div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={clsx(
              'flex',
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            <div
              className={clsx(
                'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                msg.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-slate-800 border border-slate-200 shadow-sm'
              )}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2.5 text-sm text-slate-400 shadow-sm">
              <span className="inline-flex gap-1">
                <span className="animate-bounce delay-0">·</span>
                <span className="animate-bounce delay-75">·</span>
                <span className="animate-bounce delay-150">·</span>
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 border-t border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 border-t border-slate-200 bg-white px-3 py-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={loading || rateLimited}
          rows={1}
          className="flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-400 disabled:opacity-50"
          style={{ maxHeight: '120px' }}
          onInput={(e) => {
            const el = e.currentTarget;
            el.style.height = 'auto';
            el.style.height = `${el.scrollHeight}px`;
          }}
        />
        <Button
          onClick={sendMessage}
          loading={loading}
          disabled={!input.trim() || rateLimited}
          size="sm"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
