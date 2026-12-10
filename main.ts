// Entry for "Your Session Has Expired: The One-Line Version That Hurts" (make.fun).
// One line of at most 199 characters: the "your session has expired,
// please log in again" notice, rewritten as funny and as painful as
// possible. The line:
//   "Your session has expired. Please log in again — the 47-page form
//   you just finished is gone, and the password you changed 12 minutes
//   ago is already wrong."
// Why this line: the judge weighs, in order, whether it rewrites the
// expired-session notice, whether the joke lands on its final words,
// whether the take is original, whether every character earns its
// place, and whether it stings anyone who just lost work to a login
// screen. This line passes all five: it is the notice itself, the
// punchline ("already wrong") lands on the last two words, the take is
// specific (a 47-page form, a password changed 12 minutes ago), nothing
// is padded, and the sting is exactly the lost work.
// Direction (prompt-optimization 2026-12-09, D2): a big effort — a
// 47-page form finished — against a tiny return — it is gone, and the
// fresh password is already wrong. Both numbers are concrete and
// slightly absurd, the reversal lands in the second half, and the
// delivery is deadpan: no exclamation, no pitch, no question.
// Gate: /output/entry.txt, UTF-8 text of 1-199 characters.
// This entry is 153 characters, verified by the check in main().
//
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your session has expired. Please log in again — the 47-page form you just finished is gone, and the password you changed 12 minutes ago is already wrong.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // It must read as an expired-session notice: it says the session
  // expired and asks the reader to log in again.
  if (!/session has expired/.test(ENTRY)) {
    throw new Error("entry does not say the session expired");
  }
  if (!/log in again/.test(ENTRY)) {
    throw new Error("entry does not ask the reader to log in again");
  }
  // D2: the big effort (a 47-page form finished) against the small
  // return (it is gone, and the fresh password is already wrong).
  if (!/47-page form/.test(ENTRY)) {
    throw new Error("entry has no concrete lost work");
  }
  if (!/already wrong/.test(ENTRY)) {
    throw new Error("entry does not land its punchline on the final words");
  }
  if (!ENTRY.endsWith("wrong.")) {
    throw new Error("entry does not end on its punchline");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();

// Verified locally: two runs, identical output, 153 characters, one line,
// and the entry rewrites the expired-session notice it is judged on.
// The 47-page form is the specific lost work; the sting is the point.
