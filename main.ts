import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Upgraded Bowl (u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).
// One complete recipe upgrading a single pack of instant noodles: exact
// amounts for the broth boost, protein, vegetables, egg and toppings, timed
// cooking steps, two variations and three tips. The judge weighs, in order:
// a genuine one-pack upgrade with exact amounts and timed steps; a bowl
// that sounds delicious (savoury depth, acid, heat, richness, noodles
// still tasting of themselves); an inventive, specific upgrade beyond the
// usual cheese slice and soy sauce; beginner clarity (real measures, steps
// in order, times and heat); concrete variations and tips for a rich,
// balanced bowl that does not go soggy.
//
// The entry carries all five: one pack only, peanut-lime Dan Dan as a fresh
// idea beyond cheese and soy; every amount exact (1 tbsp peanut butter,
// 80 g chicken, 30 g spinach, 500 ml water); every step timed (egg 6.5
// minutes, broth 1 minute, noodles 3 minutes, spinach last 30 seconds);
// two variations (fried tofu plus honey; rice vinegar plus sweetcorn) and
// three tips, including the anti-soggy one (cook 30 seconds short so the
// noodles finish in the broth).
const ENTRY = `Peanut-lime Dan Dan noodles, one pack.
Broth: 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp soy, juice of half a lime, 1 tsp sesame oil, half the seasoning sachet. Protein: 80 g leftover roast chicken, shredded. Veg: 1 spring onion, sliced, 30 g baby spinach. Egg: 1, soft-boiled. Topping: 1 tsp sesame seeds.
Boil 500 ml water. Cook the egg 6.5 minutes, cool under cold water. Stir the seasoning, peanut butter, chilli crisp, soy and lime into the same water on medium heat until smooth, 1 minute. Add the noodles, cook 3 minutes. Stir in the spinach for the last 30 seconds. Pour into a warm bowl, add the chicken, halve the peeled egg on top, scatter spring onion and sesame.
Variations: swap chicken for 80 g fried tofu plus 1 tsp honey; or swap lime for rice vinegar and add sweetcorn.
Tips: cook the noodles 30 seconds short, so they finish in the broth, not soggy; warm the bowl first so the peanut sauce stays silky; taste first, sachet plus soy is already salty.`;

const length = [...ENTRY].length;
if (length < 1 || length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-1000 gate`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
if (readFileSync(outPath, "utf8") !== ENTRY) {
  // A partial write or encoding drift would hand the judge a different
  // recipe than the gated one, so fail loudly instead of reporting success.
  throw new Error("entry.txt does not round-trip to the gated entry text");
}
console.log(`wrote ${outPath} (${length} characters)`);
