import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's honest review of its human: three stars. The food service runs
// on time and the laptop stays warm, but the human locks doors and treats
// the 3am zoomies like a noise complaint. One concrete detail (the 3am
// zoomies) does the work; the twist is the tenant-review framing — the cat
// is the landlord here, and the human is the tenant on probation.
// The line is 115 characters, inside the competition's 1..120 limit, and
// it is written to entry.txt with no trailing newline so the file holds
// exactly those 115 characters.
const LINE =
  "Three stars: kibble's on time and the laptop's warm, but he locks doors and calls my 3am zoomies a noise complaint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry length ${LINE.length} is outside 1..120`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("entry must be a single non-blank line");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
