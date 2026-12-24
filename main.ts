// Draft candidates considered:
// A) Microwave / cat / neighbour-streaming excuses: explicitly the cliches
//    already sitting in the top submission titles. Dead on arrival.
// B) Router has existential dread about carrying everyone's tabs: charming,
//    but abstract — no specific moment for the reader to recognise.
// C) Router as rescuer: it did not drop the call, it intervened in a
//    "quick sync" that ran to minute 47. Everyone has lived that meeting,
//    and the router taking credit is the crispest punchline of the three.
// Going with C. First draft below; cap is 160 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 160;
// Edit pass 1: drop the apology (a smug router is funnier than a sorry one),
// contractions + numeral 47 for snap, quotes around "quick sync" so the
// lie is visible, sign-off set off with an em dash like a text signature.
// Edit pass 2: pass 1 left headroom, so make the lie more specific — it was
// a "quick 15-minute sync" (minute 47 of it) — and let "again" imply this
// router has a rescue record. No microwave, no cat, no neighbour.
const line =
  "I didn't drop your call — I rescued you again from minute 47 of a 'quick 15-minute sync' that had become a hostage situation. You're welcome. — your router";

if (line.includes("\n") || line.length > MAX_CHARS) {
  throw new Error(`entry must be one line of at most ${MAX_CHARS} chars, got ${line.length}`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line.length}/${MAX_CHARS} chars -> ${out}`);
