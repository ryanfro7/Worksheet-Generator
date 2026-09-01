const { load } = require("./harness.cjs");

function fresh() {
  return load();
}

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("  ok   " + name); }
  else { fail++; console.log("  FAIL " + name + (extra ? "  -> " + extra : "")); }
}

console.log("\n== parseLoose: the shapes people actually paste ==");
const G = fresh();

const goodUnit = {
  unit: { number: 7, title: "Restless Earth", bigQuestion: "Why do mountains explode?", icon: "\u{1F30B}" },
  vocab: [
    { word: "caldera", pos: "n", cat: "a volcano part", definition: "the huge hollow left after a volcano falls in", example: "The caldera filled with water." },
    { word: "pumice", pos: "n", cat: "a volcano part", definition: "a light rock full of bubbles", example: "The pumice floated on the sea." },
    { word: "cinder", pos: "n", cat: "a volcano part", definition: "a small piece of burnt rock", example: "One hot cinder burned the tent." },
    { word: "rumble", pos: "v", cat: "an action", definition: "to make a long deep sound", example: "The ground began to rumble." },
    { word: "vent", pos: "n", cat: "an action", definition: "an opening that lets gas escape", example: "Steam poured from the vent." }
  ],
  grammar: {
    name: "Present continuous", structure: "subject + am/is/are + verb-ing",
    sentences: [
      { text: "The mountain is shaking again", difficulty: 1, target: "is shaking", wrong: ["The mountain are shaking again.", "The mountain is shake again."] },
      { text: "Hot lava is running down the hill.", difficulty: 2, target: "is running", wrong: ["Hot lava are running down the hill.", "Hot lava is run down the hill."] },
      { text: "The people are leaving the village.", difficulty: 2, target: "are leaving", wrong: ["The people is leaving the village.", "The people are leave the village."] },
      { text: "Grey ash is falling on the roofs.", difficulty: 3, target: "is falling", wrong: ["Grey ash are falling on the roofs.", "Grey ash is fall on the roofs."] },
      { text: "Scientists are watching the crater closely.", difficulty: 3, target: "are watching" }
    ]
  },
  phonics: { focus: "Long o spelled oa and ow", columns: [
    { label: "oa", words: ["road", "coat", "boat", "toast", "float"] },
    { label: "ow", words: ["snow", "slow", "grow", "yellow", "window"] }
  ] }
};
const goodUnitJson = JSON.stringify(goodUnit, null, 2);

const cases = [
  ["plain JSON", goodUnitJson],
  ["markdown fence", "```json\n" + goodUnitJson + "\n```"],
  ["fence, no lang", "```\n" + goodUnitJson + "\n```"],
  ["chatty preamble", "Sure! Here is your unit:\n\n" + goodUnitJson],
  ["preamble + fence + outro", "Here you go!\n```json\n" + goodUnitJson + "\n```\nLet me know if you want more!"],
  ["BOM", "﻿" + goodUnitJson],
  ["trailing comma", goodUnitJson.replace(/\n(\s*)\}/g, ",\n$1}").replace(/\n(\s*)\]/g, ",\n$1]")],
  ["smart quotes", goodUnitJson.replace(/"unit"/, "“unit”")],
  ["// comments", "// the new unit\n" + goodUnitJson],
  ["unquoted keys", goodUnitJson.replace(/"(\w+)":/g, "$1:")]
];

cases.forEach(function (c) {
  const r = G.parseLoose(c[1]);
  ok(c[0], r.ok, r.ok ? "" : r.error.slice(0, 90));
});

console.log("\n== parseLoose: things that should still fail, but readably ==");
[["empty", "   "], ["not json at all", "I could not generate that, sorry."], ["truncated", goodUnitJson.slice(0, 200)]]
  .forEach(function (c) {
    const r = G.parseLoose(c[1]);
    ok(c[0] + " rejected with a message", !r.ok && r.error.length > 10, r.ok ? "unexpectedly parsed" : "");
  });

console.log("\n== detectPayload ==");
ok("unit pack", G.detectPayload(goodUnit) === "unit", G.detectPayload(goodUnit));
ok("sentence batch", G.detectPayload({ sentences: [{ text: "x", grammar: "y" }] }) === "sentences");
ok("bare sentence array", G.detectPayload([{ text: "x", grammar: "y" }]) === "sentences");
ok("bare vocab array", G.detectPayload([{ word: "x" }]) === "vocab");
ok("course export", G.detectPayload({ levels: [] }) === "course");

console.log("\n== validateUnit: the good pack ==");
{
  const g = fresh();
  const cur = g.useLevel(3);
  const res = g.validateUnit(cur, goodUnit, {});
  ok("not fatal", !res.fatal, res.fatal);
  ok("kept 5 words", res.vocab.length === 5, res.vocab.length);
  ok("kept 5 sentences", res.grammar && res.grammar.sentences.length === 5, res.grammar && res.grammar.sentences.length);
  ok("repaired missing full stop", res.grammar.sentences[0].text.slice(-1) === ".", res.grammar.sentences[0].text);
  ok("kept phonics", res.phonics && res.phonics.columns.length === 2);
  ok("gets fallback error rules", res.grammar.errorRules.length > 0);
  const counts = g.mergeUnit(cur, res);
  ok("merged", counts.words === 5 && counts.sentences === 5);
  ok("unit is selectable", cur.units.some(u => u.number === 7));
  // and it must actually render
  const pool = g.buildPool(cur, { focusUnit: 7, recycle: 0, maxDifficulty: 3 });
  let rendered = 0, threw = 0, empty = 0;
  g.TEMPLATES.forEach(function (t) {
    try {
      const out = t.render(pool, g.makeRng(1), { count: 8 });
      rendered++;
      if (/big-note/.test(out.body)) { empty++; console.log("       (empty: " + t.id + ")"); }
    } catch (e) { threw++; console.log("       THREW " + t.id + ": " + e.message); }
  });
  ok("all " + g.TEMPLATES.length + " templates render the imported unit", threw === 0 && rendered === g.TEMPLATES.length);
  console.log("       " + (rendered - empty) + "/" + rendered + " produced real content");
}

console.log("\n== validateUnit: forgiving where it used to reject ==");
{
  const g = fresh();
  const cur = g.useLevel(3);
  const sloppy = {
    unit: { number: 1, title: "Clashing Unit" },            // number already taken
    vocab: [
      { word: "squall", partOfSpeech: "noun", category: "a weather event", meaning: "a sudden violent burst of wind", sentence: "A squall hit the boats." },
      { word: "drizzle", pos: "n", cat: "a weather event", definition: "very fine light rain" },   // no example
      { word: "sleet", pos: "?", cat: "a weather event", definition: "rain mixed with snow", example: "The rain turned colder." }, // example lacks word
      { word: "downpour", pos: "n", definition: "a sudden heavy fall of rain", example: "The downpour flooded the yard." }        // no cat
    ],
    grammar: {
      name: "Present continuous",
      sentences: [                                          // no structure, no wrong/target anywhere
        { sentence: "the sky is turning grey" },
        { sentence: "Cold rain is falling on the field." },
        { sentence: "The trees are bending in the wind." },
        { sentence: "A gale is blowing across the bay." }
      ]
    }
  };
  const res = g.validateUnit(cur, sloppy, {});
  ok("not fatal despite every field being sloppy", !res.fatal, res.fatal);
  ok("renumbered around the clash", res.unit.number !== 1, "got " + res.unit.number);
  ok("kept all 4 words", res.vocab.length === 4, res.vocab.length + " kept, rejected: " + JSON.stringify(res.rejected));
  ok("defaulted the unknown pos", res.vocab[2].pos === "n", res.vocab[2].pos);
  ok("defaulted the missing cat", res.vocab[3].cat === "a word", res.vocab[3].cat);
  ok("dropped the mismatched example", res.vocab[2].example === "", JSON.stringify(res.vocab[2].example));
  ok("kept all 4 sentences", res.grammar.sentences.length === 4, res.grammar.sentences.length);
  ok("capitalised + punctuated", res.grammar.sentences[0].text === "The sky is turning grey.", res.grammar.sentences[0].text);
  ok("warns instead of failing", res.warnings.length > 0, res.warnings.length + " warnings");
  ok("generic rules make error-correction possible",
    g.corruptions(res.grammar.sentences[1].text, res.grammar.errorRules, null).length > 0);

  g.mergeUnit(cur, res);
  const pool = g.buildPool(cur, { focusUnit: res.unit.number, recycle: 0, maxDifficulty: 3 });
  let threw = 0;
  g.TEMPLATES.forEach(function (t) {
    try { t.render(pool, g.makeRng(2), { count: 8 }); } catch (e) { threw++; console.log("       THREW " + t.id + ": " + e.message); }
  });
  ok("sloppy unit still renders every template", threw === 0);
}

console.log("\n== validateUnit: replace mode ==");
{
  const g = fresh();
  const cur = g.useLevel(3);
  const before = cur.vocab.filter(v => v.unit === 1).length;
  const res = g.validateUnit(cur, Object.assign({}, goodUnit, { unit: { number: 1, title: "Replaced" } }), { onCollision: "replace" });
  ok("marks what it replaces", res.replacing === 1, res.replacing);
  g.mergeUnit(cur, res);
  ok("old unit 1 vocab is gone", cur.vocab.filter(v => v.unit === 1).length === 5, cur.vocab.filter(v => v.unit === 1).length + " (was " + before + ")");
  ok("only one unit numbered 1", cur.units.filter(u => u.number === 1).length === 1);
}

console.log("\n== validateBank: sentence batches ==");
{
  const g = fresh();
  const cur = g.useLevel(3);
  const res = g.validateBank(cur, {
    sentences: [
      { text: "A tiger is faster than a bear.", grammar: "l3-comparatives", difficulty: 1 },
      { sentence: "the sea is calmer than the river", grammar: "Comparative adjectives" },  // alias key + fuzzy id + no caps
      { text: "A hill is smaller than a mountain.", grammar: "l3-comparatives", difficulty: 9 }, // bad difficulty
      { text: "A cheetah is faster than a lion.", grammar: "l3-comparatives", difficulty: 1 },   // duplicate of banked
      { text: "Too short.", grammar: "l3-comparatives", difficulty: 1 },
      { text: "This one has no target at all.", grammar: "nonsense-id", difficulty: 1 }
    ]
  });
  ok("accepted the good ones", res.accepted.length === 3, res.accepted.length + " accepted");
  ok("fuzzy grammar name resolved", res.accepted.some(a => /calmer/.test(a.text)));
  ok("repaired capital + full stop", res.accepted.some(a => a.text === "The sea is calmer than the river."));
  ok("clamped bad difficulty", res.accepted.every(a => a.difficulty >= 1 && a.difficulty <= 3));
  ok("rejected duplicate", res.rejected.some(r => /already in the bank/.test(r.reasons.join())));
  ok("rejected too-short", res.rejected.some(r => /too short/.test(r.reasons.join())));
  ok("rejected unknown grammar id", res.rejected.some(r => /which grammar target/.test(r.reasons.join())));
  ok("reports capability gaps as warnings", res.warnings.length > 0, JSON.stringify(res.warnings).slice(0, 120));
  const added = g.mergeIntoBank(cur, res.accepted);
  ok("merged " + added, added === 3);
}

console.log("\n== course export / import round trip ==");
{
  const g = fresh();
  const dump = JSON.parse(JSON.stringify(g.exportCourse(g.COURSE)));
  ok("has 7 levels", dump.levels.length === 7);
  const g2 = fresh();
  const res = g2.importCourse(g2.COURSE, dump);
  ok("imported", !res.fatal, res.fatal);
  ok("counts match", res.levels === 7 && res.units === 126 && res.words === 1008, JSON.stringify(res));
  const cur = g2.useLevel(2);
  ok("still renders after round trip", (function () {
    const pool = g2.buildPool(cur, { focusUnit: 2, recycle: 1, maxDifficulty: 3 });
    try { g2.TEMPLATES.forEach(t => t.render(pool, g2.makeRng(3), { count: 8 })); return true; }
    catch (e) { console.log("       " + e.message); return false; }
  })());
  ok("junk course rejected", !!g2.importCourse(g2.COURSE, { levels: [] }).fatal);
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
