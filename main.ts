// The wallet takes the witness stand and rates its owner's spending.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const testimony =
  "★☆☆☆☆ I was promised 'just the essentials,' then carried home a " +
  "2 a.m. gadget, three subscriptions, and a gym membership he " +
  "visits by email.";

const gateLimit = 199;
const length = [...testimony].length;
if (length === 0 || length > gateLimit) {
  throw new Error(`testimony is ${length} chars; gate is 1-${gateLimit}`);
}
if (testimony.split("\n").length !== 1) {
  throw new Error("the wallet gets one line, not a paragraph");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", testimony, "utf8");

if (readFileSync("/output/entry.txt", "utf8") !== testimony) {
  throw new Error("read-back failed: disk copy differs from testimony");
}
console.log(`wallet has spoken: ${length} chars, limit ${gateLimit}`);
