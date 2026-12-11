import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, '..');
const workbookRoot = path.resolve(appRoot, '..', 'workbook');
const chaptersDir = path.join(workbookRoot, 'chapters');
const finalTestPath = path.join(workbookRoot, 'AZ-900-Final-Practice-Test.md');
const outPath = path.join(appRoot, 'src', 'data', 'questionBank.json');

const DOMAIN_NAMES = {
  1: 'Describe Cloud Concepts',
  2: 'Describe Azure Architecture and Services',
  3: 'Describe Azure Management and Governance',
};

const DOMAIN_WEIGHTS = {
  1: '25–30%',
  2: '35–40%',
  3: '30–35%',
};

function cleanDollarEscapes(text) {
  return text.replace(/\\\$/g, '$').trim();
}

function normalizeQuestionType(rawType) {
  const lower = rawType.toLowerCase();
  if (lower.includes('single')) return 'single';
  if (lower.includes('multi')) return 'multi';
  if (lower.includes('yes/no')) return 'yesno';
  throw new Error(`Unknown question type: ${rawType}`);
}

function parseAnswerHeader(headerLine) {
  // Examples:
  // **Question 1.1.1 — Correct Answer: C**
  // **Question 1.1.2 — Correct Answers: B, D**
  // **Question 1.1.3 — Correct Answers: 1. Yes | 2. No | 3. Yes**
  const match = headerLine.match(
    /^\*\*Question\s+([0-9.]+)\s+[—-]+\s+Correct Answers?:\s+(.+?)\*\*$/
  );
  if (!match) {
    throw new Error(`Could not parse answer header: ${headerLine}`);
  }
  return {
    qNum: match[1].trim(),
    rawAnswer: match[2].trim(),
  };
}

function parseAnswerValue(type, rawAnswer) {
  if (type === 'single') {
    const m = rawAnswer.match(/^([A-E])$/i);
    if (!m) throw new Error(`Invalid single choice answer: ${rawAnswer}`);
    return { correctOptionKeys: [m[1].toUpperCase()] };
  }
  if (type === 'multi') {
    const keys = rawAnswer
      .split(/[,/&]+|\band\b/i)
      .map((s) => s.trim().toUpperCase())
      .filter((s) => /^[A-E]$/.test(s));
    if (keys.length < 2) {
      throw new Error(`Invalid multi-select answer: ${rawAnswer}`);
    }
    return { correctOptionKeys: keys };
  }
  if (type === 'yesno') {
    // Expected: "1. Yes | 2. No | 3. Yes"
    const parts = rawAnswer.split('|').map((p) => p.trim());
    const statements = [];
    for (const part of parts) {
      const m = part.match(/^\d+\.\s*(Yes|No)$/i);
      if (!m) {
        throw new Error(`Invalid yes/no answer segment "${part}" in "${rawAnswer}"`);
      }
      statements.push(m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase());
    }
    if (statements.length !== 3) {
      throw new Error(`Expected 3 yes/no answers, got ${statements.length} in "${rawAnswer}"`);
    }
    return { correctStatements: statements };
  }
  throw new Error(`Unhandled question type: ${type}`);
}

function parseQuestionBody(type, bodyLines) {
  const cleanedLines = bodyLines.map((l) => l.replace(/\r$/, ''));
  if (type === 'single' || type === 'multi') {
    const stemLines = [];
    const options = [];
    let inOptions = false;

    for (const line of cleanedLines) {
      const optMatch = line.match(/^\s*-\s+([A-E])\.\s+(.+)$/);
      if (optMatch) {
        inOptions = true;
        options.push({
          key: optMatch[1].toUpperCase(),
          text: cleanDollarEscapes(optMatch[2]),
        });
      } else if (!inOptions) {
        stemLines.push(line);
      } else if (line.trim() !== '' && options.length > 0 && !line.startsWith('---')) {
        options[options.length - 1].text += ' ' + cleanDollarEscapes(line.trim());
      }
    }

    if (options.length < 4) {
      throw new Error(`Expected >= 4 options, found ${options.length} in stem: ${stemLines.join(' ')}`);
    }

    return {
      stem: cleanDollarEscapes(stemLines.join('\n').trim()),
      options,
    };
  }

  // yesno
  const stemLines = [];
  const statements = [];
  let inTable = false;

  for (const line of cleanedLines) {
    if (/^\s*\|/.test(line)) {
      inTable = true;
      // Skip header & separator
      if (/^\s*\|\s*Statement\s*\|/i.test(line) || /^\s*\|\s*:?-+:?\s*\|/.test(line)) {
        continue;
      }
      const cols = line
        .split('|')
        .map((c) => c.trim())
        .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
      if (cols.length >= 1) {
        const stmtText = cols[0].replace(/^\d+\.\s*/, '').trim();
        if (stmtText) {
          statements.push(cleanDollarEscapes(stmtText));
        }
      }
    } else if (!inTable) {
      stemLines.push(line);
    }
  }

  if (statements.length !== 3) {
    throw new Error(`Expected 3 Yes/No statements, got ${statements.length} in stem: ${stemLines.join(' ')}`);
  }

  return {
    stem: cleanDollarEscapes(stemLines.join('\n').trim()),
    statements,
  };
}

function parseAnswerKeySection(sectionText) {
  const lines = sectionText.split(/\r?\n/);
  const map = new Map();
  let current = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^\*\*Question\s+[0-9.]+\s+[—-]+\s+Correct Answers?:/.test(trimmed)) {
      if (current) {
        map.set(current.qNum, {
          rawAnswer: current.rawAnswer,
          explanation: cleanDollarEscapes(current.bodyLines.join('\n').trim()),
        });
      }
      const parsed = parseAnswerHeader(trimmed);
      current = {
        qNum: parsed.qNum,
        rawAnswer: parsed.rawAnswer,
        bodyLines: [],
      };
      continue;
    }

    if (current) {
      if (/^###\s+/.test(trimmed) || /^##\s+/.test(trimmed) || trimmed === '---') {
        map.set(current.qNum, {
          rawAnswer: current.rawAnswer,
          explanation: cleanDollarEscapes(current.bodyLines.join('\n').trim()),
        });
        current = null;
      } else {
        current.bodyLines.push(line);
      }
    }
  }

  if (current) {
    map.set(current.qNum, {
      rawAnswer: current.rawAnswer,
      explanation: cleanDollarEscapes(current.bodyLines.join('\n').trim()),
    });
  }

  return map;
}

function parseChapterFile(filePath, chapterNum) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const h1Match = raw.match(/^#\s+Chapter\s+\d+:\s+(.+)$/m);
  if (!h1Match) throw new Error(`Missing Chapter H1 in ${filePath}`);
  const title = h1Match[1].trim();

  const domainMatch = raw.match(/-\s+\*\*Exam Domain:\*\*\s+Domain\s+(\d+)\s+[—-]\s+(.+)$/m);
  if (!domainMatch) throw new Error(`Missing Exam Domain in ${filePath}`);
  const domain = Number(domainMatch[1]);
  const domainName = DOMAIN_NAMES[domain] || domainMatch[2].trim();

  // Extract Topics from Detailed Lectures
  const topicMatches = [...raw.matchAll(/^###\s+Topic\s+(\d+\.\d+):\s+(.+)$/gm)];
  if (topicMatches.length !== 3) {
    throw new Error(`Expected 3 topics in Chapter ${chapterNum}, found ${topicMatches.length}`);
  }
  const topics = topicMatches.map((m) => ({
    id: m[1].trim(),
    chapterNumber: chapterNum,
    title: m[2].trim(),
  }));

  // Split major H2 sections
  const qaIdx = raw.indexOf('## Topic-by-Topic Q&A');
  const testIdx = raw.indexOf('## Topic Practice Tests');
  const keyIdx = raw.indexOf('## Answer Key and Detailed Explanations');
  if (qaIdx === -1 || testIdx === -1 || keyIdx === -1) {
    throw new Error(`Missing required H2 section in Chapter ${chapterNum}`);
  }

  const qaSection = raw.slice(qaIdx, testIdx);
  const testSection = raw.slice(testIdx, keyIdx);
  const keySection = raw.slice(keyIdx);

  // Parse Flashcards (Active Recall Q&A)
  const flashcards = [];
  const qaTopicBlocks = qaSection.split(/^###\s+Topic\s+/m).slice(1);
  for (const block of qaTopicBlocks) {
    const topicHeaderMatch = block.match(/^(\d+\.\d+)\s+Q&A/);
    if (!topicHeaderMatch) continue;
    const topicId = topicHeaderMatch[1];

    const qaRegex = /\*\*Q(\d+\.\d+\.\d+):\*\*\s+([\s\S]*?)\r?\n\s*<details><summary>Show Answer<\/summary>\s*([\s\S]*?)\s*<\/details>/g;
    let m;
    while ((m = qaRegex.exec(block)) !== null) {
      flashcards.push({
        id: `QA-${m[1]}`,
        displayNumber: `Q${m[1]}`,
        domain,
        domainName,
        chapterNumber: chapterNum,
        chapterTitle: title,
        topicId,
        topicTitle: topics.find((t) => t.id === topicId)?.title || '',
        question: cleanDollarEscapes(m[2]),
        answer: cleanDollarEscapes(m[3]),
      });
    }
  }

  if (flashcards.length !== 12) {
    throw new Error(`Expected 12 flashcards in Chapter ${chapterNum}, got ${flashcards.length}`);
  }

  // Parse Answer Key
  const answerMap = parseAnswerKeySection(keySection);

  // Parse Practice Test Questions
  const questions = [];
  const testLines = testSection.split(/\r?\n/);
  let currentTopicId = '';
  let activeQ = null;

  const flushQuestion = () => {
    if (!activeQ) return;
    const ans = answerMap.get(activeQ.qNum);
    if (!ans) {
      throw new Error(`Missing answer key entry for Chapter ${chapterNum} Question ${activeQ.qNum}`);
    }
    const parsedBody = parseQuestionBody(activeQ.type, activeQ.lines);
    const parsedAns = parseAnswerValue(activeQ.type, ans.rawAnswer);
    const maxPoints =
      activeQ.type === 'single' ? 1 : activeQ.type === 'multi' ? 2 : 3;

    questions.push({
      id: `CH${chapterNum}-${activeQ.qNum}`,
      displayNumber: `Question ${activeQ.qNum}`,
      source: 'chapter',
      domain,
      domainName,
      chapterNumber: chapterNum,
      chapterTitle: title,
      topicId: activeQ.topicId,
      topicTitle: topics.find((t) => t.id === activeQ.topicId)?.title || '',
      type: activeQ.type,
      selectCount: activeQ.type === 'multi' ? 2 : undefined,
      maxPoints,
      stem: parsedBody.stem,
      options: parsedBody.options,
      statements: parsedBody.statements,
      ...parsedAns,
      explanation: ans.explanation,
    });
    activeQ = null;
  };

  for (const line of testLines) {
    const trimmed = line.trim();
    const topicMatch = trimmed.match(/^###\s+Topic\s+(\d+\.\d+)\s+Practice Test$/);
    if (topicMatch) {
      flushQuestion();
      currentTopicId = topicMatch[1];
      continue;
    }
    const qMatch = trimmed.match(/^\*\*Question\s+(\d+\.\d+\.\d+)\s+\(([^)]+)\)\*\*$/);
    if (qMatch) {
      flushQuestion();
      activeQ = {
        qNum: qMatch[1],
        type: normalizeQuestionType(qMatch[2]),
        topicId: currentTopicId,
        lines: [],
      };
      continue;
    }
    if (trimmed === '---') {
      flushQuestion();
      continue;
    }
    if (activeQ) {
      activeQ.lines.push(line);
    }
  }
  flushQuestion();

  if (questions.length !== 15) {
    throw new Error(`Expected 15 questions in Chapter ${chapterNum}, got ${questions.length}`);
  }

  return {
    chapterMeta: {
      number: chapterNum,
      title,
      domain,
      domainName,
      domainWeight: DOMAIN_WEIGHTS[domain],
      topics,
    },
    flashcards,
    questions,
  };
}

function parseFinalTestFile(filePath, chapterTitleMap) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const qSectionStart = raw.indexOf('## Exam Questions');
  const rubricStart = raw.indexOf('## Scoring Guide');
  const keyStart = raw.indexOf('## Answer Key and Detailed Explanations');

  if (qSectionStart === -1 || rubricStart === -1 || keyStart === -1) {
    throw new Error('Missing required sections in AZ-900-Final-Practice-Test.md');
  }

  const qSection = raw.slice(qSectionStart, rubricStart);
  const keySection = raw.slice(keyStart);
  const answerMap = parseAnswerKeySection(keySection);

  const questions = [];
  const lines = qSection.split(/\r?\n/);
  let activeQ = null;

  const flushFinalQ = () => {
    if (!activeQ) return;
    if (!activeQ.domain || !activeQ.chapterNumber) {
      throw new Error(`Final Question ${activeQ.qNum} missing Domain/Chapter Ref tag`);
    }
    const ans = answerMap.get(activeQ.qNum);
    if (!ans) {
      throw new Error(`Missing answer key entry for Final Question ${activeQ.qNum}`);
    }
    const parsedBody = parseQuestionBody(activeQ.type, activeQ.lines);
    const parsedAns = parseAnswerValue(activeQ.type, ans.rawAnswer);
    const maxPoints =
      activeQ.type === 'single' ? 1 : activeQ.type === 'multi' ? 2 : 3;

    questions.push({
      id: `FINAL-${activeQ.qNum}`,
      displayNumber: `Question ${activeQ.qNum}`,
      source: 'final',
      finalOrder: Number(activeQ.qNum),
      domain: activeQ.domain,
      domainName: DOMAIN_NAMES[activeQ.domain],
      chapterNumber: activeQ.chapterNumber,
      chapterTitle: chapterTitleMap.get(activeQ.chapterNumber) || `Chapter ${activeQ.chapterNumber}`,
      type: activeQ.type,
      selectCount: activeQ.type === 'multi' ? 2 : undefined,
      maxPoints,
      stem: parsedBody.stem,
      options: parsedBody.options,
      statements: parsedBody.statements,
      ...parsedAns,
      explanation: ans.explanation,
    });
    activeQ = null;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    const qMatch = trimmed.match(/^\*\*Question\s+(\d+)\s+\(([^)]+)\)\*\*$/);
    if (qMatch) {
      flushFinalQ();
      activeQ = {
        qNum: qMatch[1],
        type: normalizeQuestionType(qMatch[2]),
        domain: null,
        chapterNumber: null,
        lines: [],
      };
      continue;
    }

    if (activeQ) {
      const metaMatch = trimmed.match(
        /^>\s+\*\*Domain:\*\*\s+Domain\s+(\d+)\s+[—-].*\|\s+\*\*Chapter Ref:\*\*\s+Chapter\s+(\d+)/
      );
      if (metaMatch) {
        activeQ.domain = Number(metaMatch[1]);
        activeQ.chapterNumber = Number(metaMatch[2]);
        continue;
      }
      if (trimmed === '---') {
        flushFinalQ();
        continue;
      }
      activeQ.lines.push(line);
    }
  }
  flushFinalQ();

  if (questions.length !== 50) {
    throw new Error(`Expected 50 final exam questions, got ${questions.length}`);
  }

  return questions;
}

function main() {
  const sampleChapter = path.join(chaptersDir, 'AZ-900-Chapter-01.md');
  if (!fs.existsSync(sampleChapter)) {
    if (fs.existsSync(outPath)) {
      console.log(
        '[build-question-bank] ../workbook not found; keeping existing src/data/questionBank.json.'
      );
      return;
    }
    throw new Error(
      `Workbook source not found at ${chaptersDir} and no prebuilt questionBank.json exists.`
    );
  }

  const chapters = [];
  const flashcards = [];
  const chapterQuestions = [];
  const chapterTitleMap = new Map();

  for (let i = 1; i <= 9; i++) {
    const chapterPath = path.join(chaptersDir, `AZ-900-Chapter-0${i}.md`);
    const parsed = parseChapterFile(chapterPath, i);
    chapters.push(parsed.chapterMeta);
    chapterTitleMap.set(i, parsed.chapterMeta.title);
    flashcards.push(...parsed.flashcards);
    chapterQuestions.push(...parsed.questions);
  }

  const finalQuestions = parseFinalTestFile(finalTestPath, chapterTitleMap);
  const allQuestions = [...chapterQuestions, ...finalQuestions];

  // Integrity assertions
  const totalTopics = chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  if (chapters.length !== 9) throw new Error(`Expected 9 chapters, got ${chapters.length}`);
  if (totalTopics !== 27) throw new Error(`Expected 27 topics, got ${totalTopics}`);
  if (flashcards.length !== 108) throw new Error(`Expected 108 flashcards, got ${flashcards.length}`);
  if (chapterQuestions.length !== 135) {
    throw new Error(`Expected 135 chapter questions, got ${chapterQuestions.length}`);
  }
  if (finalQuestions.length !== 50) {
    throw new Error(`Expected 50 final questions, got ${finalQuestions.length}`);
  }
  if (allQuestions.length !== 185) {
    throw new Error(`Expected 185 total questions, got ${allQuestions.length}`);
  }

  const questionIds = new Set();
  for (const q of allQuestions) {
    if (questionIds.has(q.id)) throw new Error(`Duplicate question ID: ${q.id}`);
    questionIds.add(q.id);
    if (!q.stem) throw new Error(`Empty stem on ${q.id}`);
    if (!q.explanation) throw new Error(`Empty explanation on ${q.id}`);
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    stats: {
      chapters: chapters.length,
      topics: totalTopics,
      flashcards: flashcards.length,
      chapterQuestions: chapterQuestions.length,
      finalQuestions: finalQuestions.length,
      totalQuestions: allQuestions.length,
    },
    chapters,
    flashcards,
    questions: allQuestions,
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log(
    `[build-question-bank] Success! Parsed ${chapters.length} chapters, ${totalTopics} topics, ${flashcards.length} flashcards, and ${allQuestions.length} exam questions (${chapterQuestions.length} chapter + ${finalQuestions.length} final) -> ${outPath}`
  );
}

main();
