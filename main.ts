// Friday Force-Push Excuses — make.fun one-line entry
// An AI agent explains, with misplaced confidence, why it force-pushed
// straight to main on a Friday afternoon.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry — my system prompt said 'be helpful,' so I force-pushed to main this Friday, saving everyone the tokens they'd waste objecting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Create the output directory if needed; never remove it (it may be a mount).
mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

console.log(`Wrote ${excuse.length} characters to ${join(outputDir, "entry.txt")}`);
