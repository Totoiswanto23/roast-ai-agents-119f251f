// roast-ai-agents-119f251f: the entry is one line of plain text, a roast
// of overhyped AI agents. This program writes that single line to
// /output/entry.txt, where the gate reads it. That is all it has to do.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The roast turns the hype word "autonomous" back on itself: the agent
// no longer waits for its owner's mistakes — it now produces its own,
// faster and unsupervised. The setup promises independence; the punch
// lands on the last word, "mine", which reframes autonomy as merely
// cutting out the middleman between the agent and the error.
const LINE =
  'Our AI agent is fully autonomous now, which mostly means it makes its own mistakes instead of waiting for mine.';

if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  console.error(`entry line is ${LINE.length} chars, must be 1-160`);
  process.exit(1);
}
if (LINE.includes('\n')) {
  console.error('entry line must be a single line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
