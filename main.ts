// Funniest One-Line Excuse for Forgetting to Reply
//
// The whole entry is one sentence: a drafted "lol" left sitting so long
// that it aged into having a birthday, which turns the late send itself
// into the cruel act. The program just writes that sentence out.
//
// Gate from the bounty rules: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters. This line is 122 characters, one sentence, and
// it reads like something you could actually send in the thread.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "Sorry, I drafted 'lol' on Tuesday and by Thursday it had its own " +
  "birthday, so sending it now feels like an act of cruelty.";

// Refuse to write anything that would fail the gate, so a careless edit
// of the line above can never ship an invalid entry.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`entry length ${excuse.length} outside 1..200`);
}
if (excuse.trim().length === 0) {
  throw new Error("entry is only white space");
}
// One sentence only: exactly one full stop, and it must be the last
// character, so the line stays a single thread-ready excuse.
const stops: number = excuse.split(".").length - 1;
if (stops !== 1 || !excuse.endsWith(".")) {
  throw new Error(`entry must be one sentence, found ${stops} full stops`);
}

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
