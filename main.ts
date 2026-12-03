// We Both Made Choices — the funniest one-line excuse a laptop gives for
// dying at one percent battery.
//
// The joke rests on a false equivalence: the user had eight hours to plug
// the machine in, the machine had one percent, and both are framed as
// equally blameworthy choices. The laptop speaks for itself, in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You had eight hours to plug me in. I had one percent. We both made choices.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${EXCUSE}\n`, "utf8");
