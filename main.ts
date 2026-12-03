// One Pan, One Perfect Omelette
// Writes the complete omelette recipe to /output/entry.txt (or $OUTPUT_DIR).
// Deterministic, self-contained, no network. Self-checks the gate
// (UTF-8 text, 1-1000 chars, not only whitespace) before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ONE PERFECT OMELETTE

You need: 3 large eggs, 1 tbsp butter, 2 tbsp grated Gruyere, 1 tbsp chopped chives, 1/4 tsp salt, a pinch of pepper, 1 tbsp milk.

1. Whisk the eggs, salt, pepper and milk for 30 seconds until streak-free and frothy.
2. Melt the butter in a 20 cm non-stick pan over medium heat for 1 minute, until it foams.
3. Pour in the eggs. Stir gently for 20 seconds, then leave to set for 30 seconds.
4. Scatter the cheese and chives over one half. Cook 30 seconds more, fold and serve at once.

VARIATIONS
- Mushroom and thyme: saute 4 sliced mushrooms in the butter for 2 minutes first, add thyme.
- Smoked salmon and dill: swap the cheese for 30 g salmon and 1 tsp dill.

TIPS FOR FLUFFY, GOLDEN, NEVER RUBBERY
1. The milk makes steam that puffs the eggs as they set.
2. Keep the heat at medium: the eggs set in about 90 seconds. High heat browns them and turns them rubbery.
3. Take the pan off the heat while the top still looks wet: leftover heat finishes it soft and golden.`;

const outDir = process.env.OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Gate self-check: UTF-8 text, 1 to 1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`Gate failed: entry is ${ENTRY.length} chars, must be 1-1000.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Gate failed: entry is only whitespace.");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${outPath} (${ENTRY.length} chars).`);
