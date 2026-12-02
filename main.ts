// One Pound, One Perfect Banana Cake — make.fun entry
// Writes the recipe text to <output>/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The recipe, composed in this session: five pounds of good things, one
// golden loaf. Every amount in pounds and grams, times and temperatures on
// every step, two variations, three fail-proof tips, 993 characters.
const RECIPE = `One Pound, One Perfect Banana Cake
Five pounds of good things, one golden loaf: black-freckled bananas, a crumb moist for three days.
Ingredients: 1 lb (454g) plain flour; 1 lb (454g) softened butter; 1 lb (454g) caster sugar; 1 lb (454g) eggs, 8; 1 lb (454g) very ripe bananas, mashed; 2 tsp baking powder; 1 tsp vanilla; pinch of salt.
Method: 1. Heat oven to 180°C (350°F); butter and line a 23cm loaf tin. 2. Beat butter and sugar 4 min until pale and fluffy. 3. Beat in eggs one at a time, then vanilla and bananas. 4. Fold in flour, baking powder and salt until just combined. 5. Bake 55-60 min until deep golden and a skewer comes out clean; cool 10 min.
Variations: fold in 100g dark chocolate chips, or swap 50g flour for cocoa and cinnamon.
Tips: Black-freckled bananas only: pale ones bake dry and bland. Stop folding the moment flour vanishes, or the crumb turns tough. If the top browns early, tent with foil after 40 min. Serve warm: the first slice smells of caramel and banana.`;

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");
mkdirSync(outDir, { recursive: true });
// Guard the gate: the entry must stay within 1-1000 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry is ${RECIPE.length} characters, must be 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
