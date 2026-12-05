import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line promoting Indonesia to the world: a single dusk moment a
// reader can hear and smell — the call to prayer drifting over Yogyakarta
// rooftops as street carts fire up nasi goreng — plus a booking pull aimed
// at the reader's own empty seat on the plane. Two senses instead of one
// postcard image, and a scene no travel advert uses, so it sounds like
// someone who has been there. (The line uses an em dash, so it is 169
// characters but 171 bytes plus the newline.)
const LINE =
  "The call to prayer drifts over Yogyakarta rooftops as street carts fire up nasi goreng — Indonesia is smoke and spice at dusk, and your seat on the plane is still empty.";

// Guard the contest contract so a future edit cannot silently break it:
// the entry must stay a single line of 1-280 characters.
const isSingleLine = !LINE.includes("\n") && !LINE.includes("\r");
const isWithinLimit = LINE.length >= 1 && LINE.length <= 280;
if (!isSingleLine || !isWithinLimit) {
  throw new Error(
    `entry must be a single line of 1-280 characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
