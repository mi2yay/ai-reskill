import { parseCurriculum, parseInteractiveTag, preprocessForRendering } from '@/lib/curriculum-parser';

// ── Minimal curriculum fixture ────────────────────────────────────────────────
const MINIMAL_CURRICULUM = `
# AI Reskilling Curriculum
<!-- CURRICULUM VERSION: 2.0 | Last updated: 2026-01-01 -->

# Level 1: Beginner
<!-- LEVEL_DESCRIPTION: No prior experience required. -->

---

## Module 1: What Is AI?
<!-- MODULE_ID: BEG-01 -->
<!-- SOURCE_REFS: [TOKYO_METRO], [UTOKYO] -->

### Objective
Understand the definition of AI.

### Key Topics
1. **What is Artificial Intelligence?**

### Lesson Structure
#### Lesson 1.1 — AI All Around You
Some content.
<!-- INTERACTIVE: quiz_widget | id="beg-01-quiz-1" | questions=5 | type=multiple_choice -->

#### Lesson 1.2 — Generative AI
More content.

### Hands-On Activities
Some hands-on content.

### Assessment
<!-- INTERACTIVE: quiz_widget | id="beg-01-assessment" | questions=10 | pass_score=70 -->

---

## Module 2: How AI Learns
<!-- MODULE_ID: BEG-02 -->
<!-- SOURCE_REFS: [UTOKYO], [GOOGLE] -->

### Objective
Understand machine learning basics.

### Lesson Structure
#### Lesson 2.1 — Data Basics
Content here.

### Assessment
<!-- INTERACTIVE: quiz_widget | id="beg-02-assessment" | questions=8 -->

---

# Level 2: Intermediate
<!-- LEVEL_DESCRIPTION: Assumes Beginner level complete. -->

---

## Module 5: Introduction to AI Agents
<!-- MODULE_ID: INT-05 -->
<!-- SOURCE_REFS: [SPEAKERDECK], [ANTHROPIC] -->

### Objective
Understand what AI agents are.

### Lesson Structure
#### Lesson 5.1 — Agents vs Chatbots
Content.

---
`;

describe('parseCurriculum', () => {
  const result = parseCurriculum(MINIMAL_CURRICULUM);

  test('extracts version correctly', () => {
    expect(result.version).toBe('2.0');
  });

  test('extracts correct number of levels', () => {
    expect(result.levels).toHaveLength(2);
  });

  test('first level is Beginner', () => {
    expect(result.levels[0].id).toBe('beginner');
    expect(result.levels[0].name).toContain('Beginner');
  });

  test('second level is Intermediate', () => {
    expect(result.levels[1].id).toBe('intermediate');
  });

  test('Beginner level has 2 modules', () => {
    expect(result.levels[0].modules).toHaveLength(2);
  });

  test('first module has correct ID', () => {
    expect(result.levels[0].modules[0].id).toBe('BEG-01');
  });

  test('first module has correct title', () => {
    expect(result.levels[0].modules[0].title).toContain('What Is AI');
  });

  test('first module extracts sources', () => {
    expect(result.levels[0].modules[0].sources).toContain('TOKYO_METRO');
    expect(result.levels[0].modules[0].sources).toContain('UTOKYO');
  });

  test('first module extracts objective', () => {
    expect(result.levels[0].modules[0].objective).toContain('definition of AI');
  });

  test('first module has 2 lessons', () => {
    expect(result.levels[0].modules[0].lessons).toHaveLength(2);
  });

  test('lesson has correct number and title', () => {
    const lesson = result.levels[0].modules[0].lessons[0];
    expect(lesson.lessonNumber).toBe('1.1');
    expect(lesson.title).toContain('AI All Around You');
  });

  test('Intermediate level module is parsed', () => {
    expect(result.levels[1].modules[0].id).toBe('INT-05');
    expect(result.levels[1].modules[0].level).toBe('intermediate');
  });
});

describe('parseInteractiveTag', () => {
  test('parses simple tag with id', () => {
    const result = parseInteractiveTag('quiz_widget | id="beg-01-quiz-1" | questions=5');
    expect(result.type).toBe('quiz_widget');
    expect(result.id).toBe('beg-01-quiz-1');
    expect(result.props.questions).toBe('5');
  });

  test('parses tag with multiple quoted props', () => {
    const result = parseInteractiveTag(
      'code_editor | id="int-06-code-1" | title="First API Call" | language="python"'
    );
    expect(result.type).toBe('code_editor');
    expect(result.id).toBe('int-06-code-1');
    expect(result.props.title).toBe('First API Call');
    expect(result.props.language).toBe('python');
  });

  test('handles tag without pipe separator gracefully', () => {
    const result = parseInteractiveTag('simple_widget');
    expect(result.type).toBe('simple_widget');
    expect(result.props).toEqual({});
  });

  test('id is not in props after extraction', () => {
    const result = parseInteractiveTag('quiz_widget | id="my-quiz" | questions=3');
    expect(result.props.id).toBeUndefined();
    expect(result.id).toBe('my-quiz');
  });
});

describe('preprocessForRendering', () => {
  test('converts INTERACTIVE comments to code fences', () => {
    const input = '<!-- INTERACTIVE: quiz_widget | id="test-quiz" | questions=5 -->';
    const output = preprocessForRendering(input);
    expect(output).toContain('```interactive');
    expect(output).toContain('"type":"quiz_widget"');
    expect(output).toContain('"id":"test-quiz"');
    expect(output).not.toContain('<!-- INTERACTIVE:');
  });

  test('removes MODULE_ID and SOURCE_REFS comments', () => {
    const input = `
<!-- MODULE_ID: BEG-01 -->
<!-- SOURCE_REFS: [GOOGLE] -->
Some content.
    `;
    const output = preprocessForRendering(input);
    expect(output).not.toContain('MODULE_ID');
    expect(output).not.toContain('SOURCE_REFS');
    expect(output).toContain('Some content.');
  });

  test('does not modify regular markdown content', () => {
    const input = `
## Regular Heading

Regular paragraph with **bold** and \`code\`.
    `;
    const output = preprocessForRendering(input);
    expect(output).toContain('## Regular Heading');
    expect(output).toContain('**bold**');
  });

  test('handles multiple INTERACTIVE comments', () => {
    const input = `
<!-- INTERACTIVE: quiz_widget | id="q1" -->
<!-- INTERACTIVE: code_editor | id="c1" | language="python" -->
    `;
    const output = preprocessForRendering(input);
    const fenceCount = (output.match(/```interactive/g) ?? []).length;
    expect(fenceCount).toBe(2);
  });
});
