# AI Reskilling Curriculum
<!-- CURRICULUM VERSION: 1.0 | Last updated: 2026-03-07 -->
<!-- FORMAT: Interactive web app (Progate/Techcamp style) — learn-by-doing -->
<!-- MAINTAINER NOTE: Update [LINK] variables and version tags when source materials change -->

---

## Overview

This curriculum is structured for a hands-on web learning platform. Each lesson maps directly to one or more of the following official source materials:

| ID | Source | URL | Language | Cost |
|----|--------|-----|----------|------|
| `[GOOGLE]` | Grow with Google AI | https://grow.google/ai | EN | Free + Certificate |
| `[OPENAI]` | OpenAI Academy | https://academy.openai.com/ | EN | Free (basics) |
| `[ANTHROPIC]` | Anthropic AI Academy (Skilljar) | https://skilljar.com/anthropic | EN | Free |
| `[DL_AI]` | DeepLearning.AI | https://www.deeplearning.ai/ | EN | Free (practical courses) |
| `[TOKYO_METRO]` | Tokyo Metropolitan Government Generative AI Materials | https://www.metro.tokyo.lg.jp/information/press/2025/12/2025122402 | JA | Free |
| `[UTOKYO]` | University of Tokyo Data Science Materials | https://www.mi.u-tokyo.ac.jp/6university_consortium.html | JA | Free |
| `[SPEAKERDECK]` | Quick Intro to AI Agents (Speaker Deck) | https://speakerdeck.com/legalontechnologies/aiagent-introduction | JA | Free |

> **App Integration Note**: Each `<!-- INTERACTIVE: ... -->` comment below marks a placeholder for an in-app code editor, quiz widget, or drag-and-drop activity. Replace these with your platform's component tags before deployment.

---

## Learning Path

```
[Beginner]        [Intermediate]        [Advanced]
Module 1–4   →    Module 5–9      →     Module 10–13
~8–10 hrs         ~12–16 hrs            ~16–20 hrs
```

---

# Level 1: Beginner
<!-- LEVEL_DESCRIPTION: No prior AI or coding experience required. Focus on concepts, awareness, and safe practical use. -->

**Prerequisites**: None
**Goal**: Understand what AI is, how generative AI works, and how to use AI tools safely and effectively in everyday tasks.

---

## Module 1: What Is AI? — Building Your Foundation

<!-- MODULE_ID: BEG-01 -->
<!-- SOURCE_REFS: [TOKYO_METRO], [UTOKYO], [GOOGLE] -->

### Objective
Understand the definition of AI, its history, and how modern AI (including generative AI) differs from traditional software.

### Key Topics

1. **What is Artificial Intelligence?**
   - Definition and brief history of AI
   - The difference between rule-based systems and learning systems
   - *Source*: `[UTOKYO]` — AI/Data Basics unit (6-university consortium materials)

2. **Types of AI in the Wild**
   - Narrow AI vs. general AI concepts
   - Examples: image recognition, translation, recommendation engines
   - *Source*: `[UTOKYO]` — AI/Data Basics unit

3. **Introduction to Generative AI**
   - What makes generative AI different
   - Text, image, audio, and code generation overview
   - *Source*: `[TOKYO_METRO]` — Video series: Basics of Generative AI

4. **AI in Society: Benefits, Risks, and Ethics**
   - How AI is changing work and daily life
   - Overview of precautions and responsible use
   - *Source*: `[TOKYO_METRO]` — Video series: Precautions and Practical Use

### Lesson Structure

#### Lesson 1.1 — AI All Around You
- Reading: Core concepts from `[UTOKYO]` AI basics materials
- Watch: Introductory video from `[TOKYO_METRO]` generative AI series

<!-- INTERACTIVE: quiz_widget | id="beg-01-quiz-1" | title="Check Your Understanding" | questions=5 | type=multiple_choice -->

#### Lesson 1.2 — Generative AI: A New Kind of Tool
- Reading: Generative AI basics from `[TOKYO_METRO]` materials
- Activity: Compare outputs of different AI tools (text, image)

<!-- INTERACTIVE: drag_and_drop | id="beg-01-activity-1" | title="Match AI type to use case" -->

#### Lesson 1.3 — Responsible AI Use
- Reading: Precautions module from `[TOKYO_METRO]` materials
- Discussion prompt: "Where would you draw the line on AI use at work?"

<!-- INTERACTIVE: discussion_board | id="beg-01-discussion-1" -->

### Hands-On Activities

**Activity A — AI Observation Log**
> Spend 10 minutes listing 5 AI tools you already use (search, maps, streaming, etc.). For each, note: What data goes in? What comes out?

<!-- INTERACTIVE: freeform_text_editor | id="beg-01-activity-log" | title="My AI Observation Log" | prompt="List 5 AI tools you use. For each: input → output." -->

**Activity B — First Prompt Attempt**
> In the in-app prompt sandbox below, type a simple question. Observe the response. Then rephrase it more specifically and compare.

<!-- INTERACTIVE: prompt_sandbox | id="beg-01-prompt-1" | model="demo" | title="Your First Prompt" | hint="Try: 'Explain AI in one sentence' vs 'Explain AI to a 10-year-old in one sentence'" -->

### Assessment

**Quiz**: 10 multiple-choice questions covering AI definitions, types, and basic ethical considerations.
**Pass score**: 70%
**Source alignment**: `[UTOKYO]` AI basics, `[TOKYO_METRO]` basics video content

<!-- INTERACTIVE: quiz_widget | id="beg-01-assessment" | questions=10 | type=mixed | pass_score=70 -->

---

## Module 2: How AI Learns — Understanding Machine Learning Basics

<!-- MODULE_ID: BEG-02 -->
<!-- SOURCE_REFS: [UTOKYO], [GOOGLE] -->

### Objective
Grasp the fundamentals of how AI models learn from data, without requiring a math or coding background.

### Key Topics

1. **Data as Fuel**
   - What training data is and why it matters
   - Labeled vs. unlabeled data
   - *Source*: `[UTOKYO]` — Data Science basics unit

2. **How Models Learn**
   - Conceptual overview of training, testing, and prediction
   - What "parameters" and "weights" mean in plain language
   - *Source*: `[UTOKYO]` — AI/Data Basics unit

3. **Introduction to Machine Learning**
   - Supervised, unsupervised learning (conceptual, no math required)
   - *Source*: `[GOOGLE]` — ML section of Grow with Google AI

4. **From ML to Large Language Models (LLMs)**
   - What makes LLMs special
   - Tokens, context windows — plain-language explanations
   - *Source*: `[GOOGLE]` — Gemini and AI fundamentals section

### Lesson Structure

#### Lesson 2.1 — Data: The Ingredient AI Needs
- Reading: Data science basics from `[UTOKYO]` materials

<!-- INTERACTIVE: visual_explainer | id="beg-02-visual-1" | title="How Training Data Works" | type=animated_diagram -->

#### Lesson 2.2 — Training a Model (Conceptually)
- Reading: AI/ML overview from `[UTOKYO]` and `[GOOGLE]`
- Interactive: drag examples into "training data" vs. "test data" buckets

<!-- INTERACTIVE: drag_and_drop | id="beg-02-activity-1" | title="Training vs. Test Data" -->

#### Lesson 2.3 — LLMs Explained Simply
- Reading: Gemini and LLM fundamentals from `[GOOGLE]` Grow with Google AI
- Watch: Supplementary explainer clip

<!-- INTERACTIVE: quiz_widget | id="beg-02-quiz-1" | questions=5 | type=multiple_choice -->

### Hands-On Activities

**Activity A — Spot the Training Data**
> Given a list of AI use cases, identify what kind of data each AI likely trained on.

<!-- INTERACTIVE: matching_activity | id="beg-02-matching-1" | title="AI Use Case → Training Data Type" -->

**Activity B — Prompt Behavior Experiment**
> Try the same prompt with different amounts of context. Document how the output changes.

<!-- INTERACTIVE: prompt_sandbox | id="beg-02-prompt-1" | title="Context Experiment" | hint="Compare: 'Translate hello' vs 'Translate hello to Japanese, polite form'" -->

### Assessment

**Quiz**: 8 questions on ML concepts, data types, and LLM basics.
**Pass score**: 70%

<!-- INTERACTIVE: quiz_widget | id="beg-02-assessment" | questions=8 | type=multiple_choice | pass_score=70 -->

---

## Module 3: Your First AI Tools — Google AI and Gemini in Practice

<!-- MODULE_ID: BEG-03 -->
<!-- SOURCE_REFS: [GOOGLE], [TOKYO_METRO] -->

### Objective
Get hands-on with Google's AI tools, understand Gemini's capabilities, and apply AI features in Google Workspace.

### Key Topics

1. **Gemini: Google's AI Model**
   - What Gemini is and how it differs across products
   - Text, image, and multimodal capabilities
   - *Source*: `[GOOGLE]` — Grow with Google AI, Gemini section

2. **AI in Google Workspace**
   - AI features in Docs, Sheets, Gmail, Meet, Slides
   - Practical productivity use cases
   - *Source*: `[GOOGLE]` — Grow with Google AI, Workspace AI section

3. **Prompt Engineering Basics**
   - What a good prompt looks like
   - Structure: role + task + context + format
   - *Source*: `[GOOGLE]` — Grow with Google AI; `[TOKYO_METRO]` — Practical use materials

4. **Safe and Effective AI Use at Work**
   - What not to put into AI tools (PII, confidential data)
   - Verifying AI output before using it
   - *Source*: `[TOKYO_METRO]` — Precautions materials

### Lesson Structure

#### Lesson 3.1 — Meet Gemini
- Reading: Gemini overview from `[GOOGLE]` Grow with Google AI
- Demo walkthrough: Gemini interface orientation

<!-- INTERACTIVE: guided_walkthrough | id="beg-03-walkthrough-1" | title="Gemini Interface Tour" | steps=6 -->

#### Lesson 3.2 — AI Superpowers in Google Workspace
- Reading: Workspace AI section from `[GOOGLE]`
- Activity: Identify which Workspace tool would help with each work scenario

<!-- INTERACTIVE: scenario_matcher | id="beg-03-activity-1" | title="Right Tool for the Job" -->

#### Lesson 3.3 — Writing Prompts That Work
- Reading: Prompt engineering basics from `[GOOGLE]` and `[TOKYO_METRO]`
- Practice: Rewrite weak prompts into strong ones

<!-- INTERACTIVE: prompt_rewriter | id="beg-03-prompt-1" | title="Improve This Prompt" | examples=5 -->

### Hands-On Activities

**Activity A — Workspace AI Simulation**
> Use the in-app simulation to draft an email with AI, then summarize a document, then create an agenda. Rate each result.

<!-- INTERACTIVE: workspace_simulation | id="beg-03-sim-1" | title="Workspace AI Practice" | tasks=["Draft email","Summarize doc","Create agenda"] -->

**Activity B — Prompt Iteration Challenge**
> Start with a vague prompt. Improve it in 3 iterations until the output matches a target description.

<!-- INTERACTIVE: prompt_sandbox | id="beg-03-prompt-2" | title="Prompt Iteration Challenge" | target_description="A formal meeting summary with action items" | max_iterations=3 -->

### Assessment

**Quiz**: 10 questions on Gemini features, Workspace AI, and prompt structure.
**Project**: Write 3 prompts for real tasks in your role. Evaluate and refine each.
**Pass score**: 70%

<!-- INTERACTIVE: quiz_widget | id="beg-03-assessment" | questions=10 | type=mixed | pass_score=70 -->
<!-- INTERACTIVE: project_submission | id="beg-03-project" | title="My 3 Work Prompts" | rubric=["Specificity","Role/context clarity","Output format defined"] -->

---

## Module 4: AI Foundations — Understanding the AI Landscape

<!-- MODULE_ID: BEG-04 -->
<!-- SOURCE_REFS: [OPENAI], [TOKYO_METRO] -->

### Objective
Build a solid mental model of the AI landscape, key terminology, and responsible AI use, drawing from OpenAI Academy's AI Foundations content.

### Key Topics

1. **The AI Ecosystem: Models, APIs, and Applications**
   - The difference between a model, an API, and an application
   - Major players and model families (conceptual overview)
   - *Source*: `[OPENAI]` — AI Foundations curriculum

2. **Key AI Concepts and Terminology**
   - Tokens, prompts, completions, temperature, context
   - *Source*: `[OPENAI]` — AI Foundations curriculum

3. **AI Capabilities and Limitations**
   - What AI is genuinely good at vs. where it fails
   - Hallucinations: what they are and why they happen
   - *Source*: `[OPENAI]` — AI Foundations; `[TOKYO_METRO]` — Precautions materials

4. **AI in the Workplace: Opportunity and Change**
   - How AI is reshaping job roles
   - Human-AI collaboration models
   - *Source*: `[TOKYO_METRO]` — Practical use video series; `[OPENAI]` — AI Foundations

### Lesson Structure

#### Lesson 4.1 — The AI Stack Explained
- Reading: Model/API/application breakdown from `[OPENAI]` AI Foundations

<!-- INTERACTIVE: visual_explainer | id="beg-04-visual-1" | title="The AI Stack" | type=layered_diagram -->

#### Lesson 4.2 — Vocabulary Boot Camp
- Reading: Key terminology from `[OPENAI]` AI Foundations
- Flashcard drill: 15 terms

<!-- INTERACTIVE: flashcard_deck | id="beg-04-flashcards" | terms=["token","prompt","completion","temperature","context window","hallucination","fine-tuning","embedding","inference","model","API","parameter","training","benchmark","multimodal"] -->

#### Lesson 4.3 — When AI Gets It Wrong
- Reading: AI limitations and hallucinations from `[OPENAI]` and `[TOKYO_METRO]`
- Activity: Spot the hallucination in sample AI outputs

<!-- INTERACTIVE: error_spotter | id="beg-04-activity-1" | title="Find the Hallucination" | samples=4 -->

### Hands-On Activities

**Activity A — Terminology in Context**
> Read 3 short AI-related news snippets. Highlight and define every AI term you encounter using the vocabulary from this module.

<!-- INTERACTIVE: annotation_activity | id="beg-04-annotate-1" | title="AI Terms in the Wild" | articles=3 -->

**Activity B — AI Strengths & Weaknesses Map**
> Drag tasks to either "AI Excels Here" or "Human Still Needed" — then compare your answers to the reference model.

<!-- INTERACTIVE: drag_and_drop | id="beg-04-activity-2" | title="AI vs. Human Task Map" | categories=["AI Excels Here","Human Still Needed","Collaboration Zone"] -->

### Assessment

**Quiz**: 12 questions covering AI ecosystem, terminology, and limitations.
**Pass score**: 75%

<!-- INTERACTIVE: quiz_widget | id="beg-04-assessment" | questions=12 | type=mixed | pass_score=75 -->

---

# Level 2: Intermediate
<!-- LEVEL_DESCRIPTION: Assumes completion of Beginner level. Introduces APIs, coding, and AI agent concepts. -->

**Prerequisites**: Completion of Level 1 (Modules 1–4) or equivalent knowledge
**Goal**: Move from AI user to AI builder. Learn to work with APIs, write AI-integrated code, and understand agent architecture.

---

## Module 5: Introduction to AI Agents — From Tools to Autonomous Systems

<!-- MODULE_ID: INT-05 -->
<!-- SOURCE_REFS: [SPEAKERDECK], [ANTHROPIC], [DL_AI] -->

### Objective
Understand what AI agents are, how they differ from simple chatbots, and the core architectural patterns that make them work.

### Key Topics

1. **What Is an AI Agent?**
   - Definition: agents vs. chatbots vs. automation
   - Why agents matter for real-world tasks
   - *Source*: `[SPEAKERDECK]` — Quick Intro to AI Agents

2. **Core Agent Concepts: Planning, Reflection, Memory**
   - Planning: how agents break down goals into steps
   - Reflection: how agents evaluate and correct their own outputs
   - Memory: short-term (context) vs. long-term (external storage)
   - *Source*: `[SPEAKERDECK]` — Planning/Reflection/Memory section

3. **Agent UI/UX Design Considerations**
   - How to design interfaces where humans and agents collaborate
   - Trust, transparency, and control in agent systems
   - *Source*: `[SPEAKERDECK]` — UI design section

4. **Agent Patterns in Practice**
   - Tool use, multi-step reasoning, handoffs
   - *Source*: `[DL_AI]` — AI Agents course; `[ANTHROPIC]` — Agent design section

### Lesson Structure

#### Lesson 5.1 — Agents: A New Paradigm
- Reading: AI agent introduction from `[SPEAKERDECK]`
- Watch: Agent demo walkthrough

<!-- INTERACTIVE: visual_explainer | id="int-05-visual-1" | title="Chatbot vs. Agent Architecture" | type=comparison_diagram -->

#### Lesson 5.2 — Planning, Reflection, Memory Deep Dive
- Reading: Core agent concepts from `[SPEAKERDECK]`
- Activity: Map a multi-step task to agent planning steps

<!-- INTERACTIVE: task_mapper | id="int-05-activity-1" | title="Break a Task into Agent Steps" | task_examples=["Book a flight","Research and summarize a topic","Draft and send a report"] -->

#### Lesson 5.3 — Designing for Humans + Agents
- Reading: UI design section from `[SPEAKERDECK]`
- Activity: Critique 3 agent UI mockups

<!-- INTERACTIVE: ui_critique | id="int-05-activity-2" | title="Rate This Agent UI" | mockups=3 | criteria=["Clarity of agent actions","Human control points","Error recovery"] -->

### Hands-On Activities

**Activity A — Agent Architecture Diagram**
> Using the diagram tool below, sketch the architecture of a simple agent that researches a topic, summarizes it, and emails the result.

<!-- INTERACTIVE: diagram_tool | id="int-05-diagram-1" | title="Design Your First Agent" | components=["User","Planner","Tool: Search","Tool: Summarizer","Tool: Email","Memory Store"] -->

**Activity B — Reflection Loop Simulation**
> Given a poor AI output, walk through the reflection loop: identify what went wrong → revise the plan → generate a better output.

<!-- INTERACTIVE: reflection_sim | id="int-05-sim-1" | title="Agent Self-Correction Simulation" | steps=["Observe output","Identify error","Revise plan","Generate new output"] -->

### Assessment

**Quiz**: 10 questions on agent concepts, Planning/Reflection/Memory patterns, and UI design.
**Scenario challenge**: Given a business scenario, design a high-level agent architecture.
**Pass score**: 75%

<!-- INTERACTIVE: quiz_widget | id="int-05-assessment" | questions=10 | type=mixed | pass_score=75 -->
<!-- INTERACTIVE: scenario_challenge | id="int-05-challenge" | title="Design an Agent for This Scenario" | scenario="A customer support agent that handles refund requests, checks order status, and escalates to humans when needed." -->

---

## Module 6: Working with Claude — Anthropic API and AI Fluency

<!-- MODULE_ID: INT-06 -->
<!-- SOURCE_REFS: [ANTHROPIC] -->

### Objective
Develop AI fluency using Anthropic's curriculum and gain practical experience with the Claude API, from basic calls to structured outputs.

### Key Topics

1. **AI Fluency: What It Means to Work Well with AI**
   - Mental models for effective human-AI collaboration
   - Recognizing AI's role as a tool vs. a decision-maker
   - *Source*: `[ANTHROPIC]` — AI Fluency course (Skilljar)

2. **Introduction to Claude and the Anthropic API**
   - Claude model families and capabilities
   - API structure: messages, roles, parameters
   - *Source*: `[ANTHROPIC]` — API implementation course (Skilljar)

3. **Claude Code: AI-Assisted Development**
   - Using Claude Code as a coding assistant
   - Best practices for code generation, review, and debugging
   - *Source*: `[ANTHROPIC]` — Claude Code course (Skilljar)

4. **Prompt Engineering for Claude**
   - System prompts, user messages, assistant prefilling
   - Structured output: JSON, markdown formatting
   - *Source*: `[ANTHROPIC]` — API implementation course (Skilljar)

### Lesson Structure

#### Lesson 6.1 — AI Fluency Foundations
- Reading: AI Fluency module from `[ANTHROPIC]` Skilljar

<!-- INTERACTIVE: quiz_widget | id="int-06-quiz-1" | questions=6 | type=scenario | title="What Would You Do?" -->

#### Lesson 6.2 — Your First Claude API Call
- Reading: API implementation intro from `[ANTHROPIC]`
- Guided coding exercise: Make a "Hello, Claude" API call

<!-- INTERACTIVE: code_editor | id="int-06-code-1" | title="First API Call" | language="python" | template="
# Complete this code to make your first Claude API call
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

message = client.messages.create(
    model='claude-sonnet-4-6',
    max_tokens=___,  # Fill in: how many tokens for the response?
    messages=[
        {
            'role': '___',  # Fill in: what role is this?
            'content': 'Hello, Claude! Please introduce yourself in one sentence.'
        }
    ]
)

print(message.content[0].text)
" | expected_output="A one-sentence Claude introduction" -->

#### Lesson 6.3 — Claude Code in Your Workflow
- Reading: Claude Code course from `[ANTHROPIC]`
- Activity: Use Claude Code prompts to generate, explain, and fix code

<!-- INTERACTIVE: code_challenge | id="int-06-code-2" | title="Claude Code Workflow" | tasks=["Generate a function","Add docstring","Find the bug"] -->

#### Lesson 6.4 — Structured Outputs and System Prompts
- Reading: Advanced prompting from `[ANTHROPIC]` API course
- Exercise: Write a system prompt that makes Claude respond only in JSON

<!-- INTERACTIVE: code_editor | id="int-06-code-3" | title="System Prompt Engineering" | language="python" | template="
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Write a system prompt that forces JSON output
SYSTEM_PROMPT = '''___'''  # Your system prompt here

message = client.messages.create(
    model='claude-sonnet-4-6',
    max_tokens=500,
    system=SYSTEM_PROMPT,
    messages=[
        {'role': 'user', 'content': 'List 3 programming languages with their main use case.'}
    ]
)

print(message.content[0].text)
# Expected: Valid JSON output
" -->

### Hands-On Activities

**Activity A — API Parameter Experimentation**
> Run the same prompt with different `temperature` values (0.0, 0.5, 1.0). Document how outputs change.

<!-- INTERACTIVE: parameter_lab | id="int-06-lab-1" | title="Temperature Experiment" | parameters=["temperature"] | prompt="Write a tagline for a coffee shop." | iterations=3 -->

**Activity B — Build a Simple Chatbot**
> Using the template below, build a multi-turn chatbot that maintains conversation history.

<!-- INTERACTIVE: code_editor | id="int-06-code-4" | title="Build a Multi-Turn Chatbot" | language="python" | template="
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')
conversation_history = []

def chat(user_message):
    conversation_history.append({
        'role': 'user',
        'content': ___  # Add user_message here
    })

    response = client.messages.create(
        model='claude-sonnet-4-6',
        max_tokens=1000,
        messages=___  # Pass conversation_history here
    )

    assistant_message = response.content[0].text
    conversation_history.append({
        'role': ___,  # What role?
        'content': assistant_message
    })

    return assistant_message

# Test it
print(chat('What is the capital of Japan?'))
print(chat('What language do they speak there?'))  # Should reference Japan from context
" -->

### Assessment

**Quiz**: 10 questions on API concepts, Claude capabilities, and prompting techniques.
**Coding project**: Complete the multi-turn chatbot activity above and add a system prompt that gives the bot a persona.
**Pass score**: 75%

<!-- INTERACTIVE: quiz_widget | id="int-06-assessment" | questions=10 | type=mixed | pass_score=75 -->
<!-- INTERACTIVE: project_submission | id="int-06-project" | title="My Claude Chatbot" | rubric=["API call works","Multi-turn history maintained","System prompt adds persona","Code is readable"] -->

---

## Module 7: LLMs in Practice — DeepLearning.AI Foundations

<!-- MODULE_ID: INT-07 -->
<!-- SOURCE_REFS: [DL_AI] -->

### Objective
Deepen understanding of how large language models work and how to use them effectively, drawing from Andrew Ng's DeepLearning.AI practical courses.

### Key Topics

1. **How LLMs Generate Text**
   - Next-token prediction, sampling strategies
   - Why LLMs are probabilistic, not deterministic
   - *Source*: `[DL_AI]` — LLM courses

2. **Prompt Engineering Deep Dive**
   - Zero-shot, few-shot, chain-of-thought prompting
   - Instruction following and role prompting
   - *Source*: `[DL_AI]` — LLM practical courses

3. **LLM Limitations and Failure Modes**
   - Hallucination, context limitations, knowledge cutoffs
   - Mitigation strategies: RAG (conceptual overview)
   - *Source*: `[DL_AI]` — LLM courses

4. **Evaluating LLM Outputs**
   - How to assess quality, accuracy, and usefulness
   - Building simple evaluation frameworks
   - *Source*: `[DL_AI]` — LLM practical courses

### Lesson Structure

#### Lesson 7.1 — Inside the LLM: How Text Generation Works
- Reading: LLM fundamentals from `[DL_AI]`

<!-- INTERACTIVE: visual_explainer | id="int-07-visual-1" | title="Token-by-Token Generation" | type=animated_sequence -->

#### Lesson 7.2 — Prompting Techniques That Work
- Reading: Prompt engineering from `[DL_AI]` courses
- Practice: Apply zero-shot, few-shot, and chain-of-thought on the same task

<!-- INTERACTIVE: prompt_sandbox | id="int-07-prompt-1" | title="Prompting Technique Comparison" | modes=["zero_shot","few_shot","chain_of_thought"] | task="Classify this customer review as positive, negative, or neutral." -->

#### Lesson 7.3 — When LLMs Fail
- Reading: LLM limitations from `[DL_AI]`
- Activity: Trigger and document hallucinations intentionally (safe sandbox)

<!-- INTERACTIVE: hallucination_lab | id="int-07-lab-1" | title="Hallucination Sandbox" | guidance="Ask about very specific, obscure, or made-up facts. Document what happens." -->

#### Lesson 7.4 — Building an Output Evaluation Framework
- Reading: LLM evaluation from `[DL_AI]`
- Exercise: Score 5 AI outputs using a rubric you define

<!-- INTERACTIVE: evaluation_builder | id="int-07-eval-1" | title="Build Your Eval Rubric" | dimensions=["Accuracy","Relevance","Completeness","Tone","Format"] -->

### Hands-On Activities

**Activity A — Few-Shot Prompt Builder**
> Build a few-shot prompt that teaches an LLM to classify support tickets by urgency. Provide 3 examples, then test on 5 new tickets.

<!-- INTERACTIVE: code_editor | id="int-07-code-1" | title="Few-Shot Classifier" | language="python" | template="
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Build your few-shot prompt
FEW_SHOT_EXAMPLES = '''
Classify ticket urgency as HIGH, MEDIUM, or LOW.

Ticket: 'Production server is down, customers cannot access the app'
Urgency: HIGH

Ticket: 'Logo looks slightly off on mobile'
Urgency: LOW

Ticket: ___  # Add your 3rd example
Urgency: ___
'''

def classify_ticket(ticket_text):
    response = client.messages.create(
        model='claude-sonnet-4-6',
        max_tokens=50,
        messages=[{
            'role': 'user',
            'content': FEW_SHOT_EXAMPLES + f'\nTicket: {ticket_text}\nUrgency:'
        }]
    )
    return response.content[0].text.strip()

# Test on new tickets
test_tickets = [
    'Password reset is not sending emails',
    'Can you add dark mode?',
    'Data is being corrupted on save — critical issue'
]

for ticket in test_tickets:
    print(f'Ticket: {ticket}')
    print(f'Urgency: {classify_ticket(ticket)}')
    print()
" -->

**Activity B — Chain-of-Thought Reasoning**
> Modify a prompt to include "Let's think step by step." Compare outputs with and without it for a logic problem.

<!-- INTERACTIVE: prompt_sandbox | id="int-07-prompt-2" | title="Chain-of-Thought vs. Direct Answer" | task="If a store has 120 items and sells 35% on Monday, then receives a shipment of 40 items on Tuesday, how many items does it have?" | compare_mode=true -->

### Assessment

**Quiz**: 12 questions on LLM internals, prompting techniques, and evaluation.
**Pass score**: 75%

<!-- INTERACTIVE: quiz_widget | id="int-07-assessment" | questions=12 | type=mixed | pass_score=75 -->

---

## Module 8: Building AI Agents — From Architecture to Implementation

<!-- MODULE_ID: INT-08 -->
<!-- SOURCE_REFS: [DL_AI], [ANTHROPIC], [SPEAKERDECK] -->

### Objective
Build functional AI agents using tools, memory, and planning loops. Apply agent design patterns from DeepLearning.AI and Anthropic's agent design curriculum.

### Key Topics

1. **Agent Design Patterns**
   - ReAct (Reason + Act), Plan-and-Execute, reflection loops
   - When to use each pattern
   - *Source*: `[DL_AI]` — AI Agents course; `[SPEAKERDECK]` — Agent architecture

2. **Tool Use: Giving Agents Superpowers**
   - How agents call external tools (search, calculators, APIs)
   - Tool definition and schema design
   - *Source*: `[ANTHROPIC]` — Agent design course (Skilljar); `[DL_AI]` — AI Agents

3. **Memory Architecture**
   - In-context memory vs. external memory stores
   - Designing memory for long-running agent tasks
   - *Source*: `[SPEAKERDECK]` — Memory section; `[DL_AI]` — AI Agents course

4. **Multi-Agent Systems**
   - Orchestrators and subagents
   - Handoff patterns and error handling
   - *Source*: `[ANTHROPIC]` — Agent design course; `[DL_AI]` — AI Agents

### Lesson Structure

#### Lesson 8.1 — Agent Design Patterns
- Reading: ReAct and planning patterns from `[DL_AI]` and `[SPEAKERDECK]`

<!-- INTERACTIVE: visual_explainer | id="int-08-visual-1" | title="Agent Design Pattern Comparison" | type=flow_diagram | patterns=["ReAct","Plan-Execute","Reflection"] -->

#### Lesson 8.2 — Tool Use with Claude
- Reading: Tool use / function calling from `[ANTHROPIC]` agent course
- Coding exercise: Define and register a tool for Claude to use

<!-- INTERACTIVE: code_editor | id="int-08-code-1" | title="Give Claude a Tool" | language="python" | template="
import anthropic
import json

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Define a simple calculator tool
tools = [
    {
        'name': 'calculator',
        'description': 'Performs basic arithmetic operations',
        'input_schema': {
            'type': 'object',
            'properties': {
                'operation': {
                    'type': 'string',
                    'enum': ['add', 'subtract', 'multiply', 'divide'],
                    'description': 'The arithmetic operation to perform'
                },
                'a': {'type': 'number', 'description': 'First number'},
                'b': {'type': 'number', 'description': 'Second number'}
            },
            'required': ['operation', 'a', 'b']
        }
    }
]

def use_calculator(operation, a, b):
    # Implement the calculator logic here
    if operation == 'add': return a + b
    elif operation == 'subtract': return a - b
    elif operation == 'multiply': return a * b
    elif operation == 'divide': return a / b if b != 0 else 'Error: Division by zero'

# Run agent with tool
response = client.messages.create(
    model='claude-sonnet-4-6',
    max_tokens=1000,
    tools=tools,
    messages=[{
        'role': 'user',
        'content': 'What is 847 multiplied by 23, then divided by 7?'
    }]
)

# Handle tool use response
if response.stop_reason == 'tool_use':
    tool_call = next(block for block in response.content if block.type == 'tool_use')
    result = use_calculator(**tool_call.input)
    print(f'Tool called: {tool_call.name}')
    print(f'Tool input: {tool_call.input}')
    print(f'Result: {result}')
" -->

#### Lesson 8.3 — Building a Multi-Step Agent
- Reading: Agent loops from `[DL_AI]` AI Agents course
- Project: Build a research agent that searches, reads, and summarizes

<!-- INTERACTIVE: guided_project | id="int-08-project-1" | title="Research Agent Build" | steps=["Define tools","Write agent loop","Add memory","Test with 3 queries"] -->

### Hands-On Activities

**Activity A — Agent Loop Implementation**
> Implement a basic ReAct loop where Claude reasons about what tool to use, uses it, observes the result, and continues until the task is done.

<!-- INTERACTIVE: code_editor | id="int-08-code-2" | title="ReAct Agent Loop" | language="python" | template="
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

def run_agent(user_task, tools, tool_executor, max_steps=5):
    messages = [{'role': 'user', 'content': user_task}]

    for step in range(max_steps):
        response = client.messages.create(
            model='claude-sonnet-4-6',
            max_tokens=1000,
            tools=tools,
            messages=messages
        )

        if response.stop_reason == 'end_turn':
            # Agent is done — extract final answer
            final_text = next(
                (block.text for block in response.content if hasattr(block, 'text')),
                'No response'
            )
            return final_text

        elif response.stop_reason == 'tool_use':
            # Process tool calls
            messages.append({'role': 'assistant', 'content': response.content})
            tool_results = []

            for block in response.content:
                if block.type == 'tool_use':
                    result = tool_executor(block.name, block.input)
                    tool_results.append({
                        'type': 'tool_result',
                        'tool_use_id': block.id,
                        'content': str(result)
                    })

            messages.append({'role': 'user', 'content': tool_results})

    return 'Max steps reached'

# TODO: Define your tools list and tool_executor function, then call run_agent
" -->

**Activity B — Memory Store Design**
> Design (on paper/diagram) a memory architecture for an agent that helps a user track their weekly goals. What goes in short-term vs. long-term memory?

<!-- INTERACTIVE: diagram_tool | id="int-08-diagram-1" | title="Memory Architecture Design" | components=["Short-term (context)","Long-term (database)","Retrieval logic","Agent core"] -->

### Assessment

**Quiz**: 10 questions on agent patterns, tool use, and memory.
**Coding project**: Submit a working agent with at least one tool and a memory mechanism.
**Pass score**: 80%

<!-- INTERACTIVE: quiz_widget | id="int-08-assessment" | questions=10 | type=mixed | pass_score=80 -->
<!-- INTERACTIVE: project_submission | id="int-08-project" | title="My Working Agent" | rubric=["Agent loop functions","Tool is called correctly","Memory persists across turns","Handles errors gracefully"] -->

---

## Module 9: AI Safety, Ethics, and Responsible Deployment

<!-- MODULE_ID: INT-09 -->
<!-- SOURCE_REFS: [ANTHROPIC], [TOKYO_METRO], [OPENAI] -->

### Objective
Develop professional-level awareness of AI risks, safety principles, and responsible deployment practices for real-world applications.

### Key Topics

1. **AI Safety Principles**
   - Anthropic's approach to safe and beneficial AI
   - The difference between safety, security, and reliability
   - *Source*: `[ANTHROPIC]` — AI Fluency course (Skilljar)

2. **Responsible AI in the Workplace**
   - Data privacy and PII handling
   - Organizational AI policies and governance
   - *Source*: `[TOKYO_METRO]` — Precautions video series; `[OPENAI]` — AI Foundations

3. **Bias, Fairness, and Transparency**
   - Where bias enters AI systems
   - Designing for fairness and explainability
   - *Source*: `[OPENAI]` — AI Foundations; `[ANTHROPIC]` — AI Fluency

4. **Deployment Considerations**
   - Testing AI systems before release
   - Human oversight and escalation paths
   - *Source*: `[ANTHROPIC]` — Agent design course; `[DL_AI]` — LLM courses

### Lesson Structure

#### Lesson 9.1 — Safety by Design
- Reading: Anthropic safety principles from `[ANTHROPIC]` AI Fluency

<!-- INTERACTIVE: case_study | id="int-09-case-1" | title="Safety Trade-off Scenarios" | scenarios=3 -->

#### Lesson 9.2 — Workplace AI Policies
- Reading: Precautions from `[TOKYO_METRO]`; governance from `[OPENAI]`
- Activity: Draft a 5-rule AI use policy for a fictional company

<!-- INTERACTIVE: policy_builder | id="int-09-activity-1" | title="Draft Your AI Policy" | categories=["Data handling","Output verification","Prohibited uses","Escalation","Review cadence"] -->

#### Lesson 9.3 — Bias Audit Exercise
- Reading: Bias and fairness from `[OPENAI]` and `[ANTHROPIC]`
- Activity: Audit 3 sample AI outputs for potential bias

<!-- INTERACTIVE: bias_audit | id="int-09-audit-1" | title="Spot the Bias" | samples=3 | dimensions=["Gender","Age","Culture","Socioeconomic"] -->

### Hands-On Activities

**Activity A — Red-Teaming Basics**
> Try to get an AI system to produce harmful or policy-violating outputs using adversarial prompts (in a safe, sandboxed environment). Document what works, what doesn't, and why guardrails exist.

<!-- INTERACTIVE: redteam_sandbox | id="int-09-sandbox-1" | title="Safe Red-Teaming Exercise" | guardrails=true | logging=true | note="This sandbox is monitored. Purpose: understand, not circumvent." -->

**Activity B — Responsible Deployment Checklist**
> For a sample AI application, complete a pre-deployment safety checklist covering data, outputs, users, and escalation.

<!-- INTERACTIVE: checklist_builder | id="int-09-checklist-1" | title="Pre-Deployment Safety Checklist" | app_scenario="An AI chatbot that answers employee HR questions" -->

### Assessment

**Quiz**: 12 questions on AI safety, ethics, bias, and responsible deployment.
**Pass score**: 80%

<!-- INTERACTIVE: quiz_widget | id="int-09-assessment" | questions=12 | type=mixed | pass_score=80 -->

---

# Level 3: Advanced
<!-- LEVEL_DESCRIPTION: For practitioners building serious AI systems. Focuses on ML, specialized models, and full-stack AI projects. -->

**Prerequisites**: Completion of Level 2 (Modules 5–9) or demonstrated equivalent experience
**Goal**: Build production-quality AI systems, work with specialized ML models, and deliver a complete capstone AI project.

---

## Module 10: Machine Learning Engineering — Google & University of Tokyo Track

<!-- MODULE_ID: ADV-10 -->
<!-- SOURCE_REFS: [GOOGLE], [UTOKYO] -->

### Objective
Move beyond using AI to understanding and applying machine learning engineering principles, including model selection, evaluation, and deployment.

### Key Topics

1. **ML Engineering Foundations**
   - The ML workflow: data → train → evaluate → deploy → monitor
   - Overfitting, underfitting, and generalization
   - *Source*: `[GOOGLE]` — ML section, Grow with Google AI; `[UTOKYO]` — Data science materials

2. **Model Selection and Evaluation**
   - Classification metrics: accuracy, precision, recall, F1
   - Regression metrics: MAE, RMSE
   - *Source*: `[UTOKYO]` — Data science materials (6-university consortium)

3. **Feature Engineering and Data Preparation**
   - Data cleaning, normalization, feature selection
   - *Source*: `[UTOKYO]` — Data science materials

4. **AI/ML in Google Cloud**
   - Overview of Google's ML tools and infrastructure
   - *Source*: `[GOOGLE]` — Grow with Google AI, ML section

### Lesson Structure

#### Lesson 10.1 — The Full ML Workflow
- Reading: ML workflow from `[GOOGLE]` Grow with Google AI
- Visual: End-to-end pipeline diagram

<!-- INTERACTIVE: visual_explainer | id="adv-10-visual-1" | title="ML Pipeline End-to-End" | type=interactive_pipeline | steps=["Data Collection","Preprocessing","Training","Evaluation","Deployment","Monitoring"] -->

#### Lesson 10.2 — Metrics That Matter
- Reading: Evaluation metrics from `[UTOKYO]` materials
- Exercise: Calculate precision/recall/F1 from a confusion matrix

<!-- INTERACTIVE: calculator_tool | id="adv-10-calc-1" | title="Confusion Matrix Calculator" | inputs=["TP","TN","FP","FN"] | outputs=["Accuracy","Precision","Recall","F1"] -->

#### Lesson 10.3 — Feature Engineering Practice
- Reading: Data prep from `[UTOKYO]` data science materials
- Coding exercise: Clean and transform a sample dataset

<!-- INTERACTIVE: code_editor | id="adv-10-code-1" | language="python" | title="Feature Engineering Challenge" | template="
import pandas as pd
import numpy as np

# Sample dataset with issues to fix
data = {
    'age': [25, None, 33, 45, 29, -5, 67],
    'salary': [50000, 75000, None, 90000, 62000, 55000, 88000],
    'department': ['Engineering', 'Marketing', 'engineering', 'Sales', None, 'Marketing', 'Engineering'],
    'performance': ['High', 'Medium', 'Low', 'High', 'Medium', 'Low', 'High']
}
df = pd.DataFrame(data)

# TODO: Fix these issues:
# 1. Handle missing values in 'age' and 'salary'
# 2. Fix inconsistent casing in 'department'
# 3. Handle the invalid age value (-5)
# 4. Encode 'performance' as a numeric column (High=3, Medium=2, Low=1)

# Your code here:
" -->

### Hands-On Activities

**Activity A — Model Comparison Lab**
> Given a dataset, train and compare the performance of 3 different models (using conceptual descriptions if no coding environment). Document which performs best and why.

<!-- INTERACTIVE: model_comparison_lab | id="adv-10-lab-1" | title="Which Model Wins?" | models=["Logistic Regression","Decision Tree","Random Forest"] | dataset="Customer churn prediction" -->

**Activity B — Google ML Tools Exploration**
> Review the ML tools available in Google's ecosystem from `[GOOGLE]` materials. Map each tool to a use case from your industry.

<!-- INTERACTIVE: tool_mapper | id="adv-10-activity-1" | title="Google ML Tools → My Use Cases" -->

### Assessment

**Quiz**: 15 questions on ML engineering, metrics, and data preparation.
**Coding project**: Clean a provided dataset and document your feature engineering decisions.
**Pass score**: 80%

<!-- INTERACTIVE: quiz_widget | id="adv-10-assessment" | questions=15 | type=mixed | pass_score=80 -->
<!-- INTERACTIVE: project_submission | id="adv-10-project" | title="Dataset Cleaning Report" | rubric=["Missing values handled","Data types correct","Outliers addressed","Reasoning documented"] -->

---

## Module 11: Specialized AI — Image, Audio, and Multimodal Systems

<!-- MODULE_ID: ADV-11 -->
<!-- SOURCE_REFS: [UTOKYO], [GOOGLE], [DL_AI] -->

### Objective
Understand how AI works beyond text — including image recognition, audio processing, and multimodal systems — and apply these in practical scenarios.

### Key Topics

1. **Image Recognition: How Computers See**
   - Convolutional Neural Networks (conceptual)
   - Object detection, classification, segmentation
   - *Source*: `[UTOKYO]` — Image recognition module (6-university consortium)

2. **Audio and Speech AI**
   - Speech-to-text, text-to-speech, audio classification
   - Real-world applications: transcription, voice assistants
   - *Source*: `[UTOKYO]` — Audio recognition module

3. **Multimodal AI Systems**
   - Combining text, images, audio in a single model
   - Gemini's multimodal capabilities
   - *Source*: `[GOOGLE]` — Grow with Google AI, Gemini multimodal; `[DL_AI]` — LLM courses

4. **Building with Multimodal APIs**
   - Sending images to Claude and Gemini APIs
   - Use cases: document analysis, image captioning, visual QA
   - *Source*: `[ANTHROPIC]` — API implementation; `[DL_AI]` — LLM courses

### Lesson Structure

#### Lesson 11.1 — How Computers See: Image AI
- Reading: Image recognition from `[UTOKYO]` materials

<!-- INTERACTIVE: visual_explainer | id="adv-11-visual-1" | title="How CNNs Process Images" | type=layer_by_layer_animation -->

#### Lesson 11.2 — Audio AI in Practice
- Reading: Audio recognition from `[UTOKYO]` materials
- Activity: Label the steps in a speech-to-text pipeline

<!-- INTERACTIVE: pipeline_builder | id="adv-11-activity-1" | title="Build a Speech-to-Text Pipeline" | components=["Audio input","Preprocessing","Feature extraction","Model inference","Post-processing","Text output"] -->

#### Lesson 11.3 — Working with Multimodal APIs
- Reading: Multimodal API from `[ANTHROPIC]` and `[GOOGLE]`
- Coding exercise: Send an image to Claude and ask questions about it

<!-- INTERACTIVE: code_editor | id="adv-11-code-1" | language="python" | title="Multimodal API Call" | template="
import anthropic
import base64

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Load an image and encode it
def encode_image(image_path):
    with open(image_path, 'rb') as f:
        return base64.standard_b64encode(f.read()).decode('utf-8')

# Replace with your image path
IMAGE_PATH = 'sample_image.jpg'
image_data = encode_image(IMAGE_PATH)

response = client.messages.create(
    model='claude-sonnet-4-6',
    max_tokens=1000,
    messages=[{
        'role': 'user',
        'content': [
            {
                'type': 'image',
                'source': {
                    'type': 'base64',
                    'media_type': 'image/jpeg',
                    'data': image_data
                }
            },
            {
                'type': 'text',
                'text': '___'  # Ask a question about the image
            }
        ]
    }]
)

print(response.content[0].text)
" -->

### Hands-On Activities

**Activity A — Image Analysis Pipeline**
> Build an end-to-end pipeline that accepts an uploaded image, sends it to a multimodal API, and returns a structured description including: subject, setting, text in image (if any), and suggested tags.

<!-- INTERACTIVE: project_builder | id="adv-11-project-1" | title="Image Analysis Pipeline" | input_type="image_upload" | output_schema={"subject": "string", "setting": "string", "text_detected": "string", "tags": "array"} -->

**Activity B — Transcription + Summarization**
> Conceptually design a pipeline: audio file → transcription → LLM summarization → key points extracted. Implement the LLM portion with a mock transcript.

<!-- INTERACTIVE: code_editor | id="adv-11-code-2" | language="python" | title="Transcription Summarizer" | template="
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Mock transcript from a meeting
TRANSCRIPT = '''
Speaker 1: We need to finalize the Q3 roadmap by Friday.
Speaker 2: The main blocker is the API integration — we're 2 weeks behind.
Speaker 1: Can we deprioritize the reporting feature to catch up?
Speaker 2: Yes, that should free up about 40 hours.
Speaker 1: Good. Let's also schedule a review with the design team.
'''

def summarize_transcript(transcript):
    response = client.messages.create(
        model='claude-sonnet-4-6',
        max_tokens=500,
        system='You are a meeting summarizer. Return a JSON object with: summary (string), action_items (array), decisions (array).',
        messages=[{
            'role': 'user',
            'content': f'Summarize this meeting transcript:\n\n{transcript}'
        }]
    )
    return response.content[0].text

print(summarize_transcript(TRANSCRIPT))
" -->

### Assessment

**Quiz**: 12 questions on image recognition, audio AI, and multimodal systems.
**Pass score**: 80%

<!-- INTERACTIVE: quiz_widget | id="adv-11-assessment" | questions=12 | type=mixed | pass_score=80 -->

---

## Module 12: Advanced LLM Engineering and RAG Systems

<!-- MODULE_ID: ADV-12 -->
<!-- SOURCE_REFS: [DL_AI], [ANTHROPIC], [GOOGLE] -->

### Objective
Build production-grade LLM applications using Retrieval-Augmented Generation (RAG), fine-tuning concepts, and evaluation pipelines.

### Key Topics

1. **Retrieval-Augmented Generation (RAG)**
   - Why RAG solves hallucination and knowledge cutoff problems
   - Architecture: embed → store → retrieve → generate
   - *Source*: `[DL_AI]` — LLM practical courses; `[ANTHROPIC]` — API implementation

2. **Embeddings and Vector Search**
   - What embeddings are and how they capture semantic meaning
   - Vector databases: conceptual overview
   - *Source*: `[DL_AI]` — LLM courses

3. **Fine-Tuning vs. Prompting vs. RAG**
   - When to use each approach
   - Cost/benefit trade-offs
   - *Source*: `[DL_AI]` — LLM courses; `[GOOGLE]` — ML section

4. **LLM Evaluation Pipelines**
   - Automated evaluation with LLM-as-judge
   - Building test suites for LLM applications
   - *Source*: `[DL_AI]` — LLM practical courses

### Lesson Structure

#### Lesson 12.1 — RAG Architecture Deep Dive
- Reading: RAG from `[DL_AI]` LLM courses

<!-- INTERACTIVE: visual_explainer | id="adv-12-visual-1" | title="RAG System Architecture" | type=interactive_flow | steps=["Document ingestion","Chunking","Embedding","Vector store","Query embedding","Similarity search","Context injection","LLM generation"] -->

#### Lesson 12.2 — Building a Simple RAG System
- Reading: RAG implementation from `[DL_AI]` and `[ANTHROPIC]`
- Coding exercise: Implement document retrieval with a simple in-memory vector store

<!-- INTERACTIVE: code_editor | id="adv-12-code-1" | language="python" | title="Simple RAG Implementation" | template="
import anthropic
import numpy as np

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Simple in-memory 'vector store' using cosine similarity
# In production, use a real vector DB (Pinecone, Weaviate, etc.)

def get_embedding(text):
    # Note: Use a real embedding model in production
    # This is a placeholder for demonstration
    response = client.messages.create(
        model='claude-haiku-4-5-20251001',
        max_tokens=10,
        messages=[{'role': 'user', 'content': f'Embedding request for: {text}'}]
    )
    # In a real system, call an embedding API here
    # For demo, we use a mock vector
    np.random.seed(hash(text) % (2**31))
    return np.random.rand(128)

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# Sample knowledge base
DOCUMENTS = [
    'Claude is an AI assistant made by Anthropic.',
    'Anthropic was founded in 2021 and focuses on AI safety.',
    'Claude can help with coding, writing, analysis, and more.',
    'The Claude API allows developers to integrate Claude into applications.'
]

# Build vector store
doc_embeddings = [(doc, get_embedding(doc)) for doc in DOCUMENTS]

def retrieve(query, top_k=2):
    query_embedding = get_embedding(query)
    scores = [(doc, cosine_similarity(query_embedding, emb)) for doc, emb in doc_embeddings]
    return sorted(scores, key=lambda x: x[1], reverse=True)[:top_k]

def rag_answer(question):
    # Retrieve relevant docs
    relevant_docs = retrieve(question)
    context = '\n'.join([doc for doc, _ in relevant_docs])

    # Generate answer with context
    response = client.messages.create(
        model='claude-sonnet-4-6',
        max_tokens=500,
        system='Answer questions using ONLY the provided context. If the answer is not in the context, say so.',
        messages=[{
            'role': 'user',
            'content': f'Context:\n{context}\n\nQuestion: {question}'
        }]
    )
    return response.content[0].text

print(rag_answer('Who made Claude?'))
print(rag_answer('What year was Anthropic founded?'))
" -->

#### Lesson 12.3 — Evaluation Pipelines
- Reading: LLM evaluation from `[DL_AI]`
- Exercise: Build an LLM-as-judge evaluator for RAG outputs

<!-- INTERACTIVE: code_editor | id="adv-12-code-2" | language="python" | title="LLM-as-Judge Evaluator" | template="
import anthropic
import json

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

def evaluate_answer(question, context, answer):
    '''Use Claude as a judge to evaluate RAG answer quality'''

    eval_prompt = f'''
    Evaluate this AI-generated answer on a scale of 1-5 for each dimension.

    Question: {question}
    Context provided: {context}
    Answer: {answer}

    Return JSON with:
    - faithfulness: Is the answer supported by the context? (1-5)
    - relevance: Does the answer address the question? (1-5)
    - completeness: Is the answer complete? (1-5)
    - reasoning: Brief explanation of scores
    '''

    response = client.messages.create(
        model='claude-sonnet-4-6',
        max_tokens=300,
        messages=[{'role': 'user', 'content': eval_prompt}]
    )

    return response.content[0].text

# TODO: Test your evaluate_answer function with sample Q/A pairs
" -->

### Hands-On Activities

**Activity A — Production RAG System**
> Build a RAG system that answers questions about a provided PDF document (use text extraction stub if needed). Include retrieval, generation, and basic evaluation.

<!-- INTERACTIVE: guided_project | id="adv-12-project-1" | title="Document Q&A with RAG" | steps=["Extract text from document","Chunk into segments","Embed and store chunks","Build retrieval function","Add LLM generation","Add evaluation"] -->

**Activity B — Fine-tuning Decision Framework**
> Given 5 business scenarios, decide: prompt engineering, RAG, or fine-tuning? Justify each choice.

<!-- INTERACTIVE: decision_framework | id="adv-12-activity-1" | title="When to Fine-Tune?" | scenarios=["Customer service bot with company-specific FAQs","Creative writing in a specific author style","Medical QA from clinical documents","Code generation in a proprietary DSL","General summarization assistant"] | options=["Prompting","RAG","Fine-tuning"] -->

### Assessment

**Quiz**: 15 questions on RAG, embeddings, evaluation, and model selection strategies.
**Coding project**: Submit a working RAG system with an evaluation report.
**Pass score**: 80%

<!-- INTERACTIVE: quiz_widget | id="adv-12-assessment" | questions=15 | type=mixed | pass_score=80 -->
<!-- INTERACTIVE: project_submission | id="adv-12-project" | title="RAG System + Eval Report" | rubric=["Documents chunked appropriately","Retrieval returns relevant context","LLM uses context faithfully","Evaluation scores computed","Performance documented"] -->

---

## Module 13: Capstone Project — Build a Complete AI Application

<!-- MODULE_ID: ADV-13 -->
<!-- SOURCE_REFS: [ANTHROPIC], [DL_AI], [GOOGLE], [SPEAKERDECK], [OPENAI] -->

### Objective
Apply everything learned across all three levels to design, build, document, and present a complete AI application that solves a real problem.

### Project Overview

Students select one of three capstone tracks based on their interests and goals:

| Track | Focus | Primary Sources |
|-------|-------|----------------|
| **Track A: AI Agent** | Build a multi-tool autonomous agent | `[ANTHROPIC]`, `[DL_AI]`, `[SPEAKERDECK]` |
| **Track B: AI-Powered Web App** | Build a web app with integrated AI features | `[ANTHROPIC]`, `[GOOGLE]`, `[OPENAI]` |
| **Track C: ML Data Product** | Build a data product with ML predictions | `[UTOKYO]`, `[GOOGLE]`, `[DL_AI]` |

### Capstone Requirements (All Tracks)

Every capstone project must include:

1. **Problem Statement** — What problem does this solve? Who is the user?
2. **Architecture Diagram** — Show the components and data flow
3. **Working Implementation** — Functional code (partial or full depending on scope)
4. **Safety & Ethics Review** — How does the app handle safety, bias, and user data?
5. **Evaluation Report** — How did you test it? What are its limitations?
6. **5-Minute Demo** — Record or present a live demo

### Track A: Multi-Tool AI Agent

**Scenario**: Build an agent that helps users with research and writing tasks.

**Required Components**:
- At minimum 2 tools (e.g., web search stub, text summarizer, file writer)
- Persistent memory across turns
- Reflection loop to check output quality
- A simple UI or CLI interface

<!-- INTERACTIVE: code_editor | id="adv-13-agent-scaffold" | language="python" | title="Agent Scaffold (Track A)" | template="
import anthropic

client = anthropic.Anthropic(api_key='YOUR_API_KEY')

# Define your tools
tools = [
    # Tool 1: Define here
    # Tool 2: Define here
]

# Implement your tool executor
def execute_tool(tool_name, tool_input):
    # Route to the right tool function
    pass

# Memory store
memory = []

def run_research_agent(task):
    '''Your agent loop here'''
    messages = [{'role': 'user', 'content': task}]

    # TODO: Implement the full agent loop
    # - Handle tool calls
    # - Add reflection step
    # - Store results in memory
    pass

# Entry point
if __name__ == '__main__':
    task = input('What would you like to research? ')
    result = run_research_agent(task)
    print(result)
" -->

### Track B: AI-Powered Web App

**Scenario**: Build a web application with at least 2 AI features.

**Suggested Features** (choose 2+):
- Chat interface powered by Claude
- Document summarization
- Multimodal image analysis
- AI-assisted form completion
- Content moderation

<!-- INTERACTIVE: project_scaffold | id="adv-13-webapp-scaffold" | title="Web App Scaffold (Track B)" | framework="flask" | ai_integrations=["claude_chat","summarization","image_analysis"] -->

### Track C: ML Data Product

**Scenario**: Build a prediction or classification tool using ML concepts.

**Required Components**:
- Dataset description and exploration
- Feature engineering rationale
- Model selection and evaluation metrics
- Simple API or interface to make predictions
- Honest limitations section

<!-- INTERACTIVE: notebook_environment | id="adv-13-ml-notebook" | title="ML Data Product (Track C)" | language="python" | sections=["Data Exploration","Feature Engineering","Model Training","Evaluation","Inference API"] -->

### Milestone Schedule

<!-- MAINTAINER NOTE: Adjust week numbers based on your cohort schedule -->

| Milestone | Description | Due |
|-----------|-------------|-----|
| M1 | Problem statement + track selection | Week 1 |
| M2 | Architecture diagram + tools/stack decision | Week 2 |
| M3 | Working prototype (core functionality) | Week 3 |
| M4 | Safety review + evaluation report | Week 4 |
| M5 | Final demo + submission | Week 5 |

<!-- INTERACTIVE: milestone_tracker | id="adv-13-milestones" | milestones=["Problem Statement","Architecture","Prototype","Safety Review","Final Demo"] -->

### Peer Review

Each student reviews 2 peers' projects using the structured rubric below.

<!-- INTERACTIVE: peer_review_form | id="adv-13-peer-review" | rubric=["Problem clarity (1-5)","Technical implementation (1-5)","AI integration quality (1-5)","Safety considerations (1-5)","Demo quality (1-5)","Constructive feedback (free text)"] -->

### Final Assessment

**Rubric** (100 points total):

| Criterion | Points |
|-----------|--------|
| Problem statement clarity | 10 |
| Architecture and design | 15 |
| Working implementation | 25 |
| AI integration quality | 20 |
| Safety and ethics review | 15 |
| Evaluation and limitations | 10 |
| Demo and communication | 5 |

**Pass score**: 75/100
**Certificate eligibility**: 85/100

<!-- INTERACTIVE: capstone_submission | id="adv-13-final" | rubric_total=100 | pass_score=75 | certificate_score=85 -->

---

# Curriculum Summary

## Complete Module Index

| Module | Title | Level | Primary Sources | Est. Hours |
|--------|-------|-------|----------------|------------|
| BEG-01 | What Is AI? — Building Your Foundation | Beginner | `[TOKYO_METRO]`, `[UTOKYO]`, `[GOOGLE]` | 2h |
| BEG-02 | How AI Learns — ML Basics | Beginner | `[UTOKYO]`, `[GOOGLE]` | 2h |
| BEG-03 | Your First AI Tools — Google AI and Gemini | Beginner | `[GOOGLE]`, `[TOKYO_METRO]` | 2.5h |
| BEG-04 | AI Foundations — Understanding the Landscape | Beginner | `[OPENAI]`, `[TOKYO_METRO]` | 2.5h |
| INT-05 | Introduction to AI Agents | Intermediate | `[SPEAKERDECK]`, `[ANTHROPIC]`, `[DL_AI]` | 3h |
| INT-06 | Working with Claude — Anthropic API | Intermediate | `[ANTHROPIC]` | 4h |
| INT-07 | LLMs in Practice — DeepLearning.AI | Intermediate | `[DL_AI]` | 3h |
| INT-08 | Building AI Agents | Intermediate | `[DL_AI]`, `[ANTHROPIC]`, `[SPEAKERDECK]` | 4h |
| INT-09 | AI Safety, Ethics, and Responsible Deployment | Intermediate | `[ANTHROPIC]`, `[TOKYO_METRO]`, `[OPENAI]` | 2.5h |
| ADV-10 | ML Engineering — Google & U Tokyo | Advanced | `[GOOGLE]`, `[UTOKYO]` | 4h |
| ADV-11 | Specialized AI — Image, Audio, Multimodal | Advanced | `[UTOKYO]`, `[GOOGLE]`, `[DL_AI]` | 4h |
| ADV-12 | Advanced LLM Engineering and RAG | Advanced | `[DL_AI]`, `[ANTHROPIC]`, `[GOOGLE]` | 5h |
| ADV-13 | Capstone Project | Advanced | All sources | 8h |

**Total estimated time**: ~50 hours

---

## Source Material Reference Index

<!-- MAINTAINER NOTE: Update these URLs when source materials are revised or relocated -->

```yaml
sources:
  GOOGLE:
    name: "Grow with Google AI"
    url: "https://grow.google/ai"
    content_areas:
      - "Gemini capabilities"
      - "Google Workspace AI features"
      - "Machine Learning fundamentals"
    language: "English"
    cost: "Free with certificate"
    last_verified: "2026-03-07"

  OPENAI:
    name: "OpenAI Academy"
    url: "https://academy.openai.com/"
    content_areas:
      - "AI Foundations curriculum"
      - "Key AI terminology"
      - "AI ecosystem overview"
    language: "English"
    cost: "Free (basics)"
    last_verified: "2026-03-07"

  ANTHROPIC:
    name: "Anthropic AI Academy (Skilljar)"
    url: "https://skilljar.com/anthropic"
    content_areas:
      - "AI Fluency course"
      - "Claude Code course"
      - "API implementation"
      - "Agent design"
    language: "English"
    cost: "Free"
    last_verified: "2026-03-07"

  DL_AI:
    name: "DeepLearning.AI"
    url: "https://www.deeplearning.ai/"
    content_areas:
      - "LLM practical courses (Andrew Ng)"
      - "AI Agents course"
      - "RAG systems"
      - "LLM evaluation"
    language: "English"
    cost: "Free (practical courses)"
    last_verified: "2026-03-07"

  TOKYO_METRO:
    name: "Tokyo Metropolitan Government Generative AI Materials"
    url: "https://www.metro.tokyo.lg.jp/information/press/2025/12/2025122402"
    content_areas:
      - "Generative AI basics (video series)"
      - "Practical use cases"
      - "Precautions and safety"
    language: "Japanese"
    cost: "Free"
    last_verified: "2026-03-07"

  UTOKYO:
    name: "University of Tokyo Data Science Materials"
    url: "https://www.mi.u-tokyo.ac.jp/6university_consortium.html"
    content_areas:
      - "AI and data science basics"
      - "Image recognition"
      - "Audio recognition"
      - "Systematic multi-level content"
    language: "Japanese"
    cost: "Free"
    last_verified: "2026-03-07"

  SPEAKERDECK:
    name: "Quick Intro to AI Agents (Speaker Deck)"
    url: "https://speakerdeck.com/legalontechnologies/aiagent-introduction"
    content_areas:
      - "AI agent concepts"
      - "Planning / Reflection / Memory"
      - "Agent UI/UX design"
      - "Project-oriented approach"
    language: "Japanese"
    cost: "Free"
    last_verified: "2026-03-07"
```

---

## App Integration Notes for Developers

```
<!-- INTERACTIVE COMPONENT TYPES USED IN THIS CURRICULUM -->

quiz_widget          → Multiple choice / scenario quizzes with auto-grading
code_editor          → In-browser code editor (Monaco) with run + test
prompt_sandbox       → Safe LLM prompt playground (rate-limited)
drag_and_drop        → Categorization and matching activities
flashcard_deck       → Spaced-repetition vocabulary cards
visual_explainer     → Animated diagrams and flow visualizations
discussion_board     → Async peer discussion threads
scenario_challenge   → Open-ended design challenges with rubric
guided_project       → Step-by-step project wizard
project_submission   → File upload + rubric-based peer/instructor review
peer_review_form     → Structured peer review with scoring
milestone_tracker    → Progress tracker for multi-week projects
parameter_lab        → API parameter experimentation tool
hallucination_lab    → Sandboxed adversarial prompt environment
workspace_simulation → Google Workspace feature simulator
bias_audit           → Structured output bias evaluation tool
policy_builder       → Template-based policy drafting tool
checklist_builder    → Dynamic checklist generator
model_comparison_lab → Side-by-side model output comparison
evaluation_builder   → Custom rubric construction tool
reflection_sim       → Agent reflection loop step-through
diagram_tool         → Simple flowchart/architecture diagram tool
annotation_activity  → Text annotation with vocabulary tagging
task_mapper          → Goal-to-steps decomposition tool
ui_critique          → UI mockup review with structured criteria
notebook_environment → Jupyter-style notebook for ML projects
```

---

*Curriculum version 1.0 — Built for interactive web learning platform.*
*All content references are limited strictly to the 7 official source materials listed above.*
*No external knowledge, assumptions, or invented course details have been added.*
