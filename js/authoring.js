/* Bank authoring: turn a teacher's word list or target into new practice
 * material, WITHOUT letting a model write straight onto a worksheet.
 *
 * The flow is deliberately three steps:
 *
 *   1. buildPrompt()      - compose a prompt that already knows the target,
 *                           the vocabulary in play, and the house style.
 *   2. validateBank()     - machine-check everything that comes back.
 *   3. mergeIntoBank()    - only then does it become worksheet material.
 *
 * Step 2 is the point of this file. A model will happily return a sentence
 * that no error rule can break (so error-correction silently skips it), or a
 * "past simple" sentence in the present tense, or a duplicate of one already
 * banked. Those are invisible on screen and obvious on thirty printed sheets.
 *
 * BUT: a validator that rejects is only half a tool. The first version threw
 * out any sentence missing its `wrong` versions, which meant a perfectly good
 * batch could arrive and produce nothing, with a wall of red text and no way
 * forward. So validation here is CAPABILITY-BASED. A sentence is rejected only
 * when it cannot be used at all; anything short of that is accepted and
 * annotated with which worksheet types it can and cannot feed. Fewer walls,
 * same guarantee that nothing broken reaches a page.
 *
 * No API key ever touches this file - the browser builds a prompt for a human
 * to run, and tools/bank-builder.mjs calls the API server-side using these
 * same validators.
 */

const BANK_SCHEMA = {
  sentences: [
    {
      text: "string - one complete sentence, ending in . ? or !",
      grammar: "string - id of the grammar point it practises",
      difficulty: "integer 1 (easiest) to 3 (hardest)"
    }
  ]
};

/* Corruptions that are wrong in essentially any English sentence. A grammar
   point authored from scratch has no error rules of its own, so without these
   an imported unit could never produce a "find the mistake" sheet. They are
   applied only as a fallback, and only to points that supplied none. */
const GENERIC_ERROR_RULES = [
  { find: "\\ban ([aeiou]\\w*)",              replace: "a $1",   label: "a / an" },
  { find: "\\ba ([bcdfgjklmnpqrstvwxz]\\w*)", replace: "an $1",  label: "a / an" },
  { find: "\\bare\\b",                        replace: "is",     label: "is / are" },
  { find: "\\bis\\b",                         replace: "are",    label: "is / are" },
  { find: "\\bwere\\b",                       replace: "was",    label: "was / were" },
  { find: "\\bwas\\b",                        replace: "were",   label: "was / were" },
  { find: "\\bhave\\b",                       replace: "has",    label: "have / has" },
  { find: "\\bhas\\b",                        replace: "have",   label: "have / has" },
  { find: "\\bthan\\b",                       replace: "then",   label: "than / then" },
  { find: "\\btheir\\b",                      replace: "there",  label: "their / there" },
  { find: "\\bthere\\b",                      replace: "their",  label: "their / there" }
];

/* ------------------------------------------------------------------ */
/* 0. Reading whatever the user actually pasted                        */
/* ------------------------------------------------------------------ */
/* The single biggest source of "it says my JSON is broken" is that what
 * arrives is not JSON: it is JSON wrapped in a markdown code fence, or with
 * "Here is your unit!" in front of it, or with a trailing comma, or with
 * smart quotes because it went through a document on the way. Every one of
 * those is machine-fixable, and refusing them just teaches the teacher that
 * the feature is broken.
 *
 * Repairs are reported, not silent - you are told what had to be changed. */
function parseLoose(raw) {
  if (typeof raw !== "string") return { ok: false, error: "There is nothing to read." };

  let s = raw.replace(/^\uFEFF/, "").trim();          // byte-order mark from a file
  if (!s) return { ok: false, error: "Nothing pasted yet. Paste the JSON, or drop the .json file onto the page." };

  const repairs = [];

  // 1. Markdown code fences, with or without a language tag.
  const fenced = s.match(/```[a-zA-Z0-9]*\s*([\s\S]*?)```/);
  if (fenced) { s = fenced[1].trim(); repairs.push("removed the ``` code fence"); }

  // 2. Prose either side of the JSON: keep from the first bracket to the last.
  const firstBrace = s.search(/[[{]/);
  if (firstBrace > 0) { s = s.slice(firstBrace); repairs.push("ignored the text before the JSON"); }
  const lastBrace = Math.max(s.lastIndexOf("}"), s.lastIndexOf("]"));
  if (lastBrace !== -1 && lastBrace < s.length - 1) {
    s = s.slice(0, lastBrace + 1);
    repairs.push("ignored the text after the JSON");
  }

  const attempt = function (text) {
    try { return { ok: true, value: JSON.parse(text) }; }
    catch (e) { return { ok: false, error: e.message }; }
  };

  // Parse before repairing. Every repair below is a guess, and a guess applied
  // to something that was already valid JSON does damage - an earlier version
  // of this wrapped every well-formed unit pack in [ ] because it contained
  // "},{" somewhere inside it, and the whole file was then misread.
  let out = attempt(s);
  if (out.ok) return { ok: true, value: out.value, repairs: repairs };

  // 3. Progressive repairs, cheapest and safest first.
  let fixed = s;

  const curly = fixed.replace(/[\u201C\u201D\u201E]/g, '"').replace(/[\u2018\u2019\u201A]/g, "'");
  if (curly !== fixed) { fixed = curly; repairs.push("straightened curly quotes"); }

  const uncommented = fixed
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:"'\\])\/\/[^\n\r]*/g, "$1");
  if (uncommented !== fixed) { fixed = uncommented; repairs.push("removed // comments"); }

  const untrailed = fixed.replace(/,(\s*[}\]])/g, "$1");
  if (untrailed !== fixed) { fixed = untrailed; repairs.push("removed a trailing comma"); }

  out = attempt(fixed);
  if (out.ok) return { ok: true, value: out.value, repairs: repairs };

  // 4. A bare run of objects copied out of data.js - "{...}, {...},". Only
  //    reachable once the text has failed to parse on its own.
  if (/^\{[\s\S]*\}\s*,?\s*$/.test(fixed) && /\}\s*,\s*\{/.test(fixed)) {
    const wrapped = "[" + fixed.replace(/,\s*$/, "") + "]";
    const t = attempt(wrapped);
    if (t.ok) {
      repairs.push("wrapped a list of objects in [ ]");
      return { ok: true, value: t.value, repairs: repairs };
    }
  }

  // 5. Unquoted keys - the shape you get when someone copies a JS object
  //    literal straight out of data.js.
  const quotedKeys = fixed.replace(/([{,]\s*)([A-Za-z_$][A-Za-z0-9_$]*)\s*:/g, '$1"$2":');
  if (quotedKeys !== fixed) {
    const t = attempt(quotedKeys);
    if (t.ok) {
      repairs.push("added quotes around the property names");
      return { ok: true, value: t.value, repairs: repairs };
    }
  }

  // 6. Single-quoted strings, but only when there are no double quotes to
  //    confuse - otherwise an apostrophe in "don't" corrupts the whole file.
  if (fixed.indexOf('"') === -1 && fixed.indexOf("'") !== -1) {
    const dq = quotedKeys.replace(/'/g, '"');
    const t = attempt(dq);
    if (t.ok) {
      repairs.push("swapped single quotes for double quotes");
      return { ok: true, value: t.value, repairs: repairs };
    }
  }

  // Point at the offending character, because "unexpected token" alone is
  // useless to a teacher.
  const pos = /position (\d+)/.exec(out.error);
  let where = "";
  if (pos) {
    const i = Number(pos[1]);
    const before = fixed.slice(Math.max(0, i - 40), i);
    const after = fixed.slice(i, i + 40);
    const line = fixed.slice(0, i).split("\n").length;
    where = " Around line " + line + ': ..."' + before + " \u2190 here \u2192 " + after + '"...';
  }
  return { ok: false, error: "This is not valid JSON. " + out.error + where, repairs: repairs };
}

/* Key aliases. Models are asked for "text" and return "sentence"; asked for
   "definition" and return "meaning". Renaming what we recognise is a one-line
   fix for a whole class of "my JSON was rejected" reports. */
function pick(obj, names, fallback) {
  for (let i = 0; i < names.length; i++) {
    const v = obj ? obj[names[i]] : undefined;
    if (v !== undefined && v !== null && v !== "") return v;
  }
  return fallback;
}

/* What kind of pack is this? Everything downstream branches on the answer, so
   guessing well here is what lets one drop-zone accept four different files. */
function detectPayload(payload) {
  if (!payload || typeof payload !== "object") return "unknown";
  if (Array.isArray(payload)) {
    const first = payload[0];
    if (!first || typeof first !== "object") return "unknown";
    if (pick(first, ["word", "term"])) return "vocab";
    if (pick(first, ["text", "sentence"])) return "sentences";
    // A course is always an object with a "levels" array, never a bare array,
    // so anything else at the top level of an array is not something we know.
    return "unknown";
  }
  if (Array.isArray(payload.levels)) return "course";
  if (payload.unit || (payload.vocab && payload.grammar)) return "unit";
  if (Array.isArray(payload.sentences)) return "sentences";
  if (Array.isArray(payload.vocab)) return "vocab";
  return "unknown";
}

/* ------------------------------------------------------------------ */
/* 1. Prompt                                                           */
/* ------------------------------------------------------------------ */

function buildPrompt(curriculum, spec) {
  const point = curriculum.grammarPoints.filter(function (p) {
    return p.id === spec.grammarId;
  })[0];
  if (!point) return "";

  const vocab = curriculum.vocab
    .filter(function (v) { return v.unit <= spec.upToUnit; })
    .map(function (v) { return v.word; });

  const extra = (spec.extraWords || "")
    .split(/[,\n]/).map(function (w) { return w.trim(); }).filter(Boolean);

  const usable = vocab.concat(extra);

  return [
    "You are helping a primary English teacher build a bank of practice sentences.",
    "",
    "CLASS: Level " + curriculum.level + " (" + curriculum.levelName + "), ages " + curriculum.ages,
    "TARGET GRAMMAR: " + point.name,
    "STRUCTURE: " + point.structure,
    "",
    "Write " + (spec.howMany || 12) + " NEW sentences that practise this structure.",
    "",
    "RULES",
    "- Every sentence must clearly use the target structure. That is the point of the sentence.",
    "- Use only these words, plus everyday words a child of this age knows:",
    "  " + usable.join(", "),
    "- 5 to 12 words per sentence. One clause is usually enough.",
    "- Concrete and picturable. No idioms, no wordplay, nothing needing cultural knowledge.",
    "- Spread the difficulty: roughly a third at 1, a third at 2, a third at 3.",
    "  1 = short and literal. 3 = longer, or a less obvious use of the structure.",
    "- Nothing frightening, sad, or about death, injury, or family loss.",
    "- Do NOT repeat or lightly reword any of these existing sentences:",
    point.sentences.map(function (s) { return "  - " + s.text; }).join("\n"),
    "",
    "FOR EACH SENTENCE ALSO GIVE",
    '- "target": the exact run of words that carries the structure, copied',
    "  character-for-character from your own sentence. It gets blanked out for",
    "  gap-fill practice, so it must appear in the sentence exactly.",
    '- "wrong": two versions of the sentence containing a realistic mistake a',
    "  learner of this age actually makes. Each must be genuinely incorrect",
    "  English, and must differ from the correct sentence and from each other.",
    "",
    "Return JSON matching exactly this shape, and nothing else. No explanation,",
    "no code fence, just the JSON:",
    JSON.stringify({
      sentences: [{
        text: "The blue whale is bigger than the shark.",
        grammar: point.id,
        difficulty: 2,
        target: "bigger than",
        wrong: ["The blue whale is more bigger than the shark.",
                "The blue whale is bigger then the shark."]
      }]
    }, null, 2)
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/* 2. Validation - the review queue, as code                          */
/* ------------------------------------------------------------------ */

/* Which worksheet types can this sentence actually feed? Returned rather than
   enforced, so the report can say "8 added, 3 of them cannot be used for
   multiple choice" instead of silently dropping three good sentences. */
function sentenceCapabilities(text, point, wrong, target) {
  const variants = corruptions(text, point && point.errorRules, wrong);
  const hasTarget =
    (target && text.indexOf(target) !== -1) ||
    (point && point.clozeTarget && (function () {
      try { return new RegExp(point.clozeTarget).test(text); } catch (e) { return false; }
    })());
  return {
    errorCorrection: variants.length >= 1,
    multipleChoice: variants.length >= 2,
    cloze: !!hasTarget,
    // These three need nothing but a well-formed sentence.
    unscramble: true,
    punctuation: true,
    dictation: true
  };
}

function capabilityNotes(caps) {
  const missing = [];
  if (!caps.errorCorrection) missing.push("find-the-mistake");
  if (!caps.multipleChoice) missing.push("choose-the-correct-sentence");
  if (!caps.cloze) missing.push("grammar cloze");
  return missing;
}

function validateBank(curriculum, payload) {
  const accepted = [];
  const rejected = [];
  const warnings = [];

  const pointsById = {};
  curriculum.grammarPoints.forEach(function (p) { pointsById[p.id] = p; });

  // Everything already banked, so we can reject near-duplicates.
  const existing = {};
  curriculum.grammarPoints.forEach(function (p) {
    p.sentences.forEach(function (s) { existing[normalise(s.text)] = true; });
  });

  let items = [];
  if (payload && Array.isArray(payload.sentences)) items = payload.sentences;
  else if (Array.isArray(payload)) items = payload;
  else {
    return {
      accepted: [], rejected: [], warnings: [],
      fatal: 'This file does not contain a "sentences" list. ' +
             "Expected either { \"sentences\": [ ... ] } or a plain [ ... ] array."
    };
  }

  if (!items.length) {
    return { accepted: [], rejected: [], warnings: [], fatal: "The sentences list is empty." };
  }

  // A batch that names one grammar id throughout can be matched to a point
  // even when the id is slightly wrong ("past simple" for "past-simple").
  const resolvePoint = function (raw) {
    if (!raw) return null;
    if (pointsById[raw]) return pointsById[raw];
    const slugged = slug(raw);
    if (pointsById[slugged]) return pointsById[slugged];
    const byName = curriculum.grammarPoints.filter(function (p) {
      return slug(p.name) === slugged || p.name.toLowerCase() === String(raw).toLowerCase();
    })[0];
    return byName || null;
  };

  items.forEach(function (item, i) {
    const why = [];
    const rawText = pick(item, ["text", "sentence", "value"], "");
    const text = typeof rawText === "string" ? rawText.trim() : "";
    const rawGrammar = pick(item, ["grammar", "grammarId", "target_grammar", "point"], "");
    const point = resolvePoint(rawGrammar);

    if (!text) why.push("no sentence text");
    if (!point) {
      why.push('cannot tell which grammar target this practises (got "' + rawGrammar + '"). ' +
               "Known ids: " + curriculum.grammarPoints.map(function (p) { return p.id; }).join(", "));
    }

    // A missing difficulty is a default, not a failure.
    let diff = Number(pick(item, ["difficulty", "level", "hardness"], NaN));
    if (!(diff >= 1 && diff <= 3)) {
      if (pick(item, ["difficulty", "level", "hardness"], null) !== null) {
        warnings.push('"' + text.slice(0, 30) + '..." had an out-of-range difficulty; set to 2.');
      }
      diff = 2;
    }

    if (text) {
      // Punctuation and capitalisation are repaired, not rejected.
      let repaired = text;
      if (!/[.?!]$/.test(repaired)) repaired += ".";
      if (/^[a-z]/.test(repaired)) repaired = repaired.charAt(0).toUpperCase() + repaired.slice(1);

      const words = repaired.replace(/[.?!]$/, "").split(/\s+/);
      if (words.length < 4) why.push("too short to be a sentence (" + words.length + " words)");
      if (words.length > 16) why.push("too long for a worksheet line (" + words.length + " words)");
      if (existing[normalise(repaired)]) why.push("already in the bank");

      item = Object.assign({}, item, { _repaired: repaired });
    }

    const wrong = (function () {
      const w = pick(item, ["wrong", "wrongVersions", "distractors", "incorrect"], null);
      if (!Array.isArray(w)) return null;
      return w.filter(function (x) { return typeof x === "string" && x.trim(); })
              .map(function (x) { return x.trim(); });
    })();
    const target = (function () {
      const t = pick(item, ["target", "span", "answer"], null);
      return typeof t === "string" && t.trim() ? t.trim() : null;
    })();

    if (why.length) {
      rejected.push({ index: i, text: text || "(empty)", reasons: why });
      return;
    }

    const finalText = item._repaired;
    const caps = sentenceCapabilities(finalText, point, wrong, target);

    // The only capability floor: a sentence that can do nothing but be
    // unscrambled is still useful, so nothing is rejected here. It is only
    // reported.
    const missing = capabilityNotes(caps);
    if (missing.length) {
      warnings.push('"' + finalText.slice(0, 34) + (finalText.length > 34 ? "..." : "") +
        '" cannot be used for: ' + missing.join(", ") +
        (caps.errorCorrection ? "" : " (add two \"wrong\" versions to unlock those)"));
    }

    // A wrong version that is itself a correct banked sentence would print a
    // "find the mistake" item whose mistake is the right answer.
    const clash = (wrong || []).filter(function (w) { return existing[normalise(w)]; });
    if (clash.length) {
      rejected.push({ index: i, text: finalText, reasons: ['its wrong version "' + clash[0] + '" is a correct sentence already in the bank'] });
      return;
    }

    existing[normalise(finalText)] = true;
    accepted.push({
      text: finalText,
      grammar: point.id,
      difficulty: diff,
      target: target,
      wrong: wrong && wrong.length ? wrong : null,
      caps: caps
    });
  });

  return { accepted: accepted, rejected: rejected, warnings: warnings, fatal: null };
}

function normalise(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

/* ------------------------------------------------------------------ */
/* 3. Merge                                                            */
/* ------------------------------------------------------------------ */

function mergeIntoBank(curriculum, accepted) {
  let added = 0;
  accepted.forEach(function (item) {
    const point = curriculum.grammarPoints.filter(function (p) {
      return p.id === item.grammar;
    })[0];
    if (!point) return;
    point.sentences.push({
      text: item.text,
      difficulty: item.difficulty,
      target: item.target || undefined,
      wrong: item.wrong || undefined,
      source: "generated"
    });
    added++;
  });
  return added;
}

/* ================================================================== */
/* WHOLE-UNIT MODE                                                     */
/* ================================================================== */
/* Same three steps, but for a unit that does not exist yet: give it a
 * title, a word list and a grammar target, and get back everything the
 * templates need. This is the "plug words in, get worksheets" path - and
 * it is still gated by a validator, because a unit pack has more ways to
 * be quietly wrong than a batch of sentences does.
 */

function buildUnitPrompt(spec) {
  const words = (spec.words || "")
    .split(/[,\n]/).map(function (w) { return w.trim(); }).filter(Boolean);

  const labels = (spec.phonicsLabels || "")
    .split(/[,\n]/).map(function (w) { return w.trim(); }).filter(Boolean);

  const shape = {
    unit: { number: spec.number || 4, title: spec.title || "...", bigQuestion: "...", icon: "\u{1F30B}" },
    vocab: [{
      word: "harbour", pos: "n", cat: "a place",
      definition: "a safe place where boats stop",
      example: "Ten ships waited in the busy harbour."
    }],
    grammar: {
      name: spec.grammarName || "...",
      structure: spec.grammarStructure || "...",
      sentences: [{
        text: "The ship will reach the harbour tonight.",
        difficulty: 2,
        target: "will reach",
        wrong: ["The ship will reaches the harbour tonight.",
                "The ship will to reach the harbour tonight."]
      }]
    },
    phonics: labels.length
      ? { focus: spec.phonicsFocus || "...", columns: labels.map(function (l) { return { label: l, words: ["..."] }; }) }
      : null
  };

  return [
    "You are helping a primary English teacher build a unit of supplementary",
    "practice material. It will be turned into printable worksheets by a",
    "program, so the JSON must be exactly right.",
    "",
    "CLASS: Level " + (spec.level || 3) + (spec.levelName ? " (" + spec.levelName + ")" : "") +
      (spec.ages ? ", ages " + spec.ages : ""),
    "UNIT " + (spec.number || 4) + ": " + (spec.title || "(untitled)"),
    spec.bigQuestion ? "BIG QUESTION: " + spec.bigQuestion : "",
    "GRAMMAR TARGET: " + (spec.grammarName || "(choose one suitable for the topic and age)"),
    spec.grammarStructure ? "STRUCTURE: " + spec.grammarStructure : "",
    "",
    words.length
      ? "USE THESE VOCABULARY WORDS (" + words.length + "):\n  " + words.join(", ")
      : "CHOOSE 10 vocabulary words suitable for this topic and age.",
    "",
    "VOCABULARY RULES",
    '- "example" MUST contain the word itself, spelled exactly, once.',
    "  The program cuts the word out of the sentence to make a gap-fill.",
    '- "definition" is for a child: plain words, no jargon, no using the word itself.',
    '- "pos" is one of: n, v, adj, adv',
    '- "cat" is a short meaning-group label starting with "a" or "an"',
    '  (e.g. "a place", "a ship thing", "an animal action").',
    "  Group the words so that AT LEAST ONE category has 3 or more words,",
    "  and there are at least 2 different categories.",
    "  Categories must not overlap in meaning - if a word could honestly sit",
    "  in two of your categories, your categories are wrong. A harbour is a",
    '  place, so it cannot be the odd one out against "a place".',
    "",
    "GRAMMAR RULES",
    "- Write 10 sentences that clearly use the target structure.",
    "- 5 to 12 words each. Concrete and picturable. Nothing frightening or sad.",
    "- Spread difficulty 1 to 3 roughly evenly.",
    '- "target" is the exact run of words carrying the structure, copied',
    "  character-for-character from your sentence.",
    '- "wrong" is two versions containing a realistic learner mistake. Each must',
    "  be genuinely incorrect English and differ from the correct sentence.",
    "",
    labels.length
      ? "PHONICS RULES\n" +
        "- Focus: " + (spec.phonicsFocus || "(describe it)") + "\n" +
        "- Columns: " + labels.join(", ") + "\n" +
        "- EVERY word in a column must contain that column's letters, spelled\n" +
        "  exactly. 6 words per column. Words a child of this age can read."
      : 'No phonics section is needed. Set "phonics" to null.',
    "",
    "Return JSON matching exactly this shape, and nothing else. No explanation,",
    "no code fence, just the JSON:",
    JSON.stringify(shape, null, 2)
  ].filter(Boolean).join("\n");
}

/* Validating a unit pack. Partial acceptance is deliberate: a good unit with
   two bad words is worth keeping, and the rejects are shown with reasons.

   `opts.onCollision` decides what happens when the unit number is already
   taken - "renumber" (default) drops it on the end, "replace" overwrites. */
function validateUnit(curriculum, payload, opts) {
  opts = opts || {};
  const problems = [];   // blocking
  const warnings = [];   // worth saying, not worth stopping for
  const fatal = function (m) { problems.push(m); };

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { fatal: 'Expected a JSON object with "unit", "vocab" and "grammar".' };
  }

  const u = payload.unit || {};
  let number = Number(pick(u, ["number", "unitNumber", "no"], NaN));
  if (!(number >= 1 && number <= 99)) {
    // Falling back to "the next free number" beats refusing the whole pack
    // over a field the teacher does not care about.
    number = Math.max.apply(null, curriculum.units.map(function (x) { return x.number; }).concat([0])) + 1;
    warnings.push("No usable unit number was given, so this became unit " + number + ".");
  }

  let replacing = null;
  const clash = curriculum.units.filter(function (x) { return x.number === number; })[0];
  if (clash) {
    if (opts.onCollision === "replace") {
      replacing = clash;
      warnings.push("Unit " + number + " (" + clash.title + ") will be replaced.");
    } else {
      const next = Math.max.apply(null, curriculum.units.map(function (x) { return x.number; })) + 1;
      warnings.push("Unit " + number + " already exists (" + clash.title + "), so this became unit " + next + ".");
      number = next;
    }
  }

  const title = pick(u, ["title", "name"], "");
  if (!title) warnings.push('The unit had no title, so it is called "Unit ' + number + '".');

  /* ---- vocabulary ---- */
  const vocabOk = [];
  const vocabBad = [];
  const known = {};
  curriculum.vocab.forEach(function (v) {
    if (!replacing || v.unit !== replacing.number) known[v.word.toLowerCase()] = true;
  });

  const rawVocab = Array.isArray(payload.vocab) ? payload.vocab
    : Array.isArray(payload.words) ? payload.words : [];

  rawVocab.forEach(function (v, i) {
    const why = [];
    const notes = [];
    const rawWord = pick(v, ["word", "term", "headword"], "");
    const word = typeof rawWord === "string" ? rawWord.trim() : "";
    let definition = pick(v, ["definition", "meaning", "def", "gloss"], "");
    let example = pick(v, ["example", "sentence", "exampleSentence"], "");
    let pos = pick(v, ["pos", "partOfSpeech", "type"], "");
    let cat = pick(v, ["cat", "category", "group"], "");

    if (!word) why.push("no word");
    if (/\s/.test(word)) notes.push("this is a phrase, not a single word");

    // pos and cat are labels on a page, not load-bearing - default them.
    pos = String(pos).toLowerCase().replace(/[^a-z]/g, "");
    const posMap = { n: "n", noun: "n", v: "v", verb: "v", adj: "adj", adjective: "adj", adv: "adv", adverb: "adv" };
    if (!posMap[pos]) {
      if (pos) notes.push('unknown part of speech "' + pos + '", treated as a noun');
      pos = "n";
    } else pos = posMap[pos];

    if (!cat) { cat = "a word"; notes.push("no meaning group given, so it cannot be used for odd-one-out"); }

    if (!definition) {
      why.push("no definition - it would print a blank clue");
    } else if (word && new RegExp("\\b" + word.replace(/[^\w]/g, "") + "\\b", "i").test(definition)) {
      notes.push("the definition uses the word it is defining");
    }

    // Gap-fill and read-and-draw cut the word out of its own example. If the
    // word isn't in there, drop the example rather than the word: everything
    // else (scramble, missing letters, A-Z, word search) still works.
    if (word && example) {
      if (!new RegExp("\\b" + word.replace(/[^\w]/g, "") + "\\b", "i").test(example)) {
        notes.push('the example does not contain "' + word + '", so gap-fill will skip this word');
        example = "";
      }
    } else if (word) {
      notes.push("no example sentence, so gap-fill and read-and-draw will skip this word");
      example = "";
    }

    if (word && known[word.toLowerCase()]) why.push('"' + word + '" is already in this level');

    if (why.length) vocabBad.push({ text: word || "(item " + i + ")", reasons: why });
    else {
      known[word.toLowerCase()] = true;
      vocabOk.push({
        word: word, pos: pos, cat: String(cat).trim(),
        definition: definition, example: example, unit: number
      });
      notes.forEach(function (n) { warnings.push('"' + word + '": ' + n); });
    }
  });

  if (!vocabOk.length) fatal("no usable vocabulary at all");
  else if (vocabOk.length < 4) warnings.push("only " + vocabOk.length + " usable words - the vocabulary sheets will be thin");

  // Odd-one-out needs a category with 3+ members and a second category to
  // draw the odd word from.
  const catSize = {};
  vocabOk.forEach(function (v) { catSize[v.cat] = (catSize[v.cat] || 0) + 1; });
  const cats = Object.keys(catSize);
  const biggest = Math.max.apply(null, cats.map(function (c) { return catSize[c]; }).concat([0]));
  if (cats.length < 2 || biggest < 3) {
    warnings.push(
      "the meaning groups will not support odd-one-out (it needs one group of 3+ and a second group; got " +
      JSON.stringify(catSize) + ") - every other vocabulary sheet still works"
    );
  }

  /* ---- grammar ---- */
  const g = payload.grammar || payload.grammarPoint || {};
  const sentOk = [];
  const sentBad = [];
  const gName = pick(g, ["name", "title", "target"], "");
  const gStructure = pick(g, ["structure", "form", "pattern"], "");
  const rawSentences = Array.isArray(g.sentences) ? g.sentences
    : Array.isArray(payload.sentences) ? payload.sentences : [];

  const pointId = slug(gName || "target-unit-" + number);

  if (!gName && rawSentences.length) warnings.push('The grammar target had no name, so it is called "Unit ' + number + ' target".');
  if (!gStructure && rawSentences.length) warnings.push("The grammar target had no structure line, so sheets will not print one.");

  const batchTexts = {};
  rawSentences.forEach(function (s) {
    const t = pick(s, ["text", "sentence"], "");
    if (typeof t === "string") batchTexts[normalise(t)] = true;
  });

  // The provisional point, so capabilities can be measured against it.
  const provisional = {
    id: pointId, name: gName || "Unit " + number + " target", unit: number,
    structure: gStructure || "", clozeTarget: null, errorRules: []
  };

  let missingWrong = 0;
  rawSentences.forEach(function (s, i) {
    const why = [];
    const rawText = pick(s, ["text", "sentence"], "");
    let text = typeof rawText === "string" ? rawText.trim() : "";
    if (!text) { sentBad.push({ text: "(sentence " + i + ")", reasons: ["no text"] }); return; }

    if (!/[.?!]$/.test(text)) text += ".";
    if (/^[a-z]/.test(text)) text = text.charAt(0).toUpperCase() + text.slice(1);

    let diff = Number(pick(s, ["difficulty", "level"], NaN));
    if (!(diff >= 1 && diff <= 3)) diff = 2;

    const n = text.replace(/[.?!]$/, "").split(/\s+/).length;
    if (n < 4) why.push("too short to be a sentence (" + n + " words)");
    if (n > 16) why.push("too long for a worksheet line (" + n + " words)");

    let target = pick(s, ["target", "span", "answer"], "");
    target = typeof target === "string" ? target.trim() : "";
    if (target && text.indexOf(target) === -1) {
      // Try a case-insensitive rescue before giving up on cloze.
      const at = text.toLowerCase().indexOf(target.toLowerCase());
      if (at !== -1) target = text.substr(at, target.length);
      else {
        warnings.push('"' + text.slice(0, 30) + '...": the target span was not found in the sentence, so cloze will skip it.');
        target = "";
      }
    }

    const wrong = (function () {
      const w = pick(s, ["wrong", "wrongVersions", "distractors", "incorrect"], null);
      if (!Array.isArray(w)) return [];
      const list = w.filter(function (x) { return typeof x === "string" && x.trim() && x.trim() !== text; })
                    .map(function (x) { return x.trim(); });
      return list.filter(function (x, idx) { return list.indexOf(x) === idx; });
    })();

    wrong.forEach(function (w) {
      if (batchTexts[normalise(w)]) {
        why.push('its wrong version "' + w + '" is also offered as a correct sentence');
      }
    });

    if (wrong.length < 2) missingWrong++;

    if (why.length) sentBad.push({ text: text, reasons: why });
    else sentOk.push({ text: text, difficulty: diff, target: target || undefined, wrong: wrong.length ? wrong : undefined });
  });

  if (!sentOk.length && !vocabOk.length) fatal("nothing usable in this file at all");

  /* A brand-new grammar point has no error rules, so without a fallback the
     "find the mistake" and "choose the correct sentence" sheets would be
     permanently unavailable for every imported unit. */
  if (sentOk.length) {
    provisional.errorRules = GENERIC_ERROR_RULES;
    if (missingWrong) {
      warnings.push(missingWrong + " of " + sentOk.length + ' sentences had fewer than two "wrong" versions. ' +
        "General English error rules will be used for those, which covers fewer sheets than purpose-written ones.");
    }
    const noBreak = sentOk.filter(function (s) {
      return corruptions(s.text, provisional.errorRules, s.wrong).length === 0;
    }).length;
    if (noBreak) {
      warnings.push(noBreak + " sentences cannot be broken into a mistake at all, so find-the-mistake will skip them.");
    }
  }

  /* ---- phonics (optional) ---- */
  let phonics = null;
  const phonicsBad = [];
  const rawPhonics = payload.phonics || payload.phonicsPattern;
  if (rawPhonics && Array.isArray(rawPhonics.columns)) {
    const cols = [];
    rawPhonics.columns.forEach(function (c) {
      const label = c && typeof c.label === "string" ? c.label.trim() : "";
      if (!label) { phonicsBad.push({ text: "(column)", reasons: ["no label"] }); return; }
      const good = (Array.isArray(c.words) ? c.words : []).filter(function (w) {
        // A sound-sort column whose word lacks the spelling is unanswerable.
        if (typeof w !== "string" || w.toLowerCase().indexOf(label.toLowerCase()) === -1) {
          phonicsBad.push({ text: String(w), reasons: ['does not contain "' + label + '"'] });
          return false;
        }
        return true;
      });
      if (good.length >= 3) cols.push({ label: label, words: good });
      else phonicsBad.push({ text: label, reasons: ["fewer than 3 usable words, column dropped"] });
    });
    if (cols.length >= 2) {
      phonics = {
        id: slug(rawPhonics.focus || "phonics-" + number) || "phonics-" + number,
        unit: number,
        focus: rawPhonics.focus || "Sound sort",
        columns: cols
      };
    } else {
      warnings.push("phonics needs at least 2 usable columns - it was skipped, so the phonics sheets are unavailable for this unit");
    }
  }

  return {
    fatal: problems.length ? problems.join("; ") : null,
    warnings: warnings,
    replacing: replacing ? replacing.number : null,
    unit: {
      id: "L" + curriculum.level + "u" + number,
      number: number,
      title: title || "Unit " + number,
      bigQuestion: pick(u, ["bigQuestion", "question"], ""),
      icon: pick(u, ["icon", "emoji"], "\u{1F4D8}")
    },
    vocab: vocabOk,
    grammar: sentOk.length ? {
      id: pointId,
      name: provisional.name,
      unit: number,
      structure: provisional.structure,
      errorRules: provisional.errorRules,
      sentences: sentOk
    } : null,
    phonics: phonics,
    rejected: vocabBad.concat(sentBad).concat(phonicsBad)
  };
}

function mergeUnit(curriculum, result) {
  // Replacing a unit means clearing out everything that pointed at it first,
  // or the level ends up holding two units with the same number.
  if (result.replacing !== null && result.replacing !== undefined) {
    const n = result.replacing;
    const drop = function (arr, test) {
      for (let i = arr.length - 1; i >= 0; i--) if (test(arr[i])) arr.splice(i, 1);
    };
    drop(curriculum.units, function (x) { return x.number === n; });
    drop(curriculum.vocab, function (x) { return x.unit === n; });
    drop(curriculum.grammarPoints, function (x) { return x.unit === n; });
    drop(curriculum.phonicsPatterns, function (x) { return x.unit === n; });
  }

  curriculum.units.push(result.unit);
  curriculum.units.sort(function (a, b) { return a.number - b.number; });
  result.vocab.forEach(function (v) { curriculum.vocab.push(v); });
  if (result.grammar) curriculum.grammarPoints.push(result.grammar);
  if (result.phonics) curriculum.phonicsPatterns.push(result.phonics);

  return {
    words: result.vocab.length,
    sentences: result.grammar ? result.grammar.sentences.length : 0,
    phonics: result.phonics ? result.phonics.columns.length : 0
  };
}

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}

/* ------------------------------------------------------------------ */
/* 4. Export / import of the whole course                              */
/* ------------------------------------------------------------------ */
/* The prototype's weakest point was that everything generated died on
 * reload. A course file is the fix: one download holds every level, unit,
 * word and sentence, and dropping it back in restores the lot. It is also
 * the handover format between two teachers. */

function exportCourse(course) {
  return {
    format: "kke-worksheet-course",
    version: 1,
    exported: new Date().toISOString().slice(0, 10),
    school: course.school,
    course: course.course,
    levels: course.levels
  };
}

/* Replaces the in-memory course with an imported one, after checking it has
   the shape we need. Returns a summary rather than throwing. */
function importCourse(course, payload) {
  if (!payload || !Array.isArray(payload.levels) || !payload.levels.length) {
    return { fatal: "This file has no levels in it." };
  }

  const levels = [];
  const warnings = [];

  payload.levels.forEach(function (L, i) {
    if (!L || typeof L !== "object") return;
    // Zero is a real level number - Bridge is level 0 - so the guard has to be
    // ">= 0", not ">= 1". Rejecting it renumbered Bridge to 1 on every save and
    // restore, where it then shadowed the actual Level 1.
    const raw = pick(L, ["level", "number"], null);
    const num = Number(raw);
    const levelNumber = (raw !== null && isFinite(num) && num >= 0) ? num : i;
    const level = {
      level: levelNumber,
      // `label` is what a human sees ("Bridge"), and a school may have renamed
      // it. Rebuilding it from the number would silently undo that edit.
      label: pick(L, ["label"], "Level " + levelNumber),
      code: pick(L, ["code"], String(levelNumber)),
      name: pick(L, ["name", "title"], "Level " + (i + 1)),
      ages: pick(L, ["ages", "ageRange"], ""),
      defaults: (L.defaults && typeof L.defaults === "object") ? L.defaults
        : { count: 8, lineStyle: "solid", lineSize: "md", textSize: "md", maxDifficulty: 3 },
      units: Array.isArray(L.units) ? L.units : [],
      vocab: Array.isArray(L.vocab) ? L.vocab : [],
      grammarPoints: Array.isArray(L.grammarPoints) ? L.grammarPoints : [],
      phonicsPatterns: Array.isArray(L.phonicsPatterns) ? L.phonicsPatterns : []
    };
    if (!level.units.length) {
      warnings.push("Level " + level.level + " has no units and was skipped.");
      return;
    }
    levels.push(level);
  });

  if (!levels.length) return { fatal: "None of the levels in this file had any units." };

  course.school = pick(payload, ["school"], course.school);
  course.course = pick(payload, ["course"], course.course);
  course.levels = levels;

  return {
    fatal: null,
    warnings: warnings,
    levels: levels.length,
    units: levels.reduce(function (a, l) { return a + l.units.length; }, 0),
    words: levels.reduce(function (a, l) { return a + l.vocab.length; }, 0),
    sentences: levels.reduce(function (a, l) {
      return a + l.grammarPoints.reduce(function (b, p) { return b + (p.sentences || []).length; }, 0);
    }, 0)
  };
}

function unitToDataJs(result) {
  return (
    "// --- units ---\n" + JSON.stringify(result.unit) + ",\n\n" +
    "// --- vocab ---\n" +
    result.vocab.map(function (v) { return JSON.stringify(v) + ","; }).join("\n") + "\n\n" +
    (result.grammar ? "// --- grammarPoints ---\n" + JSON.stringify(result.grammar, null, 2) + ",\n\n" : "") +
    (result.phonics ? "// --- phonicsPatterns ---\n" + JSON.stringify(result.phonics, null, 2) + ",\n" : "")
  );
}

/* Produces the lines to paste back into data.js, so an approved batch
   survives even without the course file. */
function toDataJs(accepted) {
  const byPoint = {};
  accepted.forEach(function (i) { (byPoint[i.grammar] = byPoint[i.grammar] || []).push(i); });

  return Object.keys(byPoint).map(function (id) {
    return (
      "// paste inside grammarPoints -> " + id + " -> sentences\n" +
      byPoint[id].map(function (i) {
        const parts = ["text: " + JSON.stringify(i.text), "difficulty: " + i.difficulty];
        if (i.target) parts.push("target: " + JSON.stringify(i.target));
        if (i.wrong) parts.push("wrong: " + JSON.stringify(i.wrong));
        return "{ " + parts.join(", ") + " },";
      }).join("\n")
    );
  }).join("\n\n");
}
