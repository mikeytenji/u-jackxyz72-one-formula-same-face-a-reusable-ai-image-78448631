import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const lines = [
  "SAME FACE: SEF",
  "FACE LOCK: Sef,61,skull 1.18:1,jaw 140deg,amber #B06A1E eyes,gap 0.9 eye-w,brow-eye 8mm,notch left brow,nose 0.32 face,thin upper/full lower lip,forked grey beard,bald fringe #9A9A94,3 spots right temple,skin #8A5A3B,pores,no smoothing",
  "STYLE+LIGHT LOCK: risograph 2-ink grain,misregister 1mm;#143C4B/#D95D39/#F2E6CF;key up-left 40deg,rim up-right,3200K,hard shadow;lock>scene light",
  "TEMPLATE: [FACE]+[STYLE] verbatim,anchor:1.3+{neg=new face}{pose=3/4}{expr=calm}{wear=teal coat}{cam=85mm}{scene=studio}{prop=none}{seed=7};slots only;new face=swap FACE+anchor",
  "S1 harbor dawn/oilskin/back-look/rope/35mm waist:'Sef 1.18:1,left notch,amber eyes'",
  "S2 bakery/apron/laughing/flour hands/50mm close:'Sef 1.18:1,left notch,amber eyes'",
  "S3 desert/cloak+scarf/profile/staff/24mm full:'Sef 1.18:1,left notch,amber eyes'",
  "CHECK(PASS=all7,FAIL=reroll,inpaint marker,locks fixed):notch left brow;gap 0.9;amber both;catchlight UL,rim UR;2 inks+paper only;5 fingers/hand;grain even 1mm,spots right temple",
];

const entry = lines.join(String.fromCharCode(10));
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("entry length out of range: " + entry.length);
}
const anchor = "Sef 1.18:1,left notch,amber eyes";
const anchorCount = entry.split(anchor).length - 1;
if (anchorCount !== 3) {
  throw new Error("face anchor must repeat in all 3 scenes, found: " + anchorCount);
}

const out = process.env.MAKEFUN_OUTPUT_DIR;
const dir = out ? (path.isAbsolute(out) ? out : path.join(process.cwd(), out)) : "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(path.join(dir, "entry.txt"), entry, "utf8");
console.log("entry chars:", entry.length);
