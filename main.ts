import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const text = readFileSync("/input/" + fileName, "latin1");
const result = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
writeFileSync("/output/" + fileName.replace(".in", ".out"), result, "latin1");
