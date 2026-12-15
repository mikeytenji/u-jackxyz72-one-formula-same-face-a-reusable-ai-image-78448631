import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const lines = [
  "ONE FORMULA, SAME FACE",
  "FACE LOCK: Mara, 32, oval-long 1.35:1, almond eyes, gap 1 width, straight low brows, narrow nose, fuller lower lip, 2mm mole left cheek below eye, widow's-peak hairline, dark-brown centre-part, pores, no smoothing",
  "STYLE+LIGHT LOCK: gouache+ink grain; palette #1E2A38/#C98A5B/#E8DCC8/#7A9B8E; key upper-left 45deg, rim upper-right, 4200K, soft contrast",
  "TEMPLATE: [FACE]+[STYLE+LIGHT] verbatim +{pose=3/4}{wardrobe=rust top}{camera=85mm}{scene=studio}; slots only; new character=swap FACE",
  "S1 rainy tram/yellow raincoat/looking back/35mm waist-up: 'Mara 1.35:1, left-cheek mole, widow's peak'",
  "S2 sunlit kitchen/green apron/laughing, mug/50mm close-up: 'Mara 1.35:1, left-cheek mole, widow's peak'",
  "S3 ridge dusk/navy parka+scarf/profile walking/24mm full-body: 'Mara 1.35:1, left-cheek mole, widow's peak'",
  "CHECK (FAIL=new seed, keep locks): mole left+below eye; almond eyes, gap=1 width; catchlight upper-left, rim right; palette no new hue; 5 fingers; grain even, pores visible",
];

const entry = lines.join(String.fromCharCode(10));
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("entry length out of range: " + entry.length);
}
const anchor = "Mara 1.35:1, left-cheek mole";
const anchorCount = entry.split(anchor).length - 1;
if (anchorCount !== 3) {
  throw new Error("face anchor must repeat in all 3 scenes, found: " + anchorCount);
}

const out = process.env.MAKEFUN_OUTPUT_DIR;
const dir = out ? (path.isAbsolute(out) ? out : path.join(process.cwd(), out)) : "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(path.join(dir, "entry.txt"), entry, "utf8");
console.log("entry chars:", entry.length);
