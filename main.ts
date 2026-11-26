import { mkdirSync, writeFileSync } from "node:fs";

// One funny one-line review a dog gives the mailman.
// The joke lands on the turn: a polite thank-you that turns out to be a bite.
// The grievance is dog-specific — a mail slot too high to reach, a visitor who
// always flees — so the review reads like a real one-star complaint from a dog.
const line =
  "One star. He visits every day, drops letters through a slot I can't reach, then runs away before I can thank him properly — with my teeth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
