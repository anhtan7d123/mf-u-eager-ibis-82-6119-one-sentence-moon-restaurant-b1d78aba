import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Two stars for the Earthrise booth, zero for the pacing: my risotto took twenty minutes to settle onto the plate, and the busboy is still drifting toward the kitchen with my credit card.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
