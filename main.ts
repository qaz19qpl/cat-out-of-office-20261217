// Cat's Out-of-Office: writes the cat's one-line auto-reply to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const reply =
  "My human is on vacation and left me in charge: your email has been received, sat on, and will be answered at 3 a.m. at a full hallway sprint.";

// Self-validation against the gate: one line, 1-200 characters, not blank.
if (reply.includes("\n") || reply.includes("\r")) {
  throw new Error("reply must be a single line");
}
if (reply.trim().length === 0 || reply.length > 200) {
  throw new Error(`reply length ${reply.length} is outside 1-200 characters`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const payload = reply + "\n"; // fixed bytes every run: deterministic output
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, payload, "utf8");
chmodSync(outPath, 0o644);

// Read back and fail loudly rather than ship a truncated or altered file.
const written = readFileSync(outPath, "utf8");
if (written !== payload) {
  throw new Error("output file does not match the intended reply");
}
console.log(reply);
