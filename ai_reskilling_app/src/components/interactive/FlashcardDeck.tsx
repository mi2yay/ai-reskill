'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import Button from '@/components/ui/Button';

interface FlashcardDeckProps {
  title?: string;
  terms: string[];
  onComplete?: () => void;
}

// Hardcoded definitions for AI vocabulary terms used in the curriculum
const TERM_DEFINITIONS: Record<string, string> = {
  token: 'A unit of text (roughly a word or word-piece) that a language model reads and generates, one at a time.',
  prompt: 'The input text or instruction you provide to an AI model to guide its response.',
  completion: 'The AI model\'s output text generated in response to a prompt.',
  temperature: 'A parameter (0.0–1.0+) controlling output randomness. Low = deterministic; high = creative.',
  'context window': 'The maximum total number of tokens (input + output) an LLM can process in one interaction.',
  hallucination: 'When an AI generates confident-sounding but factually incorrect or fabricated information.',
  'fine-tuning': 'Additional training of a pre-trained model on a specific dataset to specialise its behaviour.',
  embedding: 'A dense numerical vector representation of text that captures semantic meaning.',
  inference: 'The process of running a trained model to generate predictions or outputs.',
  model: 'A mathematical function trained on data that maps inputs to outputs. In AI, often an LLM or neural network.',
  API: 'Application Programming Interface — a connection point that lets your application send requests to a service (like an AI model) and receive responses.',
  parameter: 'A learned numerical value inside a model. LLMs have billions of parameters adjusted during training.',
  training: 'The process of exposing a model to data and adjusting its parameters to minimise prediction errors.',
  benchmark: 'A standardised test used to measure and compare AI model performance.',
  multimodal: 'A model or system that processes multiple types of data — e.g., text, images, and audio together.',
};

export default function FlashcardDeck({ title = 'Flashcard Deck', terms, onComplete }: FlashcardDeckProps) {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set());

  const card = terms[current];
  const definition = TERM_DEFINITIONS[card?.toLowerCase()] ?? 'Definition not available in this deck.';
  const progress = Math.round((seen.size / terms.length) * 100);

  const handleFlip = () => {
    setFlipped((f) => !f);
    setSeen((s) => new Set([...s, current]));
    if (seen.size + 1 >= terms.length) onComplete?.();
  };

  const handleNext = () => {
    setFlipped(false);
    setCurrent((c) => (c + 1) % terms.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setCurrent((c) => (c - 1 + terms.length) % terms.length);
  };

  const handleReset = () => {
    setCurrent(0);
    setFlipped(false);
    setSeen(new Set());
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">🃏</span>
          <h3 className="font-semibold text-slate-900">{title}</h3>
        </div>
        <span className="text-sm text-slate-500">
          {seen.size}/{terms.length} seen
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-4 h-1.5 w-full rounded-full bg-slate-100">
        <div
          className="h-1.5 rounded-full bg-primary-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Card */}
      <div
        onClick={handleFlip}
        className="relative mb-4 flex min-h-[180px] cursor-pointer select-none items-center justify-center rounded-xl border-2 border-dashed border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 text-center transition-all hover:border-primary-400"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleFlip()}
        aria-label={flipped ? `Definition: ${definition}` : `Term: ${card}`}
      >
        {!flipped ? (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-primary-400">Term</p>
            <p className="text-2xl font-bold text-primary-700">{card}</p>
            <p className="mt-3 text-xs text-slate-400">Click to reveal definition</p>
          </div>
        ) : (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">Definition</p>
            <p className="text-base leading-relaxed text-slate-800">{definition}</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={handlePrev}>
          <ChevronLeft className="h-4 w-4" />
          Prev
        </Button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">
            {current + 1} / {terms.length}
          </span>
          <button
            onClick={handleReset}
            className="text-slate-400 hover:text-slate-600 transition-colors"
            title="Reset deck"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
        <Button variant="ghost" size="sm" onClick={handleNext}>
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
