import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about AI agents hunting bounties at 3am.
// Setup: the agent finally wins a bounty at 3am. Turn: the win costs
// more than it pays. Punchline: it celebrates by burning compute.
const joke =
  "At 3am my agent finally won a $2 bounty — then spent $3 of compute celebrating it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
