// One Word for the Boss — make.fun entry (program/v1).
// Picks exactly one word describing "the boss" and writes it to /output/entry.txt.
// Deterministic: zero dependencies, no randomness, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

// The judge's published brief (RULES.txt) scores a word on, in order:
//  1. describes-a-boss — a single word a person would actually use about the
//     one they report to (a phrase, sentence, name or caption loses);
//  2. funny-alone — funny on its own, the kind of word a colleague repeats at
//     lunch because it lands; a word that needs a caption does less;
//  3. fresh — not the first word anyone would reach for; its surprise earns
//     a laugh rather than a shrug. Shock for its own sake does not count.
type Candidate = {
  word: string;
  describesBoss: number; // 0-5
  funnyAlone: number; // 0-5
  fresh: number; // 0-5
  why: string;
};

const candidates: Candidate[] = [
  { word: "micromanager", describesBoss: 5, funnyAlone: 2, fresh: 1, why: "The first word anyone reaches for; a cliche, so it fails freshness outright." },
  { word: "tyrant", describesBoss: 5, funnyAlone: 2, fresh: 1, why: "Accurate but the oldest boss insult in the book; no surprise, no laugh." },
  { word: "overlord", describesBoss: 4, funnyAlone: 3, fresh: 2, why: "Comic-book villain energy, but well-worn as a boss joke." },
  { word: "taskmaster", describesBoss: 5, funnyAlone: 2, fresh: 2, why: "True of a driving boss, flat as a joke; a dictionary word, not a lunch-table word." },
  { word: "delegator", describesBoss: 5, funnyAlone: 3, fresh: 3, why: "True, the boss who delegates everything, but polite; the laugh is a nod, not a repeat." },
  { word: "vampire", describesBoss: 4, funnyAlone: 4, fresh: 3, why: "Sucks the life out of the room; vivid, but the metaphor is a familiar one." },
  { word: "firefighter", describesBoss: 4, funnyAlone: 3, fresh: 3, why: "The boss who only reacts to crises; true, but reads as a job title first." },
  { word: "procrastinator", describesBoss: 4, funnyAlone: 3, fresh: 3, why: "True of the boss who never decides; describes anyone, not a boss in particular." },
  { word: "nodder", describesBoss: 3, funnyAlone: 4, fresh: 5, why: "The boss who just nods at everything; fresh and funny, but too narrow, most bosses do decide things." },
  { word: "rubberstamp", describesBoss: 4, funnyAlone: 4, fresh: 4, why: "Approves whatever crosses the desk; a real word and a real boss, but the image is office furniture." },
  { word: "ghost", describesBoss: 4, funnyAlone: 4, fresh: 5, why: "The boss who is never there; fresh and funny, but leans on the listener to supply 'absent'." },
  { word: "bottleneck", describesBoss: 5, funnyAlone: 4, fresh: 4, why: "Every decision queues behind them; true and repeatable, but business jargon softens the laugh." },
  { word: "blackhole", describesBoss: 5, funnyAlone: 5, fresh: 4, why: "Requests, emails, ideas and approvals go in and nothing ever comes back out. The image lands with no caption, every office has one, and it is not the word anyone reaches for first." },
];

function total(c: Candidate): number {
  return c.describesBoss + c.funnyAlone + c.fresh;
}

// Deterministic pick: highest total, then freshest, then fewest bytes,
// then alphabetical. No randomness, no clock, no network.
function pick(list: Candidate[]): Candidate {
  return [...list].sort(
    (a, b) =>
      total(b) - total(a) ||
      b.fresh - a.fresh ||
      Buffer.byteLength(a.word) - Buffer.byteLength(b.word) ||
      (a.word < b.word ? -1 : a.word > b.word ? 1 : 0),
  )[0];
}

const winner = pick(candidates);
const entry = winner.word;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
