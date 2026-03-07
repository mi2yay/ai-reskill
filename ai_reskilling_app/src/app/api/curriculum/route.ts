import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import CurriculumVersionModel from '@/models/CurriculumVersion';
import { parseCurriculum } from '@/lib/curriculum-parser';
import fs from 'fs';
import path from 'path';

// GET /api/curriculum — returns the active parsed curriculum
export async function GET(_req: NextRequest) {
  try {
    await connectDB();

    // Try DB first (admin-uploaded version)
    const activeVersion = await CurriculumVersionModel.findOne({ isActive: true }).lean();

    let markdownContent: string;

    if (activeVersion) {
      markdownContent = activeVersion.content;
    } else {
      // Fall back to the bundled curriculum file in public/curriculum/
      const filePath = path.join(process.cwd(), 'public', 'curriculum', 'ai_reskilling_curriculum.md');
      if (!fs.existsSync(filePath)) {
        return NextResponse.json(
          { error: 'No curriculum available. Please upload a curriculum file.' },
          { status: 404 }
        );
      }
      markdownContent = fs.readFileSync(filePath, 'utf-8');
    }

    const curriculum = parseCurriculum(markdownContent);

    return NextResponse.json(
      {
        curriculum,
        source: activeVersion ? 'database' : 'file',
        version: activeVersion?.version ?? curriculum.version,
      },
      {
        status: 200,
        headers: {
          // Cache for 60 seconds on the CDN, re-validate in background
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    );
  } catch (error) {
    console.error('[GET /api/curriculum]', error);
    return NextResponse.json({ error: 'Failed to load curriculum' }, { status: 500 });
  }
}
