// Writes the entry line to entry.txt beside this file.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I snoozed myself — even alarm clocks need five more minutes before facing you.";
const here = import.meta.dirname;
const text = `${entry}\n`;
const outputName = "entry.txt";

const targets = [join(here, outputName)];
if (existsSync("/output")) {
  targets.push("/output/entry.txt");
}

let wrote = false;
for (const target of targets) {
  try {
    writeFileSync(target, text, "utf8");
    wrote = true;
  } catch {
    // Keep trying the next target; local and sandbox runs differ.
  }
}
if (!wrote) {
  throw new Error("could not write entry.txt");
}

console.log(entry);
