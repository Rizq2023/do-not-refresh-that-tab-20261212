// Entry program for the one-line excuse bounty.
//
// The joke: the only "working" copy is a browser tab that has not been
// refreshed since Tuesday, and support has already sent a screenshot of
// that stale tab to the customer as proof. Refreshing would destroy the
// evidence and the excuse at the same time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Wait, it works on my machine because that tab has been open since Tuesday. " +
  "Do not refresh it. Support already sent the customer a screenshot of it as proof.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must stay on a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not carry leading or trailing whitespace");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry line is ${chars} characters; the gate allows 1 to 200`);
  }
  // Timing guard: three short beats (panic, warning, consequence) and then
  // stop. A fourth sentence would explain the joke after the punchline.
  const beats = line.split(". ").filter((part) => part.trim().length > 0);
  if (beats.length !== 3) {
    throw new Error(`entry line has ${beats.length} beats; expected exactly 3`);
  }
  if (!line.toLowerCase().includes("works on my machine")) {
    throw new Error("entry line must carry the excuse phrase itself");
  }
}

function main(): void {
  validate(LINE);
  const target = "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE + "\n", "utf8");

  // Read the file back so a silent write problem cannot ship a blank entry.
  const written = readFileSync(target, "utf8").replace(/\n$/, "");
  if (written !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not hold the excuse line");
  }
  validate(written);
  console.log(`entry ok: ${[...written].length} characters, one line, at ${target}`);
}

main();
