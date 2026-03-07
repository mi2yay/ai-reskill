import { CurriculumData, InteractiveElement, Level, Lesson, Module } from '@/types/curriculum';

// ─── Public API ───────────────────────────────────────────────────────────────

export function parseCurriculum(markdown: string): CurriculumData {
  const version = extractVersion(markdown);
  const levels = extractLevels(markdown);
  return { version, levels };
}

// Pre-process markdown for rendering: converts <!-- INTERACTIVE: ... --> into
// fenced code blocks that react-markdown's code renderer can pick up.
export function preprocessForRendering(content: string): string {
  return content
    .replace(/<!--\s*INTERACTIVE:\s*([\s\S]+?)\s*-->/g, (_, raw) => {
      try {
        const element = parseInteractiveTag(raw);
        return `\`\`\`interactive\n${JSON.stringify(element)}\n\`\`\``;
      } catch {
        return ''; // skip malformed interactive tags
      }
    })
    .replace(/<!--\s*MODULE_ID:.*?-->/g, '')
    .replace(/<!--\s*SOURCE_REFS:.*?-->/g, '')
    .replace(/<!--\s*LEVEL_DESCRIPTION:.*?-->/g, '')
    .replace(/<!--\s*CURRICULUM VERSION:.*?-->/g, '')
    .replace(/<!--\s*MAINTAINER NOTE:.*?-->/g, '');
}

// ─── Internal Helpers ─────────────────────────────────────────────────────────

function extractVersion(markdown: string): string {
  const match = markdown.match(/CURRICULUM VERSION:\s*([\d.]+)/);
  return match ? match[1] : '1.0';
}

function extractLevels(markdown: string): Level[] {
  // Split at every "# Level N:" heading
  const chunks = markdown.split(/(?=^# Level \d+:)/m);
  const levels: Level[] = [];

  for (const chunk of chunks) {
    if (!chunk.trimStart().startsWith('# Level')) continue;

    const nameMatch = chunk.match(/^# Level \d+:\s*(.+)/m);
    if (!nameMatch) continue;

    const name = nameMatch[1].trim();
    const id = deriveLevelId(name);

    const descMatch = chunk.match(/<!--\s*LEVEL_DESCRIPTION:\s*(.+?)\s*-->/);
    const description = descMatch ? descMatch[1].trim() : '';

    const modules = extractModules(chunk, id);
    if (modules.length > 0) {
      levels.push({ id, name, description, modules });
    }
  }

  return levels;
}

function deriveLevelId(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('beginner')) return 'beginner';
  if (lower.includes('intermediate')) return 'intermediate';
  if (lower.includes('advanced')) return 'advanced';
  return lower.replace(/\s+/g, '-');
}

function extractModules(levelContent: string, levelId: string): Module[] {
  // Split at every "## Module N:" heading
  const chunks = levelContent.split(/(?=^## Module \d+:)/m);
  const modules: Module[] = [];

  for (const chunk of chunks) {
    if (!chunk.trimStart().startsWith('## Module')) continue;

    const idMatch = chunk.match(/<!--\s*MODULE_ID:\s*([A-Z]+-\d+)\s*-->/);
    if (!idMatch) continue; // skip non-module sections like ## Overview

    const titleMatch = chunk.match(/^## Module \d+:\s*(.+)/m);
    if (!titleMatch) continue;

    const id = idMatch[1];
    const title = titleMatch[1].trim();

    const sourceMatch = chunk.match(/<!--\s*SOURCE_REFS:\s*(.+?)\s*-->/);
    const sources = sourceMatch
      ? (sourceMatch[1].match(/\[[A-Z_]+\]/g) ?? []).map((s) => s.slice(1, -1))
      : [];

    const objectiveMatch = chunk.match(
      /### Objective\s*\n+([\s\S]+?)(?=\n### (?:Key Topics|Lesson|Hands|Assessment)|---|\n# |$)/
    );
    const objective = objectiveMatch ? objectiveMatch[1].trim() : '';

    const estimatedHours = extractEstimatedHours(chunk, id);
    const lessons = extractLessons(chunk, id);
    const content = preprocessForRendering(chunk);

    modules.push({ id, title, level: levelId, objective, sources, estimatedHours, lessons, content });
  }

  return modules;
}

function extractEstimatedHours(content: string, moduleId: string): number {
  // Look for the module in the summary table: | ADV-10 | ... | 4h |
  const pattern = new RegExp(`\\|\\s*\`?${moduleId}\`?\\s*\\|[^|]+\\|[^|]+\\|\\s*([\\d.]+)h`);
  const match = content.match(pattern);
  return match ? parseFloat(match[1]) : 2;
}

function extractLessons(moduleContent: string, moduleId: string): Lesson[] {
  // Lessons are #### headings within the Lesson Structure section
  const structureMatch = moduleContent.match(
    /### Lesson Structure\s*\n+([\s\S]+?)(?=\n### (?:Hands-On|Assessment)|---|\n## |$)/
  );
  if (!structureMatch) return [];

  const structureContent = structureMatch[1];
  const lessonPattern = /^#### Lesson ([\d.]+)\s*[—–-]+\s*(.+)/gm;
  const lessons: Lesson[] = [];
  let match: RegExpExecArray | null;

  while ((match = lessonPattern.exec(structureContent)) !== null) {
    const lessonNumber = match[1];
    const title = match[2].trim();
    const lessonId = `${moduleId}-L${lessonNumber.replace('.', '-')}`;

    // Extract interactive elements belonging to this lesson
    const nextLessonIdx = lessonPattern.lastIndex;
    const lessonSlice = structureContent.slice(match.index, nextLessonIdx || undefined);
    const interactiveElements = extractInteractiveElements(lessonSlice);

    lessons.push({ id: lessonId, lessonNumber, title, interactiveElements });
  }

  return lessons;
}

function extractInteractiveElements(content: string): InteractiveElement[] {
  const elements: InteractiveElement[] = [];
  const pattern = /<!--\s*INTERACTIVE:\s*([\s\S]+?)\s*-->/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(content)) !== null) {
    try {
      elements.push(parseInteractiveTag(match[1]));
    } catch {
      // skip malformed
    }
  }

  return elements;
}

// Parses: "quiz_widget | id="beg-01-quiz-1" | questions=5 | type=multiple_choice"
export function parseInteractiveTag(raw: string): InteractiveElement {
  const trimmed = raw.trim();
  const firstPipe = trimmed.indexOf(' | ');

  if (firstPipe === -1) {
    return { type: trimmed, id: `${trimmed}-${Date.now()}`, props: {} };
  }

  const type = trimmed.slice(0, firstPipe).trim();
  const rest = trimmed.slice(firstPipe + 3);
  const props = parseProps(rest);
  const id = props.id ?? `${type}-${Date.now()}`;
  const { id: _id, ...remainingProps } = props;

  return { type, id, props: remainingProps };
}

// State-machine prop parser that handles quoted values (including multi-line)
function parseProps(propsStr: string): Record<string, string> {
  const result: Record<string, string> = {};
  let i = 0;

  while (i < propsStr.length) {
    // Skip whitespace, pipes, newlines between props
    while (i < propsStr.length && /[\s|]/.test(propsStr[i])) i++;
    if (i >= propsStr.length) break;

    // Read key
    const keyStart = i;
    while (i < propsStr.length && propsStr[i] !== '=') i++;
    if (i >= propsStr.length) break;
    const key = propsStr.slice(keyStart, i).trim();
    i++; // skip '='

    // Read value
    if (propsStr[i] === '"') {
      i++; // skip opening quote
      let value = '';
      while (i < propsStr.length && propsStr[i] !== '"') {
        value += propsStr[i++];
      }
      i++; // skip closing quote
      result[key] = value;
    } else {
      // Unquoted: read until ' | ' or end of string
      const sepIdx = propsStr.indexOf(' | ', i);
      const end = sepIdx === -1 ? propsStr.length : sepIdx;
      result[key] = propsStr.slice(i, end).trim();
      i = end;
    }
  }

  return result;
}
