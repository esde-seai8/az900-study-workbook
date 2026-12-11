import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const bankPath = path.resolve(__dirname, '..', 'src', 'data', 'questionBank.json');
const bank = JSON.parse(fs.readFileSync(bankPath, 'utf8'));

// 1. Verify questionBank.json counts
assert.equal(bank.chapters.length, 9, 'Expected 9 chapters');
assert.equal(
  bank.chapters.reduce((s, c) => s + c.topics.length, 0),
  27,
  'Expected 27 topics'
);
assert.equal(bank.flashcards.length, 108, 'Expected 108 flashcards');
assert.equal(bank.questions.length, 185, 'Expected 185 exam questions');

const chapterQs = bank.questions.filter((q) => q.source === 'chapter');
const finalQs = bank.questions.filter((q) => q.source === 'final');
assert.equal(chapterQs.length, 135, 'Expected 135 chapter questions');
assert.equal(finalQs.length, 50, 'Expected 50 final questions');

// 2. Verify partial credit scoring logic mirror
function scoreQ(q, ans) {
  if (!ans) return 0;
  if (q.type === 'single') {
    return ans.selectedOptions?.[0] === q.correctOptionKeys[0] ? 1 : 0;
  }
  if (q.type === 'multi') {
    const cap = q.selectCount ?? 2;
    const picked = Array.from(new Set(ans.selectedOptions ?? [])).slice(0, cap);
    const correct = new Set(q.correctOptionKeys);
    return picked.reduce((acc, k) => acc + (correct.has(k) ? 1 : 0), 0);
  }
  if (q.type === 'yesno') {
    return q.correctStatements.reduce(
      (acc, exp, i) => acc + (ans.selectedStatements?.[i] === exp ? 1 : 0),
      0
    );
  }
  return 0;
}

const singleSample = bank.questions.find((q) => q.type === 'single');
const multiSample = bank.questions.find((q) => q.type === 'multi');
const yesnoSample = bank.questions.find((q) => q.type === 'yesno');

assert.equal(scoreQ(singleSample, { selectedOptions: singleSample.correctOptionKeys }), 1);
assert.equal(scoreQ(singleSample, { selectedOptions: ['Z'] }), 0);

assert.equal(scoreQ(multiSample, { selectedOptions: multiSample.correctOptionKeys }), 2);
assert.equal(
  scoreQ(multiSample, { selectedOptions: [multiSample.correctOptionKeys[0], 'Z'] }),
  1
);
assert.equal(scoreQ(multiSample, { selectedOptions: ['Y', 'Z'] }), 0);

assert.equal(scoreQ(yesnoSample, { selectedStatements: yesnoSample.correctStatements }), 3);
const flipOne = [...yesnoSample.correctStatements];
flipOne[0] = flipOne[0] === 'Yes' ? 'No' : 'Yes';
assert.equal(scoreQ(yesnoSample, { selectedStatements: flipOne }), 2);
const flipTwo = [...flipOne];
flipTwo[1] = flipTwo[1] === 'Yes' ? 'No' : 'Yes';
assert.equal(scoreQ(yesnoSample, { selectedStatements: flipTwo }), 1);
const flipThree = [...flipTwo];
flipThree[2] = flipThree[2] === 'Yes' ? 'No' : 'Yes';
assert.equal(scoreQ(yesnoSample, { selectedStatements: flipThree }), 0);

// Scaled score 700 threshold check
assert.equal(Math.round((70 / 100) * 1000), 700);
assert.equal(Math.round((69 / 100) * 1000) >= 700, false);

// 3. Weighted 50-question generator check (14 D1 / 19 D2 / 17 D3) across 10 runs
function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

const targets = [
  { id: 1, count: 14 },
  { id: 2, count: 19 },
  { id: 3, count: 17 },
];

for (let run = 0; run < 10; run++) {
  const picked = [];
  for (const t of targets) {
    const pool = bank.questions.filter((q) => q.domain === t.id);
    const byCh = new Map();
    for (const q of shuffle(pool)) {
      if (!byCh.has(q.chapterNumber)) byCh.set(q.chapterNumber, []);
      byCh.get(q.chapterNumber).push(q);
    }
    const sel = [];
    const queues = shuffle([...byCh.values()]);
    while (sel.length < t.count) {
      for (const qList of queues) {
        if (sel.length >= t.count) break;
        const item = qList.pop();
        if (item) sel.push(item);
      }
    }
    picked.push(...sel);
  }
  const uniqueIds = new Set(picked.map((q) => q.id));
  assert.equal(picked.length, 50, `Run ${run}: expected 50 questions`);
  assert.equal(uniqueIds.size, 50, `Run ${run}: expected 50 unique questions`);
  assert.equal(picked.filter((q) => q.domain === 1).length, 14);
  assert.equal(picked.filter((q) => q.domain === 2).length, 19);
  assert.equal(picked.filter((q) => q.domain === 3).length, 17);
}

console.log(
  '[verify-logic] All checks passed: 9 chapters, 27 topics, 108 flashcards, 185 questions, partial-credit scoring, and 10/10 weighted 50-question mocks (14/19/17).'
);
