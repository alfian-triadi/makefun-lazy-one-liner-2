import { mkdirSync, writeFileSync } from "node:fs";

// One lazy one-liner, well under the 200-character cap.
// Tightened from the first draft: shorter setup, punchline lands last.
const line =
  "I bought a robot vacuum so I'd never clean again. It's been dead a month — plugging it in felt like managing an employee.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
