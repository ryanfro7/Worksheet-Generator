const { load } = require("./harness.cjs");
const G = load();
let bad = 0;
function fail() { bad++; console.log.apply(console, ["  " + arguments[0]].concat([].slice.call(arguments, 1))); }

G.COURSE.levels.forEach(function (L) {
  console.log("L" + L.level, L.name, "| units", L.units.length, "| vocab", L.vocab.length,
    "| grammar", L.grammarPoints.length, "| phonics", L.phonicsPatterns.length,
    "| sentences", L.grammarPoints.reduce((a, p) => a + p.sentences.length, 0));

  L.vocab.forEach(function (v) {
    const re = new RegExp("\\b" + v.word + "\\b", "i");
    if (!re.test(v.example)) fail("BAD EXAMPLE:", v.word, "|", v.example);
    if (re.test(v.definition)) fail("DEF USES WORD:", v.word);
    if (["n", "v", "adj", "adv"].indexOf(v.pos) === -1) fail("BAD POS:", v.word, v.pos);
  });

  const seenW = {};
  L.vocab.forEach(function (v) { if (seenW[v.word]) fail("DUP VOCAB:", v.word); seenW[v.word] = 1; });

  L.phonicsPatterns.forEach(function (p) {
    const u = {};
    p.columns.forEach(function (c) {
      c.words.forEach(function (w) {
        if (w.indexOf(c.label) === -1) fail("BAD PHONICS:", p.id, c.label, w);
        if (u[w]) fail("DUP PHONICS WORD:", p.id, w);
        u[w] = 1;
      });
    });
    if (p.columns.length < 2) fail("PHONICS NEEDS 2 COLS:", p.id);
  });

  // odd-one-out needs one category of 3+ and a second category, per unit
  L.units.forEach(function (unit) {
    const cats = {};
    L.vocab.filter(v => v.unit === unit.number).forEach(v => cats[v.cat] = (cats[v.cat] || 0) + 1);
    const keys = Object.keys(cats);
    const big = Math.max.apply(null, keys.map(k => cats[k]).concat([0]));
    if (keys.length < 2 || big < 3) fail("ODD-ONE-OUT WEAK: L" + L.level + " u" + unit.number, JSON.stringify(cats));
    if (!L.phonicsPatterns.some(p => p.unit === unit.number)) fail("NO PHONICS: L" + L.level + " u" + unit.number);
    if (!L.grammarPoints.some(p => p.unit === unit.number)) fail("NO GRAMMAR: L" + L.level + " u" + unit.number);
  });

  /* Every correct sentence in the level, so we can prove no "wrong" version is
     itself one of them. A find-the-mistake question whose mistake is a valid
     banked sentence is the worst failure this app can print. */
  const correct = {};
  L.grammarPoints.forEach(function (p) {
    p.sentences.forEach(function (s) { correct[s.text.toLowerCase().replace(/\s+/g, " ").trim()] = p.id; });
  });

  // every grammar sentence must be breakable (error correction) and most need 2 (choose-correct)
  L.grammarPoints.forEach(function (p) {
    const rules = p.errorRules || [];
    let none = 0, one = 0;
    p.sentences.forEach(function (s) {
      const seen = {};
      const variants = [];
      (s.wrong || []).forEach(function (w) { if (w && w !== s.text && !seen[w]) { seen[w] = 1; variants.push(w); } });
      rules.forEach(function (r) {
        const re = new RegExp(r.find);
        if (!re.test(s.text)) return;
        const broken = s.text.replace(re, r.replace);
        if (broken !== s.text && !seen[broken]) { seen[broken] = 1; variants.push(broken); }
      });
      if (variants.length === 0) { none++; fail("NO CORRUPTION: [" + p.id + "]", s.text); }
      else if (variants.length === 1) one++;

      variants.forEach(function (v) {
        const key = v.toLowerCase().replace(/\s+/g, " ").trim();
        if (correct[key]) {
          fail("WRONG VERSION IS A CORRECT SENTENCE: [" + p.id + "]", '"' + v + '" is banked under [' + correct[key] + "]");
        }
        if (v === s.text) fail("WRONG VERSION EQUALS THE ORIGINAL: [" + p.id + "]", s.text);
      });
      if (!s.difficulty || s.difficulty < 1 || s.difficulty > 3) fail("BAD DIFFICULTY:", s.text);
      if (!/[.?!]$/.test(s.text)) fail("NO END PUNCT:", s.text);
      // cloze must be able to find a span
      const span = (s.target && s.text.indexOf(s.target) !== -1) ? s.target
        : (p.clozeTarget && (s.text.match(new RegExp(p.clozeTarget)) || [null])[0]);
      if (!span) fail("NO CLOZE SPAN: [" + p.id + "]", s.text);
    });
    const usableMC = p.sentences.length - none - one;
    if (usableMC < 4) fail("TOO FEW MULTI-CHOICE SENTENCES: [" + p.id + "] only " + usableMC);
  });
});
console.log(bad ? "\n" + bad + " PROBLEMS" : "\nALL DATA CHECKS PASS");
