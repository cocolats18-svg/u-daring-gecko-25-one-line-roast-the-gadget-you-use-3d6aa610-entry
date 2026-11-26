// One-Line Roast: The Gadget You Use Every Day — make.fun entry
// u-daring-gecko-25-one-line-roast-the-gadget-you-use-3d6aa610
//
// One fresh line roasting the phone — the gadget used every day.
// The battery dies by mid-afternoon, then clings to 1% for an hour:
// not a battery, a drama queen milking its finale.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My phone dies at 4pm daily, then clings to 1% for another hour — that's not a battery, it's a drama queen milking its finale.";

// The gate allows 1 to 200 characters; refuse to write anything outside it.
if (ROAST.length < 1 || ROAST.length > 200 || ROAST.trim().length === 0) {
  throw new Error(`roast is ${ROAST.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
