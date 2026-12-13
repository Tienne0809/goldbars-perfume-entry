import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry program: writes one original inspired-by perfume
// recipe to /output/entry.txt, falling back to ./output/entry.txt when
// /output is not writable (local runs). No input, no network, no randomness.
const entry = `Citrus Rose — an original inspired-by blend, not the commercial formula
Makes about 10 ml of spray.

You need: a clean 10 ml glass spray bottle, pipette or small funnel, 7 ml perfumer's alcohol (or 190-proof vodka), and the oils below. About 20 drops = 1 ml, so the 58 drops plus alcohol fill the bottle.

Top: 12 drops Sicilian orange oil, 10 drops bergamot oil.
Heart: 8 drops rose oil (May rose type), 6 drops jasmine oil, 4 drops lychee fragrance oil.
Base: 6 drops patchouli oil, 3 drops vetiver oil, 4 drops vanilla oil, 5 drops white musk fragrance oil.

Add base oils to the bottle first, then heart, then top. Pour in alcohol, cap, shake gently 30 seconds. Rest in a cool, dark cupboard 7 days, shaking once a day; 14 days smells smoother. Too strong? Add 1 ml alcohol. Too soft? Add 2 drops each orange and rose, rest 2 more days.

Safety: patch-test on inner elbow, wait 24 hours; stop if irritated. Keep away from eyes, broken skin, children, heat, and flame. External use only.`;

function writeTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

try {
  writeTo("/output");
} catch {
  writeTo(join(process.cwd(), "output"));
}
