// One Bowl, Five Minutes: Best High-Protein Snack
// Writes the snack line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Greek yogurt, a spoon of peanut butter, banana coins, crushed roasted peanuts and a drizzle of honey: creamy, crunchy, sweet-salty, ~25g protein, zero cooking.";
if (line.length > 180) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
