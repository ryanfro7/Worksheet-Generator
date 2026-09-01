/* Bank builder - the server-side door.
 *
 *   node tools/bank-builder.mjs --target=comparatives --unit=3 --count=12
 *
 * Generates new practice sentences for a grammar target, runs them through
 * the SAME validators the browser uses (js/authoring.js), and writes only the
 * survivors to tools/out/ as a paste-ready data.js snippet.
 *
 * Two things this deliberately does NOT do:
 *   - write to js/data.js itself. A human reads the batch first.
 *   - run at print time. Worksheets are rendered from the bank by
 *     deterministic code; the model's job is finished before a teacher
 *     ever opens the generator.
 *
 * Auth: the SDK resolves ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN, or an
 * `ant auth login` profile on its own. Never hardcode a key here.
 */

import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");

/* ---- load the browser modules so there is exactly one validator ---- */
const files = ["rng.js", "data.js", "select.js", "templates.js", "authoring.js"];
const src = files.map((f) => fs.readFileSync(path.join(root, "js", f), "utf8")).join("\n");
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(src + ";globalThis.__api={COURSE,useLevel,buildPrompt,validateBank,toDataJs};", ctx);
const { COURSE, useLevel, buildPrompt, validateBank, toDataJs } = ctx.__api;

/* ---- args ---- */
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v === undefined ? true : v];
  })
);

/* A grammar target belongs to a level, so the level has to be chosen before
   anything is looked up. */
// Bridge is level 0, so the falsy-default idiom would make it unreachable.
const levelNumber = args.level === undefined ? 3 : Number(args.level);
if (!COURSE.levels.some((l) => l.level === levelNumber)) {
  console.error(`Unknown --level=${args.level}. Available: ${COURSE.levels.map((l) => l.level).join(", ")}`);
  process.exit(1);
}
const CURRICULUM = useLevel(levelNumber);

/* Model choice barely matters here, because validateBank() gates everything
 * that comes back. A cheaper model doesn't produce worse worksheets - it
 * produces a higher rejection rate, which you can see in the output and
 * decide about. So default to the cheap one and let --model override.
 *
 * Prices are $ per million tokens, correct as of mid-2026 - check
 * anthropic.com/pricing before quoting these to anyone.
 */
const MODELS = {
  haiku:  { id: "claude-haiku-4-5", in: 1, out: 5,  adaptiveThinking: false },
  sonnet: { id: "claude-sonnet-5",  in: 2, out: 10, adaptiveThinking: true },
  opus:   { id: "claude-opus-5",    in: 5, out: 25, adaptiveThinking: true },
};

const model = MODELS[args.model || "haiku"];
if (!model) {
  console.error(`Unknown --model. Choose one of: ${Object.keys(MODELS).join(", ")}`);
  process.exit(1);
}

const targetId = args.target;
const upToUnit = Number(args.unit) || CURRICULUM.units[CURRICULUM.units.length - 1].number;
const howMany = Number(args.count) || 12;

const point = CURRICULUM.grammarPoints.find((p) => p.id === targetId);
if (!point) {
  console.error("Usage: node tools/bank-builder.mjs --target=<id> [--unit=N] [--count=N]\n");
  console.error("Available targets:");
  CURRICULUM.grammarPoints.forEach((p) => console.error(`  ${p.id.padEnd(20)} ${p.name}`));
  process.exit(1);
}

/* ---- schema: the model's output shape is enforced, not hoped for ----
 *
 * `target` and `wrong` are in the schema because the prompt asks for them and
 * they are what unlock cloze, error-correction and multiple choice. Leaving
 * them out of the schema does not make them optional - the parser drops any
 * field the schema does not mention, so the batch arrives stripped of exactly
 * the parts that make it useful, and nothing says so. */
const BankSchema = z.object({
  sentences: z.array(
    z.object({
      text: z.string(),
      grammar: z.string(),
      difficulty: z.number().int().min(1).max(3),
      target: z.string().optional(),
      wrong: z.array(z.string()).optional(),
    })
  ),
});

const client = new Anthropic();

const prompt = buildPrompt(CURRICULUM, {
  grammarId: targetId,
  upToUnit,
  extraWords: args.words || "",
  howMany,
});

console.log(`Generating ${howMany} sentences for "${point.name}", vocabulary up to unit ${upToUnit}...\n`);

const response = await client.messages.parse({
  model: model.id,
  max_tokens: 16000,
  // Older models reject adaptive thinking; this task doesn't need it anyway.
  ...(model.adaptiveThinking ? { thinking: { type: "adaptive" } } : {}),
  system:
    "You write practice material for primary-school English learners. " +
    "Accuracy of the target structure matters more than variety or flair. " +
    "Follow the constraints exactly.",
  messages: [{ role: "user", content: prompt }],
  output_config: { format: zodOutputFormat(BankSchema) },
});

// Safety classifiers return HTTP 200 with this stop_reason - check before
// touching the content. (Server-side `fallbacks` is not wired up here: this
// content is about as benign as it gets, and combining the fallback beta with
// the parse helper is not a documented pairing. Add it if that changes.)
if (response.stop_reason === "refusal") {
  console.error("The request was declined:", response.stop_details);
  process.exit(2);
}

const payload = response.parsed_output;
if (!payload) {
  console.error("Model output did not parse against the schema.");
  process.exit(2);
}

/* ---- the gate ---- */
const result = validateBank(CURRICULUM, payload);

console.log(`accepted ${result.accepted.length} / ${payload.sentences.length}`);
result.accepted.forEach((s) => {
  // Show which exercise types each sentence can actually feed - a sentence
  // that only unscrambles is worth banking, but worth knowing about.
  const caps = s.caps || {};
  const gaps = [
    caps.errorCorrection ? null : "no error-correction",
    caps.multipleChoice ? null : "no multiple-choice",
    caps.cloze ? null : "no cloze",
  ].filter(Boolean);
  console.log(`  [${s.difficulty}] ${s.text}${gaps.length ? `   (${gaps.join(", ")})` : ""}`);
});

if (result.warnings && result.warnings.length) {
  console.log(`\n${result.warnings.length} note(s):`);
  result.warnings.forEach((w) => console.log(`  - ${w}`));
}

if (result.rejected.length) {
  console.log(`\nrejected ${result.rejected.length}:`);
  result.rejected.forEach((r) => {
    console.log(`  "${r.text}"`);
    r.reasons.forEach((why) => console.log(`      - ${why}`));
  });
}

if (!result.accepted.length) {
  console.log("\nNothing survived validation. Nothing written.");
  process.exit(0);
}

const outDir = path.join(here, "out");
fs.mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const outFile = path.join(outDir, `${targetId}-${stamp}.js`);

fs.writeFileSync(
  outFile,
  `/* Generated ${new Date().toISOString()} for "${point.name}".\n` +
    `   ${result.accepted.length} accepted, ${result.rejected.length} rejected by validation.\n` +
    `   READ THESE before pasting them into js/data.js. */\n\n` +
    toDataJs(result.accepted) +
    "\n"
);

console.log(`\nWritten to ${path.relative(root, outFile)}`);
console.log("Read it, then paste into js/data.js.");

/* What this actually cost. Printed every run so nobody has to trust an
   estimate - after two or three batches you know your real per-unit price. */
const u = response.usage;
const cost = (u.input_tokens / 1e6) * model.in + (u.output_tokens / 1e6) * model.out;
console.log(
  `\n${model.id}: ${u.input_tokens} in + ${u.output_tokens} out ` +
  `= $${cost.toFixed(4)} (about $${(cost / Math.max(1, result.accepted.length)).toFixed(4)} per usable sentence)`
);
