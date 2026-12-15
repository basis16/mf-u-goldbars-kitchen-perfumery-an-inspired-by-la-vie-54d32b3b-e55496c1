import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Inspired by La Vie Est Belle — 30.00g sweet floral perfume
Use cosmetic fragrance oils/accords named for each note, not food. Ingredients: perfumer's alcohol 24.00g; top: pear 0.90g, blackcurrant 0.60g; heart: iris 0.90g, jasmine 0.60g, orange blossom 0.60g; base: praline 0.90g, vanilla 0.70g, tonka bean 0.50g, patchouli 0.30g. Total 30.00g (20% fragrance).
Mix: tare a clean glass bottle on a scale, pour in alcohol. Stir in base notes until dissolved, then heart, then top. Cap and shake 30 seconds; label with the date.
Macerate: store cool and dark 3 weeks, shaking gently daily for week 1, then twice a week. Rest 2 days, decant to a spray bottle; filter only if cloudy.
Patch-test first: spray a little on your inner wrist, wait 24 hours, and do not use if it irritates.`;

let out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry);
} catch {
  out = "./output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry);
}
console.log(entry);
console.log(`\nWrote ${entry.length} characters to ${out}`);
