// One Pack, One Seriously Upgraded Bowl
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One 80 g pack of Indomie Chicken Flavour. Broth: 400 ml water, 10 g butter, 5 ml soy sauce, 5 ml lime juice, 1 tsp smoked paprika. Protein: 60 g chicken thigh. Vegetables: 50 g bok choy, 40 g sweetcorn. Egg: 1 egg. Toppings: 10 g fried shallots, 5 g chilli.

1. Boil the water on high, add the egg, boil 6 minutes, cool under cold water, peel.
2. Melt the butter on medium, stir in the paprika 30 seconds, add the chicken and corn, simmer 3 minutes.
3. Add the noodles and bok choy, cook 2 minutes on medium-high, stir in the seasoning, soy and lime, cook 30 seconds more.
4. Bowl it, halve the egg, scatter shallots, chilli.

Variations: 60 g tofu for the chicken, plus 5 ml sesame oil; or 5 g ginger for the paprika, 10 g peanuts on top.

Tips: noodles 2 minutes only, so they stay springy; lime off the boil, so it stays bright; eat in 5 minutes, before the noodles drink the broth.

Give the halved egg to the person beside you: the best bite is theirs, and the bowl is better for it.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
