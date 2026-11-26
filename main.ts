// Pigeon Pitch, One Line — entry for make.fun competition
// u-donrulezz-pigeon-pitch-one-line-af06c6cf
// Writes the one-line elevator pitch to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm raising a seed round for CooDrop — an app that delivers premium crumbs to every rooftop in the city. The birds are already lined up; the statues never saw it coming.";

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
