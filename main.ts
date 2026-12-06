// Bitcoin Price Tomorrow: One Number, One Reason — make.fun entry
// (u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
// One exact BTC/USD price for tomorrow plus one sentence of concrete reasoning.
// Anchored to Dec 6, 2026: BTC ~$43,100–43,200 after Dec 5 close $45,028,
// Dec 4 close $45,500, Dec 3 close $52,853 — a sharp three-day flush, then a
// weak bounce. Writes the call to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const CALL =
  "BTC $44,000 by tomorrow's close. The $52,853 to $43,100 flush cleared leverage, buyers defended the $43K shelf twice, and the bounce stalls just under the $45,028 Dec 5 close — a coil under resistance, not a reversal.";

// One number, one case: exactly one price, one sentence of concrete reason.
if (CALL.length > 280) throw new Error(`call is ${CALL.length} chars, over the 280-char cap`);
if (CALL.length < 1) throw new Error("call is empty");
if (!CALL.includes("$44,000")) throw new Error("call must name its exact price");
if (!CALL.includes("$45,028")) throw new Error("call must name the level it stalls under");
if (CALL.split("$").length - 1 !== 5) throw new Error("call must name exactly five dollar figures: the call, the flush range, the shelf and the cap");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, CALL, "utf8");
console.log(`wrote ${CALL.length} chars from ${SCRIPT_DIR} to ${OUT_PATH}`);
