import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import CurriculumVersionModel from '@/models/CurriculumVersion';
import { parseCurriculum } from '@/lib/curriculum-parser';
import fs from 'fs';
import path from 'path';

// GET /api/curriculum/[moduleId] — returns a single module's data
export async function GET(
  _req: NextRequest,
  { params }: { params: { moduleId: string } }
) {
  const { moduleId } = params;

  // Validate module ID format (e.g. BEG-01, INT-05, ADV-10)
  if (!/^[A-Z]+-\d+$/.test(moduleId)) {
    return NextResponse.json({ error: 'Invalid module ID format' }, { status: 400 });
  }

  try {
    await connectDB();

    const activeVersion = await CurriculumVersionModel.findOne({ isActive: true }).lean();
    let markdownContent: string;

    if (activeVersion) {
      markdownContent = activeVersion.content;
    } else {
      const filePath = path.join(process.cwd(), 'public', 'curriculum', 'ai_reskilling_curriculum.md');
      if (!fs.existsSync(filePath)) {
        return NextResponse.json({ error: 'Curriculum not found' }, { status: 404 });
      }
      markdownContent = fs.readFileSync(filePath, 'utf-8');
    }

    const curriculum = parseCurriculum(markdownContent);

    // Find the module across all levels
    let foundModule = null;
    for (const level of curriculum.levels) {
      foundModule = level.modules.find((m) => m.id === moduleId.toUpperCase());
      if (foundModule) break;
    }

    if (!foundModule) {
      return NextResponse.json({ error: `Module ${moduleId} not found` }, { status: 404 });
    }

    return NextResponse.json({ module: foundModule }, { status: 200 });
  } catch (error) {
    console.error(`[GET /api/curriculum/${moduleId}]`, error);
    return NextResponse.json({ error: 'Failed to load module' }, { status: 500 });
  }
}
