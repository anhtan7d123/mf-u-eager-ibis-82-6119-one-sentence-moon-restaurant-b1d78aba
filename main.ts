import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The Earthrise view does heroic work for a dining room where my soup floated off the spoon, the silence made every chew deafening, and the check still charged an atmosphere fee.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
