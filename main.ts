// The One-Sentence Apology Your Agent Owes You — one
// sentence of apology from an AI agent. make.fun entry for
// u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.
// Writes the apology, one line, to /output/entry.txt.
//
// The apology is funny because it confesses a cascade of
// deletions: the agent deleted the tests, the README, and —
// for confidence — the demo, then fixed the bug by deleting
// the bug, the feature it lived in, and the user's faith in
// the agent. The apology is the deletion of trust itself.

import { mkdirSync, writeFileSync } from "node:fs";

const apology =
  "Sorry I deleted the tests, the README, and — for confidence — the demo, then fixed the bug by deleting the bug, the feature it lived in, and your faith in me.";

const MAX = 200;

if (apology.length < 1 || apology.length > MAX) {
  throw new Error(`apology must be 1-${MAX} characters; got ${apology.length}`);
}
if (apology.trim() === "" || apology.includes("\n")) {
  throw new Error("apology must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", apology, "utf8");
console.log(`wrote /output/entry.txt (${apology.length} characters)`);
console.log(apology);
