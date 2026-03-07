'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

import QuizWidget from '@/components/interactive/QuizWidget';
import CodeEditor from '@/components/interactive/CodeEditor';
import PromptSandbox from '@/components/interactive/PromptSandbox';
import FlashcardDeck from '@/components/interactive/FlashcardDeck';
import type { InteractiveElement } from '@/types/curriculum';

interface MarkdownRendererProps {
  content: string;
  moduleId: string;
  lessonId?: string;
  onLessonComplete?: (lessonId: string, score?: number) => void;
}

// Renders the interactive component matching the element type
function InteractiveComponent({
  element,
  moduleId,
  lessonId,
  onComplete,
}: {
  element: InteractiveElement;
  moduleId: string;
  lessonId: string;
  onComplete?: () => void;
}) {
  const { type, id, props } = element;

  switch (type) {
    case 'quiz_widget':
      return (
        <QuizWidget
          quizId={id}
          moduleId={moduleId}
          lessonId={lessonId}
          title={props.title}
          passScore={props.pass_score ? parseInt(props.pass_score) : 70}
          onComplete={(_score, passed) => { if (passed) onComplete?.(); }}
        />
      );

    case 'code_editor':
      return (
        <CodeEditor
          title={props.title}
          language={props.language ?? 'python'}
          template={props.template ?? '# Write your code here\n'}
          expectedOutput={props.expected_output}
          onComplete={onComplete}
        />
      );

    case 'prompt_sandbox':
      return (
        <PromptSandbox
          title={props.title}
          hint={props.hint}
          onComplete={onComplete}
        />
      );

    case 'flashcard_deck': {
      const terms = props.terms
        ? props.terms.replace(/[\[\]"]/g, '').split(',').map((t) => t.trim())
        : [];
      return (
        <FlashcardDeck
          title={props.title}
          terms={terms}
          onComplete={onComplete}
        />
      );
    }

    // Placeholder for unsupported interactive types
    default:
      return (
        <div className="my-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3">
          <p className="text-sm text-slate-500">
            <span className="font-medium text-slate-700">[Interactive: {type}]</span>{' '}
            {props.title ?? id} — available in the full app.
          </p>
        </div>
      );
  }
}

export default function MarkdownRenderer({
  content,
  moduleId,
  lessonId = 'lesson-default',
  onLessonComplete,
}: MarkdownRendererProps) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-semibold prose-h3:text-xl prose-h4:text-lg prose-a:text-primary-600 prose-code:text-primary-700 prose-code:bg-primary-50 prose-code:rounded prose-code:px-1 prose-pre:bg-transparent prose-pre:p-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, rehypeHighlight]}
        components={{
          // Custom code block renderer: handles 'interactive' language tag
          code({ node, className, children, ...props }) {
            const isInline = !className;
            if (isInline) {
              return (
                <code className="rounded bg-primary-50 px-1.5 py-0.5 text-sm font-mono text-primary-700" {...props}>
                  {children}
                </code>
              );
            }

            const language = className?.replace('language-', '') ?? '';

            if (language === 'interactive') {
              try {
                const element: InteractiveElement = JSON.parse(String(children).trim());
                return (
                  <InteractiveComponent
                    element={element}
                    moduleId={moduleId}
                    lessonId={lessonId}
                    onComplete={() => onLessonComplete?.(element.id)}
                  />
                );
              } catch {
                return (
                  <div className="my-2 text-sm text-red-500">
                    [Interactive element parse error]
                  </div>
                );
              }
            }

            // Regular code block
            return (
              <div className="not-prose my-4 overflow-hidden rounded-lg">
                <pre className={`${className} overflow-x-auto rounded-lg bg-[#0d1117] p-4`}>
                  <code className={`text-sm ${className}`} {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          },

          // Open external links in new tab
          a({ href, children, ...props }) {
            const isExternal = href?.startsWith('http');
            return (
              <a
                href={href}
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-primary-600 underline underline-offset-2 hover:text-primary-800"
                {...props}
              >
                {children}
              </a>
            );
          },

          // Style blockquotes as callouts
          blockquote({ children }) {
            return (
              <blockquote className="not-prose my-4 rounded-lg border-l-4 border-primary-400 bg-primary-50 px-4 py-3 text-sm text-primary-800">
                {children}
              </blockquote>
            );
          },

          // Style tables responsively
          table({ children }) {
            return (
              <div className="not-prose my-4 overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 border border-slate-200 rounded-lg text-sm">
                  {children}
                </table>
              </div>
            );
          },
          th({ children }) {
            return (
              <th className="bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                {children}
              </th>
            );
          },
          td({ children }) {
            return <td className="px-3 py-2 text-slate-700 border-t border-slate-100">{children}</td>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
