import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last words of a phone at 1% battery: one line, exactly as assigned.
const LAST_WORDS =
  "Tell Instagram I loved it, tell the banking app I'm sorry, and tell the group chat I read everything and judged all of you. Signing off at 1%.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, LAST_WORDS, "utf8");
