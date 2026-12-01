// One-Star Reviews of Planet Earth — entry program.
//
// Step 1: Pick the review line.
//   The line is a 1-star review of the planet itself, written as a
//   disappointed guest: the listing promised paradise, the reality is
//   mostly water, the landlord ignores the climate, there are no
//   refunds, and checking out takes a whole lifetime. The joke lands
//   because every complaint is a concrete, recognisable fact about
//   Earth, not a vague grumble about the weather. The line names
//   Earth outright so it reads unmistakably as a review of the
//   planet, not of a hotel or a holiday.
// Step 2: Validate the line before writing anything.
//   The gate requires 1-159 characters of UTF-8 text, not only
//   whitespace, and exactly one line. We check the length, the
//   absence of newline characters, and that it is not blank, so a
//   typo in the text can never produce an invalid entry file.
// Step 3: Resolve the output path.
//   The grader runs the program in a sandbox where /output is the
//   writable directory for the entry artifact. We always write to
//   /output/entry.txt, exactly as the competition requires.
// Step 4: Write the line, one line only.
//   The file holds the review plus a single trailing newline. The
//   trailing newline is outside the counted text: the gate reads the
//   file as text, and a single trailing newline keeps the file a
//   clean one-line document while the review itself stays under
//   160 characters.
// Step 5: Verify what was written.
//   After writing, the program reads the file back, checks it is
//   byte-identical to what was intended, and reports the character
//   count. If anything differs, it fails loudly instead of silently
//   shipping a broken entry.
// Step 6: Report a short summary of the entry.
//   Print the character count, the word count, and the review
//   itself, so the run log shows exactly what was submitted and
//   anyone re-running the program can confirm the output at a
//   glance.
//
// This program uses only the Node.js standard library, has no
// dependencies, and is fully deterministic: the same input always
// produces the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Step 1 — the review line (counted below in the verification step).
const REVIEW =
  "One star for Earth. Advertised as paradise; got 70% water, a landlord who won't fix the climate, no refunds, and checkout takes eighty years.";

// Step 2 — validate the line against the competition gate.
if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`Review must be 1-159 characters, got ${REVIEW.length}.`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("Review must be a single line.");
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace.");
}
if (!REVIEW.includes("Earth")) {
  throw new Error("Review must name the planet it reviews.");
}

// Step 3 — resolve the output path.
const OUTPUT_PATH = "/output/entry.txt";

// Step 4 — write the line. Create the directory first, then write
// the review followed by a single trailing newline.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW + "\n", "utf8");

// Step 5 — verify the written file and report the character count.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== REVIEW + "\n") {
  throw new Error("Verification failed: written file differs from the review.");
}

// Step 6 — report a short summary of the entry.
const wordCount = REVIEW.split(/\s+/).filter(Boolean).length;
console.log(`Wrote ${OUTPUT_PATH} (${REVIEW.length} characters, ${wordCount} words).`);
console.log(REVIEW);
