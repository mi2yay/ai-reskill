# AI Reskilling App

An interactive, Progate-style web application for AI reskilling. Built on Next.js 14 with in-browser code editors, AI prompt sandboxes, quizzes, progress tracking, and badge awards — all powered by the [AI Reskilling Curriculum](../ai_reskilling_curriculum.md).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router, TypeScript) |
| Styling | Tailwind CSS + @tailwindcss/typography |
| Auth | NextAuth.js v4 (Credentials + Google OAuth) |
| Database | MongoDB + Mongoose |
| Code Editor | Monaco Editor (`@monaco-editor/react`) |
| Markdown | `react-markdown` + `remark-gfm` + `rehype-highlight` |
| AI Proxy | Anthropic Claude API (`@anthropic-ai/sdk`) |
| State | SWR (data fetching + caching) |
| Testing | Jest + React Testing Library |
| CI/CD | GitHub Actions → Vercel |

---

## Project Structure

```
ai_reskilling_app/
├── .github/
│   └── workflows/ci-cd.yml          # CI + Vercel deploy
├── public/
│   └── curriculum/
│       └── ai_reskilling_curriculum.md  # Default curriculum (copy here)
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout (Header, Footer, Providers)
│   │   ├── page.tsx                 # Landing page
│   │   ├── providers.tsx            # SessionProvider wrapper
│   │   ├── globals.css              # Tailwind imports
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── dashboard/page.tsx       # User dashboard
│   │   ├── curriculum/
│   │   │   ├── page.tsx             # All modules overview
│   │   │   └── [moduleId]/page.tsx  # Single module (rendered MD + interactive)
│   │   ├── admin/page.tsx           # Curriculum upload (admin only)
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       ├── auth/register/route.ts
│   │       ├── curriculum/route.ts
│   │       ├── curriculum/[moduleId]/route.ts
│   │       ├── progress/route.ts
│   │       ├── quiz/route.ts
│   │       ├── ai/proxy/route.ts
│   │       └── admin/upload/route.ts
│   ├── components/
│   │   ├── layout/         # Header, Sidebar, Footer
│   │   ├── ui/             # Button, Card, Badge, ProgressBar
│   │   ├── dashboard/      # ProgressCard, BadgeDisplay
│   │   ├── curriculum/     # MarkdownRenderer, ModuleCard
│   │   └── interactive/    # QuizWidget, CodeEditor, PromptSandbox, FlashcardDeck
│   ├── hooks/              # useProgress, useCurriculum, useModule
│   ├── lib/                # mongodb.ts, auth.ts, curriculum-parser.ts
│   ├── models/             # User, Progress, CurriculumVersion
│   ├── data/               # quiz-bank.ts
│   └── types/              # curriculum.ts, user.ts
├── __tests__/
│   ├── lib/curriculum-parser.test.ts
│   ├── api/progress.test.ts
│   └── components/QuizWidget.test.tsx
├── .env.local.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── jest.config.js
```

---

## Setup

### Prerequisites

- Node.js 20+
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com/))
- A Google OAuth app (optional, for Google sign-in)
- An Anthropic API key (optional, for the AI prompt sandbox)

### 1. Clone & install

```bash
git clone https://github.com/your-org/ai_reskilling_app.git
cd ai_reskilling_app
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in:

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `NEXTAUTH_SECRET` | ✅ | Random 32-char string (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | ✅ | `http://localhost:3000` for local dev |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth client secret |
| `ANTHROPIC_API_KEY` | Optional | Enables the AI prompt sandbox |
| `ADMIN_EMAILS` | Optional | Comma-separated admin email addresses |

### 3. Add the curriculum file

Copy the curriculum markdown to the bundled path:

```bash
cp ../ai_reskilling_curriculum.md public/curriculum/ai_reskilling_curriculum.md
```

### 4. Run in development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Updating the Curriculum

The curriculum can be updated **without redeployment** in two ways:

### Option A — Replace the bundled file

Replace `public/curriculum/ai_reskilling_curriculum.md` and redeploy.

### Option B — Admin upload (recommended)

1. Sign in with an admin account (email listed in `ADMIN_EMAILS`)
2. Navigate to `/admin`
3. Upload a new `.md` file
4. The new version is parsed, validated, and activated immediately — no redeploy needed

The app always serves the latest activated DB version (falling back to the bundled file if none exists).

---

## Running Tests

```bash
# All tests
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage
```

Test files live in `__tests__/`:
- `lib/curriculum-parser.test.ts` — parser unit tests
- `api/progress.test.ts` — quiz grading logic tests
- `components/QuizWidget.test.tsx` — component integration tests

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub
2. Import the project at [vercel.com](https://vercel.com)
3. Set all environment variables in Vercel's dashboard
4. Vercel auto-deploys on every push to `main`

**GitHub Actions CI/CD** (`.github/workflows/ci-cd.yml`) runs:
1. `tsc` type-check
2. ESLint
3. Jest tests + coverage
4. `next build` verification
5. Vercel production deploy (main branch only)

For Vercel deploy via Actions, set these GitHub secrets:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### Self-hosted / Docker

```bash
npm run build
npm start
```

---

## Interactive Elements

The curriculum markdown uses `<!-- INTERACTIVE: ... -->` comments that the app parses and renders as React components:

| Type | Component | Description |
|------|-----------|-------------|
| `quiz_widget` | `QuizWidget` | Multi-choice quiz with grading + feedback |
| `code_editor` | `CodeEditor` | Monaco Editor with simulated run |
| `prompt_sandbox` | `PromptSandbox` | Live chat with Claude via `/api/ai/proxy` |
| `flashcard_deck` | `FlashcardDeck` | Spaced-repetition vocabulary cards |
| Others | Placeholder | Shown as "available in full app" stub |

### Adding Quiz Questions

Edit `src/data/quiz-bank.ts` to add questions for new quiz IDs. Questions are keyed by the `id` in the INTERACTIVE comment:

```typescript
// In quiz-bank.ts
'new-quiz-id': [
  {
    id: 'q1',
    quizId: 'new-quiz-id',
    question: 'Your question?',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    explanation: 'Why B is correct.',
  },
],
```

---

## Security Notes

- Passwords are hashed with bcrypt (cost factor 12)
- JWT sessions expire after 30 days
- AI proxy enforces per-user rate limiting (default: 20 requests/hour) and input length limits (4000 chars)
- Admin routes are double-checked against the DB (not just JWT role)
- Input is validated with Zod on all API routes
- Environment variables are never exposed to the client

---

## Source Materials

All curriculum content is based exclusively on:

| ID | Source | URL |
|----|--------|-----|
| GOOGLE | Grow with Google AI | https://grow.google/ai |
| OPENAI | OpenAI Academy | https://academy.openai.com/ |
| ANTHROPIC | Anthropic AI Academy | https://skilljar.com/anthropic |
| DL_AI | DeepLearning.AI | https://www.deeplearning.ai/ |
| TOKYO_METRO | Tokyo Metropolitan Gov. | https://www.metro.tokyo.lg.jp/information/press/2025/12/2025122402 |
| UTOKYO | University of Tokyo | https://www.mi.u-tokyo.ac.jp/6university_consortium.html |
| SPEAKERDECK | AI Agent Intro | https://speakerdeck.com/legalontechnologies/aiagent-introduction |
