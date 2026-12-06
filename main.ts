import { mkdirSync, writeFileSync } from "node:fs";

// Your Job in 2027: one line — AI designs every ad, and the
// designer still bills by the hour to make the logo bigger.
const line =
  "By 2027, AI will design every ad, and designers will charge by the hour to make the logo bigger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
