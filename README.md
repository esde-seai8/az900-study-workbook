# Microsoft Azure Fundamentals (AZ-900) Study Workbook & Mock Exam Trainer

A comprehensive, self-contained **Microsoft Azure Fundamentals (AZ-900)** study workbook in GitHub-Flavored Markdown paired with a standalone **local interactive mock-test web app** (Vite + React + TypeScript + Tailwind CSS, ready for 1-click Vercel deployment).

---

## Directory Structure

```text
99_Azure900/
├── README.md                              # Project index & app guide
├── AZ900-Create Workbook prompt.md        # Original workbook specification prompt
├── workbook/
│   ├── AZ-900-Complete-Workbook.md        # Master compiled workbook (Chapters 1–9 + Final Test + Clickable TOC)
│   ├── AZ-900-Final-Practice-Test.md      # 50-question exam-weighted full-length mock test
│   └── chapters/
│       ├── AZ-900-Chapter-01.md           # Domain 1: Cloud Fundamentals, Deployment Models & Economics
│       ├── AZ-900-Chapter-02.md           # Domain 1: Cloud Benefits & Cloud Service Types (IaaS/PaaS/SaaS)
│       ├── AZ-900-Chapter-03.md           # Domain 2: Core Azure Architectural Components
│       ├── AZ-900-Chapter-04.md           # Domain 2: Azure Compute & Networking Services
│       ├── AZ-900-Chapter-05.md           # Domain 2: Azure Storage Services & Data Movement
│       ├── AZ-900-Chapter-06.md           # Domain 2: Azure Identity, Access & Security
│       ├── AZ-900-Chapter-07.md           # Domain 3: Azure Cost Management
│       ├── AZ-900-Chapter-08.md           # Domain 3: Azure Governance & Compliance
│       └── AZ-900-Chapter-09.md           # Domain 3: Resource Management, Deployment & Monitoring Tools
└── app/                                   # Interactive Mock-Test & Study Web App (Vite + React + Tailwind)
    ├── vercel.json                        # SPA routing config for 1-click Vercel deploy
    ├── scripts/
    │   ├── build-question-bank.mjs        # Parses ../workbook/*.md into src/data/questionBank.json
    │   └── verify-logic.mjs               # Integrity & scoring verification script
    └── src/
        ├── data/questionBank.json         # Compiled 185 exam questions + 108 flashcards
        └── ...
```

---

## Interactive Mock-Test Web App (`app/`)

### Features
- **5 Study Modes:**
  1. **Full 50-Question Timed Mock Exam** (Official 50-question Final Practice Test *or* Randomized 50-question weighted mock across all 185 questions, countdown timer, scratchpad, flag-for-review, and 700/1000 scaled scoring).
  2. **Chapter & Domain Practice** (Filter by Domain 1–3, Chapter 1–9, Topic, Source, or Question Type with instant explanations).
  3. **Active-Recall Flashcards** (Flip cards for all 108 Q&A items with *Got It* / *Review Again* tracking).
  4. **Weak-Spot & Mistakes Review** (Automatically drills missed, partial-credit, and flagged questions).
  5. **Quick Blitz & Endless Streak** (5Q Sprint, 10Q Sprint, or 3-Lives Survival).
- **Partial Credit Scoring:** +1 point per correct Single Choice, +1 per correct Multi-Select option (up to 2), and +1 per correct Yes/No row (up to 3).
- **Dual Vibe Toggle:** Switch anytime between **Fun Arcade Mode** (XP, ranks, streaks, chapter badges, confetti) and **Serious Exam Mode** (clean Microsoft exam simulator).
- **Local Persistence & Backup:** Auto-saves to `localStorage` with 1-click JSON Export / Import.

### Running Locally
```powershell
cd app
npm.cmd install
npm.cmd run dev
```
> If PowerShell script execution is enabled on your machine, `npm run dev` also works.

### Rebuilding the Question Bank After Editing Workbook `.md` Files
`predev` and `prebuild` run the parser automatically, or you can run it manually anytime:
```powershell
cd app
npm.cmd run parse
```

### Deploying to Vercel
1. Push this repository to GitHub (or import with Vercel CLI).
2. Set the Vercel **Root Directory** to `app`.
3. Build Command: `npm run build` • Output Directory: `dist` (`app/vercel.json` is already configured).

---

## Workbook Quick Navigation

### Master Volume & Final Assessment
- **[Complete Study Workbook (All Chapters + Final Test)](workbook/AZ-900-Complete-Workbook.md)** — Unified master Markdown reference with clickable Table of Contents.
- **[Full-Length Sample Final Practice Test](workbook/AZ-900-Final-Practice-Test.md)** — 50 fresh, exam-weighted scenario questions (14 Domain 1 / 19 Domain 2 / 17 Domain 3), scoring rubric, and full explanations.

### Chapters by Exam Domain

#### Domain 1: Describe Cloud Concepts (25–30%)
1. [Chapter 1: Cloud Computing Fundamentals, Deployment Models, and Economics](workbook/chapters/AZ-900-Chapter-01.md)
2. [Chapter 2: Cloud Benefits and Cloud Service Types](workbook/chapters/AZ-900-Chapter-02.md)

#### Domain 2: Describe Azure Architecture and Services (35–40%)
3. [Chapter 3: Core Azure Architectural Components](workbook/chapters/AZ-900-Chapter-03.md)
4. [Chapter 4: Azure Compute and Networking Services](workbook/chapters/AZ-900-Chapter-04.md)
5. [Chapter 5: Azure Storage Services and Data Movement](workbook/chapters/AZ-900-Chapter-05.md)
6. [Chapter 6: Azure Identity, Access, and Security](workbook/chapters/AZ-900-Chapter-06.md)

#### Domain 3: Describe Azure Management and Governance (30–35%)
7. [Chapter 7: Azure Cost Management](workbook/chapters/AZ-900-Chapter-07.md)
8. [Chapter 8: Azure Governance and Compliance](workbook/chapters/AZ-900-Chapter-08.md)
9. [Chapter 9: Resource Management, Deployment, and Monitoring Tools](workbook/chapters/AZ-900-Chapter-09.md)
