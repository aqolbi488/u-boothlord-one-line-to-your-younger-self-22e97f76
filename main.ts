import { mkdirSync, writeFileSync } from "node:fs";

const line = "Kid, you will rehearse telling Dad you love him to the bathroom mirror until the mirror is the only one left who hears it, so say it badly tonight instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
