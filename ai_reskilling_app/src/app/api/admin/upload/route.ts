import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import crypto from 'crypto';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import CurriculumVersionModel from '@/models/CurriculumVersion';
import UserModel from '@/models/User';
import { parseCurriculum } from '@/lib/curriculum-parser';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

// POST /api/admin/upload — upload a new curriculum markdown file
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectDB();

  // Verify admin role in DB (don't rely solely on JWT)
  const user = await UserModel.findById(session.user.id).lean();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden: admin only' }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('curriculum') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided. Use field name "curriculum".' }, { status: 400 });
    }

    if (!file.name.endsWith('.md')) {
      return NextResponse.json({ error: 'Only Markdown (.md) files are accepted.' }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: 'File size exceeds 5 MB limit.' }, { status: 400 });
    }

    const content = await file.text();

    // Validate that the file looks like our curriculum format
    if (!content.includes('# Level') || !content.includes('## Module')) {
      return NextResponse.json(
        { error: 'File does not appear to be a valid AI Reskilling curriculum.' },
        { status: 422 }
      );
    }

    // Parse to verify it produces at least one module
    const parsed = parseCurriculum(content);
    const totalModules = parsed.levels.reduce((sum, l) => sum + l.modules.length, 0);
    if (totalModules === 0) {
      return NextResponse.json(
        { error: 'Curriculum parsed successfully but no modules were found. Check heading structure.' },
        { status: 422 }
      );
    }

    const checksum = crypto.createHash('md5').update(content).digest('hex');
    const sizeBytes = Buffer.byteLength(content, 'utf-8');

    // Deactivate all current versions
    await CurriculumVersionModel.updateMany({ isActive: true }, { $set: { isActive: false } });

    // Upsert by checksum — prevent duplicate content
    const newVersion = await CurriculumVersionModel.findOneAndUpdate(
      { checksum },
      {
        $set: {
          version: parsed.version,
          content,
          filename: file.name,
          isActive: true,
          uploadedBy: session.user.id,
          uploadedAt: new Date(),
          sizeBytes,
          checksum,
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      message: 'Curriculum uploaded and activated.',
      version: newVersion.version,
      totalLevels: parsed.levels.length,
      totalModules,
      sizeBytes,
    });
  } catch (error) {
    console.error('[POST /api/admin/upload]', error);
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
  }
}

// GET /api/admin/upload — list all uploaded versions
export async function GET(_req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectDB();
  const user = await UserModel.findById(session.user.id).lean();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const versions = await CurriculumVersionModel.find(
    {},
    { content: 0 } // exclude raw content from listing
  )
    .sort({ uploadedAt: -1 })
    .limit(20)
    .lean();

  return NextResponse.json({ versions });
}
