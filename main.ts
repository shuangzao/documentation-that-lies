import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Cursor-based pagination is stable under concurrent writes: each record is returned exactly once, in order.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
