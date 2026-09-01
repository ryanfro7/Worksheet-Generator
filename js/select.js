/* The query layer.
 *
 * This is the difference between a supplement and a reskin. The course
 * books can only ever practise unit N with unit N's material. Here, a
 * worksheet is a QUERY over everything taught so far:
 *
 *   "practise the grammar from unit 3, using vocabulary from units 1-3,
 *    difficulty 2 and below"
 *
 * One control - how far back to recycle - drives both vocabulary reuse and
 * cumulative grammar review, because widening the unit window pulls earlier
 * grammar points into the pool alongside earlier words.
 */

function buildPool(curriculum, opts) {
  const focus = opts.focusUnit;

  // recycle: 0 = this unit only, n = the last n units as well, "all" = everything so far
  const from = opts.recycle === "all" ? 1 : Math.max(1, focus - (opts.recycle || 0));
  const maxDiff = opts.maxDifficulty || 3;

  const inRange = function (item) { return item.unit >= from && item.unit <= focus; };

  const grammarPoints = curriculum.grammarPoints.filter(inRange);

  // Flatten every in-range sentence into one list, each still carrying the
  // grammar point it belongs to - so a mixed review sheet can print items
  // from three different targets and still generate a correct key.
  const sentences = [];
  grammarPoints.forEach(function (point) {
    point.sentences.forEach(function (s) {
      if (s.difficulty <= maxDiff) {
        sentences.push({
          text: s.text,
          difficulty: s.difficulty,
          point: point,
          // Sentence-level overrides, supplied when the material was authored
          // rather than derived from a hand-written rule. See authoring.js:
          // they let a brand-new grammar target work with every template
          // without anybody writing a regex.
          wrong: s.wrong || null,   // ready-made incorrect versions
          target: s.target || null  // the exact span cloze should blank
        });
      }
    });
  });

  /* Phonics doesn't spiral the way vocabulary does - a sound sort is about one
     contrast at a time - so it stays pinned to the focus unit. But a unit is
     allowed to have no phonics at all (a generated one often does), and the
     phonics templates must not be handed undefined: fall back to the most
     recent earlier pattern inside the recycling window, and otherwise report
     honestly that there is none. */
  const phonicsInRange = curriculum.phonicsPatterns.filter(inRange);
  const phonicsFocus = curriculum.phonicsPatterns.filter(function (p) {
    return p.unit === focus;
  })[0];
  const phonics = phonicsFocus || phonicsInRange[phonicsInRange.length - 1] || null;

  return {
    level: curriculum.level,
    levelName: curriculum.levelName,
    unit: curriculum.units.filter(function (u) { return u.number === focus; })[0],
    fromUnit: from,
    focusUnit: focus,
    isCumulative: from < focus,
    vocab: curriculum.vocab.filter(inRange),
    grammarPoints: grammarPoints,
    sentences: sentences,
    phonics: phonics,
    // True when the sound sort on this sheet is borrowed from an earlier unit,
    // so the sheet can say so rather than quietly mislabelling itself.
    phonicsIsBorrowed: !phonicsFocus && !!phonics,
    maxDifficulty: maxDiff
  };
}

/* Round-robin across grammar targets instead of sampling the flat list.
   A plain random sample of a mixed pool over-weights whichever target has
   the most sentences banked - a review sheet that is 4/8 "will" questions
   isn't a review. This takes one from each target, then a second from each,
   until the sheet is full, then shuffles so the order still varies. */
function stratifiedSample(items, count, rng) {
  const groups = {};
  items.forEach(function (i) {
    const k = i.point.id;
    (groups[k] = groups[k] || []).push(i);
  });

  const keys = rng.shuffle(Object.keys(groups));
  keys.forEach(function (k) { groups[k] = rng.shuffle(groups[k]); });

  const out = [];
  for (let round = 0; out.length < count; round++) {
    let added = false;
    for (let i = 0; i < keys.length && out.length < count; i++) {
      const group = groups[keys[i]];
      if (group.length > round) { out.push(group[round]); added = true; }
    }
    if (!added) break; // every group exhausted
  }
  return rng.shuffle(out);
}

/* Apply one error rule to a correct sentence, producing a wrong one.
   Only the first match is replaced, so each sentence carries exactly one
   error for a child to find. Returns null when no rule applies. */
function corrupt(text, rules, rng) {
  const variants = corruptions(text, rules);
  return variants.length ? rng.pick(variants) : null;
}

/* Every distinct wrong version this sentence can produce.
 *
 * Two sources, in priority order:
 *   1. `supplied` - wrong versions banked alongside the sentence itself.
 *      This is how a newly authored grammar target works out of the box.
 *   2. the grammar point's regex error rules, for hand-built targets.
 *
 * Multiple-choice needs two distinct distractors, so both sources pool. */
function corruptions(text, rules, supplied) {
  const seen = {};
  const out = [];

  (supplied || []).forEach(function (w) {
    if (!w || w === text || seen[w]) return;
    seen[w] = true;
    out.push({ text: w, label: "common learner error" });
  });

  (rules || []).forEach(function (rule) {
    let re;
    // A rule imported from outside can carry a broken pattern. One bad regex
    // must not take the whole sheet down with it.
    try { re = new RegExp(rule.find); } catch (e) { return; }
    if (!re.test(text)) return;
    const broken = text.replace(re, rule.replace);
    if (broken === text || seen[broken]) return;
    seen[broken] = true;
    out.push({ text: broken, label: rule.label });
  });
  return out;
}
