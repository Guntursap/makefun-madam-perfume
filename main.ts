import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

// One short DIY recipe for a Madam Moiselle-inspired perfume, built from
// the public notes: a citrus top, a floral heart, and a warm base.
// Proportions are drops per 100 ml of perfume alcohol, with maceration
// steps and a safety note at the end. The recipe must stay under the
// competition's 280-character gate, so every word earns its place.
const text =
  "In 100ml perfume alcohol: top 6 orange, 4 mandarin, 3 bergamot, 2 orange blossom; heart 4 Turkish rose, 3 jasmine, 2 ylang ylang, 2 mimosa; base 3 patchouli, 2 white musk, 2 vanilla, 1 vetiver, 1 tonka, 1 opoponax. Macerate 4 weeks, shake daily, strain. Patch-test, no flame.";

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
process.stdout.write(text);
