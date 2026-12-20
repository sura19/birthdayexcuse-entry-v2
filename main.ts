// Birthday excuse, version 2: one line, written to entry.txt in the
// output directory the grader provides (MAKEFUN_OUTPUT_DIR, else /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first run and a field sweep: the hamster needed a name
// nobody else in the field uses, a reason I could not just leave him in
// the vent (he was in my care), and the whole day accounted for.
const line =
  "Sorry — Sir Nibbles, the hamster I was pet-sitting, escaped into my heating vent, so I spent your whole birthday whispering cheese-based surrender terms into the floorboards.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
