// Contest: Baccarat Rouge 540: Write the Home Recipe
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Original inspired-by blend, not the commercial formula. Need perfumer's alcohol, amber spray bottle, droppers, and aroma materials from a perfumery supplier: ambroxan, iso e super, hedione, saffron accord, diluted jasmine absolute, fir balsam, cedarwood, oakmoss accord, ethyl maltol.
For 10 ml concentrate: ambroxan 3.0 ml, iso e super 2.5, hedione 2.0, saffron accord 0.6, jasmine 0.5, fir balsam 0.5, cedarwood 0.4, oakmoss accord 0.3, ethyl maltol solution 0.2. Add base first, then heart, saffron and jasmine last; swirl gently.
Dilute 2 ml concentrate in 8 ml alcohol (~20% parfum). Macerate sealed, dark and cool 3-4 weeks, swirling every few days, until the harsh top softens into amber-sugar glow.
Apply 1-2 sprays to pulse points, never rub. Store away from heat and light. Patch-test first, keep off broken skin, do not ingest, and check each material's IFRA skin limit.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back verification failed");
if (entry.length > 1000) throw new Error("Recipe exceeds 1000 characters");
if (!entry.includes("Patch-test")) throw new Error("Recipe safety note missing");
console.log(`Recipe ready at ${entry.length} characters`);
console.log(entry);
