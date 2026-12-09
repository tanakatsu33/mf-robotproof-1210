import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I failed the traffic-light CAPTCHA four times, typed my password in all caps, and ate tomorrow's cookie today — no robot knows that shame.";

if (text.length === 0) throw new Error("Entry text must not be empty.");
if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
  throw new Error("Entry text must be a single line.");
}
if ([...text].length > 250) {
  throw new Error("Entry text must be at most 250 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
