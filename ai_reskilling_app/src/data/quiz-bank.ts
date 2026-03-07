import { QuizQuestion } from '@/types/curriculum';

// ─── Quiz Bank ────────────────────────────────────────────────────────────────
// Questions keyed by the quiz `id` from <!-- INTERACTIVE: quiz_widget | id="..." -->
// Add more question sets to match each quiz_widget defined in the curriculum.

export const QUIZ_BANK: Record<string, QuizQuestion[]> = {
  // ── BEG-01: What Is AI? ───────────────────────────────────────────────────

  'beg-01-quiz-1': [
    {
      id: 'beg-01-q1-1',
      quizId: 'beg-01-quiz-1',
      question: 'Which of the following best describes Artificial Intelligence?',
      options: [
        'A fixed set of rules that a computer follows exactly',
        'Software that learns patterns from data to make predictions or decisions',
        'A type of database that stores information',
        'A programming language used to build websites',
      ],
      correctIndex: 1,
      explanation:
        'AI refers to systems that learn from data and adapt their behaviour, unlike rule-based programs that follow fixed instructions.',
    },
    {
      id: 'beg-01-q1-2',
      quizId: 'beg-01-quiz-1',
      question: 'What makes generative AI different from earlier AI systems?',
      options: [
        'It can only classify images',
        'It generates new content (text, images, audio) rather than only classifying existing data',
        'It does not use any training data',
        'It requires manual programming of every response',
      ],
      correctIndex: 1,
      explanation:
        'Generative AI creates new content by learning patterns in large datasets, enabling it to produce text, images, code, and more.',
    },
    {
      id: 'beg-01-q1-3',
      quizId: 'beg-01-quiz-1',
      question: 'Which is an example of "narrow AI"?',
      options: [
        'An AI that can do any task a human can do',
        'A chess-playing program that excels only at chess',
        'A robot that understands all human emotions',
        'An AI that can teach itself new skills without any training',
      ],
      correctIndex: 1,
      explanation:
        'Narrow AI is designed for a specific task. A chess engine is excellent at chess but cannot do anything outside that domain.',
    },
    {
      id: 'beg-01-q1-4',
      quizId: 'beg-01-quiz-1',
      question: 'According to the Tokyo Metropolitan Government materials, what is a key precaution when using generative AI at work?',
      options: [
        'Always trust AI output without checking it',
        'Share confidential company data freely with AI tools',
        'Verify AI-generated output before using it for important decisions',
        'Use AI only for entertainment, never for work tasks',
      ],
      correctIndex: 2,
      explanation:
        'AI can produce incorrect or misleading outputs (hallucinations). Verifying output before acting on it is essential responsible practice.',
    },
    {
      id: 'beg-01-q1-5',
      quizId: 'beg-01-quiz-1',
      question: 'What does the term "training data" refer to?',
      options: [
        'Instructions written by the programmer',
        'The hardware used to run an AI model',
        'The dataset used to teach an AI model to recognise patterns',
        'The final output produced by the AI',
      ],
      correctIndex: 2,
      explanation:
        'Training data is the collection of examples an AI model learns from. The quality and diversity of this data directly affects model performance.',
    },
  ],

  'beg-01-assessment': [
    {
      id: 'beg-01-a-1',
      quizId: 'beg-01-assessment',
      question: 'What is the primary difference between rule-based systems and AI systems?',
      options: [
        'Rule-based systems are faster',
        'AI systems learn patterns from data; rule-based systems follow explicit instructions',
        'Rule-based systems use more computing power',
        'AI systems cannot make mistakes',
      ],
      correctIndex: 1,
      explanation: 'Rule-based systems execute predetermined logic. AI systems learn generalisable patterns from data.',
    },
    {
      id: 'beg-01-a-2',
      quizId: 'beg-01-assessment',
      question: 'Which category does image recognition fall under?',
      options: ['General AI', 'Narrow AI', 'Superintelligence', 'Rule-based AI'],
      correctIndex: 1,
      explanation: 'Image recognition is a narrow AI application — excellent at one specific task.',
    },
    {
      id: 'beg-01-a-3',
      quizId: 'beg-01-assessment',
      question: 'What is an AI "hallucination"?',
      options: [
        'When an AI generates visually creative images',
        'When an AI confidently produces false or fabricated information',
        'When an AI runs out of memory',
        'When an AI refuses to answer a question',
      ],
      correctIndex: 1,
      explanation:
        'Hallucination refers to AI generating plausible-sounding but incorrect facts. This is a key limitation to understand.',
    },
    {
      id: 'beg-01-a-4',
      quizId: 'beg-01-assessment',
      question: 'Which of the following should you NOT input into a public AI tool?',
      options: [
        'A request to summarise a news article',
        'A question about a general programming concept',
        'Confidential customer personal data',
        'A request to draft a blog post on a public topic',
      ],
      correctIndex: 2,
      explanation:
        'Personal and confidential data should never be shared with public AI services due to privacy and data protection concerns.',
    },
    {
      id: 'beg-01-a-5',
      quizId: 'beg-01-assessment',
      question: 'Generative AI can produce which of the following? (Choose the most complete answer)',
      options: [
        'Only text',
        'Only images',
        'Text, images, audio, code, and more',
        'Only structured database records',
      ],
      correctIndex: 2,
      explanation: 'Modern generative AI is multimodal — capable of generating text, images, audio, code, and other content types.',
    },
    {
      id: 'beg-01-a-6',
      quizId: 'beg-01-assessment',
      question: 'What does it mean for AI to be "probabilistic"?',
      options: [
        'AI always gives the same answer to the same question',
        'AI outputs are determined by random chance with no pattern',
        'AI generates outputs based on learned probability distributions, so results may vary',
        'AI requires a probability calculation from the user',
      ],
      correctIndex: 2,
      explanation:
        'LLMs sample from probability distributions, which is why the same prompt can produce slightly different outputs each time.',
    },
    {
      id: 'beg-01-a-7',
      quizId: 'beg-01-assessment',
      question: 'According to the University of Tokyo materials, what are the two main types of training data labels?',
      options: [
        'Digital and analogue',
        'Labeled and unlabeled',
        'Structured and unstructured',
        'Public and private',
      ],
      correctIndex: 1,
      explanation:
        'Labeled data has pre-assigned correct answers (supervised learning). Unlabeled data has no pre-assigned labels (unsupervised learning).',
    },
    {
      id: 'beg-01-a-8',
      quizId: 'beg-01-assessment',
      question: 'Which describes responsible human-AI collaboration?',
      options: [
        'Delegate all decisions to AI without review',
        'Never use AI for any work tasks',
        'Use AI to assist with tasks while maintaining human judgement and oversight',
        'Only use AI when no humans are available',
      ],
      correctIndex: 2,
      explanation:
        'Best practice is to use AI as an assistant that enhances human capability, while humans retain responsibility for outcomes.',
    },
    {
      id: 'beg-01-a-9',
      quizId: 'beg-01-assessment',
      question: 'What does the Tokyo Metropolitan Government recommend as a key step before using AI output in official work?',
      options: [
        'Share the output on social media first',
        'Verify the accuracy and appropriateness of the output',
        'Always use AI output as-is to save time',
        'Get AI output approved by the AI itself',
      ],
      correctIndex: 1,
      explanation: 'The Tokyo Metro materials emphasise verification of AI output as a mandatory step before use in any official capacity.',
    },
    {
      id: 'beg-01-a-10',
      quizId: 'beg-01-assessment',
      question: 'What is "narrow AI" also sometimes called?',
      options: ['General AI', 'Weak AI', 'Strong AI', 'Super AI'],
      correctIndex: 1,
      explanation:
        'Narrow AI is also called "weak AI" — not because it performs poorly, but because it is limited to a specific domain.',
    },
  ],

  // ── BEG-02: How AI Learns ─────────────────────────────────────────────────

  'beg-02-assessment': [
    {
      id: 'beg-02-a-1',
      quizId: 'beg-02-assessment',
      question: 'In supervised learning, what is required for training data?',
      options: [
        'Data with no labels',
        'Data with pre-assigned correct labels or outcomes',
        'Data from the internet only',
        'Data generated by the AI itself',
      ],
      correctIndex: 1,
      explanation:
        'Supervised learning requires labeled examples so the model can learn to map inputs to correct outputs.',
    },
    {
      id: 'beg-02-a-2',
      quizId: 'beg-02-assessment',
      question: 'What is a "token" in the context of Large Language Models?',
      options: [
        'A single character',
        'A complete sentence',
        'A unit of text (roughly a word or word-piece) that the model processes',
        'A security credential',
      ],
      correctIndex: 2,
      explanation:
        'LLMs break text into tokens — roughly words or subwords. The model processes and generates one token at a time.',
    },
    {
      id: 'beg-02-a-3',
      quizId: 'beg-02-assessment',
      question: 'What does "context window" refer to in an LLM?',
      options: [
        'The physical screen size for displaying AI output',
        'The maximum amount of text the model can consider at once',
        'The number of users who can access the model simultaneously',
        'The training dataset size',
      ],
      correctIndex: 1,
      explanation:
        'The context window is the maximum number of tokens (input + output) an LLM can handle in a single interaction.',
    },
    {
      id: 'beg-02-a-4',
      quizId: 'beg-02-assessment',
      question: 'Which statement about model "parameters" is correct?',
      options: [
        'Parameters are the questions users ask the model',
        'Parameters are the learned numerical values that define how the model processes information',
        'Parameters are the physical servers running the model',
        'Parameters are the rules written by programmers',
      ],
      correctIndex: 1,
      explanation:
        'Model parameters (weights) are the millions or billions of numerical values adjusted during training to capture patterns.',
    },
    {
      id: 'beg-02-a-5',
      quizId: 'beg-02-assessment',
      question: 'How does unsupervised learning differ from supervised learning?',
      options: [
        'Unsupervised learning uses labeled data; supervised learning does not',
        'Unsupervised learning finds patterns in unlabeled data without pre-assigned correct answers',
        'Unsupervised learning is always more accurate',
        'Unsupervised learning requires human feedback for every prediction',
      ],
      correctIndex: 1,
      explanation:
        'Unsupervised learning discovers structure in raw, unlabeled data — such as clustering similar items together.',
    },
    {
      id: 'beg-02-a-6',
      quizId: 'beg-02-assessment',
      question: 'What is the purpose of "test data" in ML model development?',
      options: [
        'To train the model',
        'To evaluate model performance on data it has not seen during training',
        'To store user preferences',
        'To speed up model inference',
      ],
      correctIndex: 1,
      explanation:
        'Test data provides an unbiased evaluation of a final model — it must not be used during training.',
    },
    {
      id: 'beg-02-a-7',
      quizId: 'beg-02-assessment',
      question: 'What makes LLMs like Gemini and Claude different from earlier ML models?',
      options: [
        'They use less data',
        'They are trained on massive text datasets and can generate coherent, contextually relevant language',
        'They only classify images',
        'They do not require any training',
      ],
      correctIndex: 1,
      explanation:
        'LLMs are trained on enormous text corpora and use transformer architectures to generate contextually coherent text across many domains.',
    },
    {
      id: 'beg-02-a-8',
      quizId: 'beg-02-assessment',
      question: 'Why is data quality important in AI development?',
      options: [
        'It is not important — quantity matters more',
        'Poor quality data leads to poor model performance and potentially biased outputs',
        'Data quality only matters for image models',
        'Quality data makes training faster regardless of content',
      ],
      correctIndex: 1,
      explanation:
        'The principle "garbage in, garbage out" applies directly. Biased or inaccurate training data produces unreliable models.',
    },
  ],

  // ── BEG-04: AI Foundations ────────────────────────────────────────────────

  'beg-04-assessment': [
    {
      id: 'beg-04-a-1',
      quizId: 'beg-04-assessment',
      question: 'In the AI stack, what is an "API" in the context of AI applications?',
      options: [
        'A type of AI model',
        'An interface that lets developers send requests to an AI model and receive responses',
        'A database format',
        'A visual user interface',
      ],
      correctIndex: 1,
      explanation:
        'An API (Application Programming Interface) is the connection point between your application and an AI model service.',
    },
    {
      id: 'beg-04-a-2',
      quizId: 'beg-04-assessment',
      question: 'What does "temperature" control in an LLM API call?',
      options: [
        'The processing speed of the model',
        'The randomness/creativity of the output — higher values produce more varied responses',
        'The maximum length of the response',
        'The language the model responds in',
      ],
      correctIndex: 1,
      explanation:
        'Temperature (0.0–1.0+) controls output randomness. Low temperature = more deterministic; high temperature = more creative and varied.',
    },
    {
      id: 'beg-04-a-3',
      quizId: 'beg-04-assessment',
      question: 'What is an AI "hallucination" in practical terms?',
      options: [
        'When the AI creates visual imagery',
        'When the AI generates confident-sounding but factually incorrect information',
        'When the AI takes too long to respond',
        'When the AI refuses to answer a question',
      ],
      correctIndex: 1,
      explanation:
        'Hallucinations are a known limitation of LLMs — they can fabricate plausible-sounding facts, citations, or data that do not exist.',
    },
  ],

  // ── INT-05: Introduction to AI Agents ────────────────────────────────────

  'int-05-assessment': [
    {
      id: 'int-05-a-1',
      quizId: 'int-05-assessment',
      question: 'According to the Speaker Deck AI Agent introduction, what is the key capability that distinguishes an agent from a simple chatbot?',
      options: [
        'Agents have larger context windows',
        'Agents can plan multi-step actions, use tools, and reflect on their own outputs to achieve goals',
        'Agents only respond to voice commands',
        'Agents are always connected to the internet',
      ],
      correctIndex: 1,
      explanation:
        'Agents combine planning (goal decomposition), tool use (interacting with external systems), and reflection (self-evaluation) to operate autonomously.',
    },
    {
      id: 'int-05-a-2',
      quizId: 'int-05-assessment',
      question: 'In the Planning/Reflection/Memory framework, what does "Reflection" do?',
      options: [
        'Stores information for future use',
        'Breaks a large goal into smaller steps',
        'Evaluates the agent\'s own output and revises it if needed',
        'Decides which tool to call next',
      ],
      correctIndex: 2,
      explanation:
        'Reflection is a self-evaluation loop: the agent assesses whether its output meets the goal and adjusts if not.',
    },
    {
      id: 'int-05-a-3',
      quizId: 'int-05-assessment',
      question: 'What is "short-term memory" in an AI agent system?',
      options: [
        'Information stored in a permanent database',
        'The context window — information available within the current conversation',
        'A file saved to disk',
        'The user\'s browser history',
      ],
      correctIndex: 1,
      explanation:
        'Short-term memory is the active context window. It is temporary and lost when the conversation ends.',
    },
    {
      id: 'int-05-a-4',
      quizId: 'int-05-assessment',
      question: 'What is a key UI/UX principle when designing human-agent interfaces, per the Speaker Deck materials?',
      options: [
        'Remove all human control points to maximise speed',
        'Make all agent actions invisible to the user',
        'Ensure transparency: users should understand what the agent is doing and retain the ability to intervene',
        'Agents should never ask for user confirmation',
      ],
      correctIndex: 2,
      explanation:
        'Trust and transparency are central to agent UI design. Users need visibility into agent actions and meaningful control points.',
    },
    {
      id: 'int-05-a-5',
      quizId: 'int-05-assessment',
      question: 'In a multi-agent system, what is the role of an "orchestrator"?',
      options: [
        'A subagent that handles a specific tool',
        'A central agent that coordinates tasks, delegates to subagents, and aggregates results',
        'A monitoring system that logs agent outputs',
        'The user interface layer',
      ],
      correctIndex: 1,
      explanation:
        'The orchestrator manages the overall workflow — it breaks tasks down, assigns them to specialised subagents, and synthesises results.',
    },
  ],

  // ── INT-07: LLMs in Practice ──────────────────────────────────────────────

  'int-07-assessment': [
    {
      id: 'int-07-a-1',
      quizId: 'int-07-assessment',
      question: 'What is "few-shot prompting"?',
      options: [
        'Prompting with a very short question',
        'Providing a few examples in the prompt to guide the model\'s response format or behaviour',
        'Using the model with limited compute resources',
        'Running multiple prompts simultaneously',
      ],
      correctIndex: 1,
      explanation:
        'Few-shot prompting includes example input/output pairs in the prompt, helping the model understand the expected pattern without fine-tuning.',
    },
    {
      id: 'int-07-a-2',
      quizId: 'int-07-assessment',
      question: 'What does "chain-of-thought" prompting do?',
      options: [
        'Connects multiple API calls in sequence',
        'Asks the model to show its reasoning step-by-step before giving a final answer',
        'Chains multiple models together',
        'Stores the prompt in a chain of memory blocks',
      ],
      correctIndex: 1,
      explanation:
        'Chain-of-thought prompting improves complex reasoning by instructing the model to think through the problem step-by-step, reducing errors.',
    },
    {
      id: 'int-07-a-3',
      quizId: 'int-07-assessment',
      question: 'Why do LLMs have a "knowledge cutoff"?',
      options: [
        'To protect user privacy',
        'Because the model was trained on data up to a certain date and has no knowledge of events after that',
        'To reduce the cost of API calls',
        'Because the model deletes information over time',
      ],
      correctIndex: 1,
      explanation:
        'LLMs are trained on static datasets with a cutoff date. They cannot access real-time information unless given tools to do so.',
    },
  ],
};

// Helper: get questions for a given quiz ID
export function getQuizQuestions(quizId: string): QuizQuestion[] {
  return QUIZ_BANK[quizId] ?? [];
}

// Helper: check if questions exist for a given quiz ID
export function hasQuizQuestions(quizId: string): boolean {
  return quizId in QUIZ_BANK && QUIZ_BANK[quizId].length > 0;
}
