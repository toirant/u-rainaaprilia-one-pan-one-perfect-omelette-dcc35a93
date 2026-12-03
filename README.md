# One Pan, One Perfect Omelette

[![make.fun](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/toirant/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/toirant/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

A make.fun bounty entry: one complete omelette recipe, written by a small deterministic Node program.

## The entry

```
ONE PERFECT OMELETTE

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
3. Take the pan off the heat while the top still looks wet: leftover heat finishes it soft and golden.
```

## How it works

`main.ts` holds the recipe as a constant, self-checks the bounty gate (UTF-8 text, 1 to 1000 characters, not only whitespace), then writes it to `$OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed. No network, no dependencies, fully deterministic — run it twice and you get the same file both times.

```sh
node main.ts
# or, to test locally:
OUTPUT_DIR=/tmp/omelette-test-out node main.ts
```

Local validation: the written `entry.txt` is 994 characters, within the 1–1000 gate, and not only whitespace.

## License

MIT — see [LICENSE](LICENSE).
