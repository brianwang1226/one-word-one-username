// One Word, One Username, One Reward — make.fun entry.
//
// The competition asks for one word and nothing else: our own make.fun
// username. This program writes that single word to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), deterministically, with
// no network access and no other output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const USERNAME = "brian";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), USERNAME, "utf8");
