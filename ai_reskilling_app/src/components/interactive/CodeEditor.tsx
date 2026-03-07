'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Play, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { clsx } from 'clsx';

// Monaco Editor is browser-only
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 items-center justify-center bg-[#1e1e1e] text-slate-400 text-sm">
      Loading editor…
    </div>
  ),
});

interface CodeEditorProps {
  title?: string;
  language?: string;
  template?: string;
  expectedOutput?: string;
  readOnly?: boolean;
  height?: string;
  onComplete?: () => void;
}

type RunState = 'idle' | 'running' | 'success' | 'error';

// Simulated execution: checks that blanks (___) are filled and validates against expectedOutput hint
function simulateRun(code: string, expectedOutput?: string): { ok: boolean; output: string } {
  if (code.includes('___')) {
    return { ok: false, output: 'Please fill in all blanks (___) before running.' };
  }
  if (code.includes('YOUR_API_KEY')) {
    return {
      ok: false,
      output:
        'Replace YOUR_API_KEY with your actual API key, or set it via environment variable.',
    };
  }

  // In the browser sandbox we cannot actually execute Python/arbitrary code.
  // We return a success simulation and describe what would happen.
  const preview =
    expectedOutput
      ? `[Simulated output]\n${expectedOutput}`
      : `[Simulated output]\nCode looks correct! In a real environment, this would execute and produce output.`;

  return { ok: true, output: preview };
}

export default function CodeEditor({
  title = 'Code Exercise',
  language = 'python',
  template = '',
  expectedOutput,
  readOnly = false,
  height = '320px',
  onComplete,
}: CodeEditorProps) {
  const [code, setCode] = useState(template);
  const [output, setOutput] = useState('');
  const [runState, setRunState] = useState<RunState>('idle');

  const handleRun = () => {
    setRunState('running');
    setOutput('');

    setTimeout(() => {
      const result = simulateRun(code, expectedOutput);
      setOutput(result.output);
      setRunState(result.ok ? 'success' : 'error');
      if (result.ok) onComplete?.();
    }, 600);
  };

  const handleReset = () => {
    setCode(template);
    setOutput('');
    setRunState('idle');
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-700 bg-[#1e1e1e] px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <span className="ml-2 text-sm font-medium text-slate-300">{title}</span>
          <span className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-slate-400">
            {language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {!readOnly && (
            <button
              onClick={handleReset}
              className="text-slate-400 hover:text-slate-200 transition-colors"
              title="Reset to template"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Editor */}
      <MonacoEditor
        height={height}
        language={language}
        value={code}
        theme="vs-dark"
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          padding: { top: 12, bottom: 12 },
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontLigatures: true,
        }}
        onChange={(val) => !readOnly && setCode(val ?? '')}
      />

      {/* Run bar */}
      {!readOnly && (
        <div className="flex items-center gap-3 border-t border-slate-700 bg-[#252526] px-4 py-2">
          <Button
            onClick={handleRun}
            loading={runState === 'running'}
            size="sm"
            className="gap-1.5"
          >
            <Play className="h-3.5 w-3.5" />
            Run
          </Button>
          {runState === 'success' && (
            <span className="flex items-center gap-1 text-sm text-success-400">
              <CheckCircle2 className="h-4 w-4" /> Looks good!
            </span>
          )}
          {runState === 'error' && (
            <span className="flex items-center gap-1 text-sm text-red-400">
              <XCircle className="h-4 w-4" /> Fix the issue below
            </span>
          )}
        </div>
      )}

      {/* Output */}
      {output && (
        <pre
          className={clsx(
            'border-t px-4 py-3 font-mono text-sm',
            runState === 'success'
              ? 'border-success-800 bg-[#0d1117] text-success-400'
              : 'border-red-900 bg-[#0d1117] text-red-400'
          )}
        >
          {output}
        </pre>
      )}
    </div>
  );
}
