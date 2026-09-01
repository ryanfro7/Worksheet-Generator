/* ===================================================================
 * THE COURSE SHELL
 * ===================================================================
 * SAMPLE CONTENT, NOT REAL COURSE MATERIAL. Nothing here is taken from
 * Oxford Discover or Spectrum Phonics.
 *
 * THE SHAPE IS THE POINT. This is a supplement, not a copy of the
 * course, so the model separates two very different things:
 *
 *   TARGETS  - what the course teaches, and when. Vocabulary, grammar
 *              points, phonics patterns, each tagged with the unit that
 *              first introduces it. This is thin, factual, and the only
 *              thing we take from a published scope & sequence: an index
 *              of skills, not anybody's content.
 *
 *   BANK     - our practice material. Sentences tagged by which grammar
 *              point they exercise and how hard they are. This is the
 *              asset that grows: every approved sentence makes every
 *              future worksheet on that target less repetitive.
 *
 * Because targets and bank are separate, a worksheet is a QUERY, not a
 * page: "ten items practising comparatives, using vocabulary from units
 * 1-3, difficulty 2 or below". That is what the course books cannot do
 * and what makes this a supplement rather than a reskin.
 *
 * LEVELS. Everything above repeats per level, because a level IS a
 * different course: its own units, words, grammar and phonics, and its
 * own house defaults - a five-year-old gets six items on wide
 * handwriting rules, an eleven-year-old gets twelve on a single solid
 * line. Levels never mix: recycling spirals backwards through the units
 * of one level, which is what a scope & sequence actually promises.
 *
 * Seven levels of eighteen units each live in js/levels/. Each one calls
 * defineLevel() below. They are separate files because 126 units in one
 * file is not something anybody can edit safely.
 * =================================================================== */

const COURSE = {
  /* Branding printed on every sheet. Change these two lines and the whole
     set rebrands - header, footer and filenames. */
  school: "KKE",
  course: "English",
  levels: []
};

/* Levels register themselves, in load order. `level` stays numeric because
   every id, URL and control keys off it - Bridge is level 0 - while `label`
   is what a human is shown, so nothing ever prints "Level 0". */
function defineLevel(spec) {
  COURSE.levels.push(spec);
  return spec;
}

/* ==================================================================
 * ERROR RULES
 * ==================================================================
 * One bank of correct sentences produces error-hunting and forced-choice
 * practice, because each grammar point knows how to break its own
 * sentences. With 126 grammar targets, hand-writing a regex set for each
 * one would guarantee that some of them are subtly wrong - so targets
 * compose these tested bundles instead.
 *
 * The contract for every rule: applied to a CORRECT sentence it must
 * produce a GENUINELY INCORRECT one. A rule that sometimes produces
 * another valid sentence is worse than no rule at all, because it prints
 * a "find the mistake" question whose mistake is the right answer.
 *
 * "Choose the correct sentence" needs two distinct wrong versions, so
 * most targets compose two or three bundles.
 * ================================================================== */

const RULE = {
  // ---- be ----
  amIs: [
    { find: "\\bam\\b", replace: "is",  label: "I take am" },
    { find: "\\bam\\b", replace: "are", label: "I take am" }
  ],
  isAre: [
    { find: "\\bis\\b",  replace: "are", label: "is / are" },
    { find: "\\bare\\b", replace: "is",  label: "is / are" }
  ],
  wasWere: [
    { find: "\\bwas\\b",  replace: "were", label: "one person takes was" },
    { find: "\\bwere\\b", replace: "was",  label: "more than one takes were" }
  ],
  haveHas: [
    { find: "\\bhave\\b", replace: "has",  label: "we / they / I take have" },
    { find: "\\bhas\\b",  replace: "have", label: "he / she / it takes has" }
  ],
  doDoes: [
    { find: "\\bdo\\b",   replace: "does", label: "do / does" },
    { find: "\\bdoes\\b", replace: "do",   label: "do / does" }
  ],

  // ---- determiners ----
  /* Capitalised variants are separate rules rather than a case-insensitive
     pattern, so that breaking "An old horse..." yields "A old horse..." and
     not "a old horse..." - otherwise the sentence also loses its capital
     letter and the child is being asked to find two mistakes, one of which
     is not the one being taught. */
  aAn: [
    { find: "\\ban ([aeiou]\\w*)",              replace: "a $1",  label: "an before a vowel sound" },
    { find: "\\bAn ([aeiou]\\w*)",              replace: "A $1",  label: "an before a vowel sound" },
    { find: "\\ba ([bcdfgjklmnpqrstvwxz]\\w*)", replace: "an $1", label: "a before a consonant sound" },
    { find: "\\bA ([bcdfgjklmnpqrstvwxz]\\w*)", replace: "An $1", label: "a before a consonant sound" }
  ],
  thisThese: [
    { find: "\\bThis\\b",  replace: "These", label: "this for one, these for many" },
    { find: "\\bThese\\b", replace: "This",  label: "this for one, these for many" },
    { find: "\\bthis\\b",  replace: "these", label: "this for one, these for many" },
    { find: "\\bthese\\b", replace: "this",  label: "this for one, these for many" }
  ],
  thatThose: [
    { find: "\\bThat\\b",  replace: "Those", label: "that for one, those for many" },
    { find: "\\bThose\\b", replace: "That",  label: "that for one, those for many" }
  ],
  muchMany: [
    { find: "\\bmany\\b", replace: "much", label: "many for things you can count" },
    { find: "\\bMany\\b", replace: "Much", label: "many for things you can count" },
    { find: "\\bmuch\\b", replace: "many", label: "much for things you cannot count" },
    { find: "\\bMuch\\b", replace: "Many", label: "much for things you cannot count" }
  ],
  someAny: [
    { find: "\\bsome\\b", replace: "any",  label: "some / any" },
    { find: "\\bSome\\b", replace: "Any",  label: "some / any" },
    { find: "\\bany\\b",  replace: "some", label: "some / any" },
    { find: "\\bAny\\b",  replace: "Some", label: "some / any" }
  ],

  // ---- nouns ----
  plural: [
    // [Tt]wo etc: a number word is very often the first word of the sentence,
    // and a lowercase-only pattern silently misses every one of those.
    { find: "\\b([Tt]wo|[Tt]hree|[Ff]our|[Ff]ive|[Ss]ix|[Tt]en|[Mm]any|[Ss]ome) (\\w+)s\\b", replace: "$1 $2", label: "more than one needs -s" },
    { find: "\\b(?!is\\b|has\\b|was\\b|this\\b|these\\b|its\\b|us\\b|his\\b|yes\\b)([a-z]{3,})s\\b", replace: "$1's", label: "plural, not an apostrophe" }
  ],
  possessive: [
    { find: "\\b(\\w+)'s\\b", replace: "$1s",  label: "an apostrophe shows belonging" },
    { find: "\\b(\\w+)'s\\b", replace: "$1s'", label: "the apostrophe is in the wrong place" }
  ],

  // ---- verbs ----
  thirdPerson: [
    { find: "\\b(?!is\\b|has\\b|was\\b|this\\b|these\\b|its\\b|us\\b|his\\b|does\\b|goes\\b)([a-z]{3,})s\\b", replace: "$1", label: "he / she / it needs -s" },
    { find: "\\b(?!is\\b|has\\b|was\\b|this\\b|these\\b|its\\b|his\\b|does\\b|goes\\b)([a-z]{3,})s\\b", replace: "$1es", label: "-es only after s, x, ch or sh" }
  ],
  /* The mirror image: an -s added where the subject does not take one. */
  noSFirstPerson: [
    { find: "\\b(I|We|You|They|we|you|they) (\\w+)\\b", replace: "$1 $2s", label: "no -s with I, you, we or they" }
  ],
  pastEd: [
    // The stem must end in a consonant. Stripping -ed from "catalogued" or
    // "buried" leaves "catalogu" and "buri", which read as typos rather than
    // as the grammatical mistake the child is being asked to find.
    { find: "\\b(\\w+[^aeiou])ed\\b", replace: "$1", label: "the past needs -ed" },
    /* The capture deliberately INCLUDES the -ed, so this yields "did loaded".
       Capturing only the stem gave "did load", which is correct English
       (emphatic "did") - a find-the-mistake question with no mistake in it. */
    { find: "\\b(\\w+ed)\\b", replace: "did $1", label: "use the base verb after did" }
  ],
  /* Passives get their own bundle. Applying the "did" rule to "were abandoned"
     produces "were did abandon", which is not a mistake any learner makes and
     is not the point being taught. */
  pastParticiple: [
    { find: "\\b(am|is|are|was|were|been) (\\w+[^aeiou])ed\\b", replace: "$1 $2", label: "the passive needs the -ed form" }
  ],
  ingForm: [
    { find: "\\b(am|is|are|was|were) (\\w+)ing\\b", replace: "$1 $2", label: "needs the -ing form" }
  ],
  modal: [
    { find: "\\b(can|will|must|should|could|may|might)\\s+(?!not\\b)(\\w+)\\b", replace: "$1 $2s",   label: "no -s after can, will or must" },
    { find: "\\b(can|will|must|should|could|may|might)\\s+(?!not\\b)(\\w+)\\b", replace: "$1 to $2", label: "no 'to' after can, will or must" },
    // A modal opens every question ("Can she...?"), so the capitalised forms
    // are not an edge case here - they are half the sentences.
    { find: "\\b(Can|Will|Must|Should|Could|May|Might)\\s+(?!not\\b)(\\w+)\\b", replace: "$1 $2s",   label: "no -s after can, will or must" },
    { find: "\\b(Can|Will|Must|Should|Could|May|Might)\\s+(?!not\\b)(\\w+)\\b", replace: "$1 to $2", label: "no 'to' after can, will or must" }
  ],
  goingTo: [
    { find: "\\b(am|is|are) going to (\\w+)\\b", replace: "$1 going to $2s", label: "no -s after 'going to'" },
    { find: "\\b(am|is|are) going to (\\w+)\\b", replace: "$1 going $2",     label: "'going to' needs 'to'" }
  ],
  /* Only the -ed rule. Dropping have/has entirely ("they have invented" ->
     "they invented") produces a perfectly correct past simple sentence, which
     would print a find-the-mistake question containing no mistake. Compose
     this with RULE.haveHas for the second wrong version. */
  presentPerfect: [
    { find: "\\b(have|has) (\\w+)ed\\b", replace: "$1 $2", label: "needs the -ed past participle" }
  ],
  infinitive: [
    { find: "\\bto (\\w+)\\b", replace: "to $1ing", label: "'to' takes the base verb" },
    { find: "\\bto (\\w+)\\b", replace: "$1",       label: "the 'to' is missing" }
  ],

  // ---- adjectives and adverbs ----
  comparative: [
    { find: "\\b(\\w+)er than\\b", replace: "more $1er than", label: "double comparative" },
    { find: "\\bthan\\b",          replace: "then",           label: "than / then" }
  ],
  superlative: [
    { find: "\\bthe (\\w+)est\\b", replace: "the most $1est", label: "double superlative" },
    { find: "\\bthe (\\w+)est\\b", replace: "the $1er",       label: "-est for the top one of all" },
    { find: "\\bThe (\\w+)est\\b", replace: "The most $1est", label: "double superlative" },
    { find: "\\bThe (\\w+)est\\b", replace: "The $1er",       label: "-est for the top one of all" }
  ],
  adverbLy: [
    { find: "\\b(\\w+)ly\\b", replace: "$1",    label: "an adverb needs -ly" },
    { find: "\\b(\\w+)ly\\b", replace: "$1ily", label: "-ily only after a consonant and y" }
  ],

  // ---- little words ----
  prepositionPlace: [
    { find: "\\bin\\b", replace: "on", label: "in / on / at" },
    { find: "\\bon\\b", replace: "at", label: "in / on / at" },
    { find: "\\bat\\b", replace: "in", label: "in / on / at" },
    { find: "\\bunder\\b", replace: "on", label: "in / on / under" }
  ],
  prepositionTime: [
    { find: "\\bon (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\\b", replace: "in $1", label: "on for days" },
    { find: "\\bin the (morning|afternoon|evening)\\b", replace: "on the $1", label: "in for parts of the day" },
    { find: "\\bat (night|noon|midnight)\\b", replace: "in $1", label: "at for night and clock times" }
  ],
  whoWhich: [
    { find: "\\bwho\\b",   replace: "which", label: "who for people" },
    { find: "\\bWho\\b",   replace: "Which", label: "who for people" },
    { find: "\\bwhich\\b", replace: "who",   label: "which for things" },
    { find: "\\bWhich\\b", replace: "Who",   label: "which for things" }
  ],
  theirThere: [
    { find: "\\btheir\\b", replace: "there", label: "their / there" },
    { find: "\\bthere\\b", replace: "their", label: "their / there" }
  ]
};

/* Compose bundles into one rule list. Order matters only in that the first
   matching rule wins for a given sentence, and corruptions() dedupes. */
function rules() {
  return Array.prototype.concat.apply([], Array.prototype.slice.call(arguments));
}

/* ==================================================================
 * CLOZE PATTERNS
 * ==================================================================
 * The span a gap-fill blanks out. A sentence may also carry its own
 * `target` string, which always wins; these are the fallback for a whole
 * grammar point at once.
 * ================================================================== */

const CLOZE = {
  am: "\\b(I am|am)\\b",
  be: "\\b(am|is|are)\\b",
  bePast: "\\b(was|were)\\b",
  beIng: "\\b(am|is|are|was|were) \\w+ing\\b",
  thisIs: "\\b([Tt]his is|[Tt]hese are)\\b",
  thatIs: "\\b([Tt]hat is|[Tt]hose are)\\b",
  haveGot: "\\b(have|has)( got)?\\b",
  article: "\\b([Aa]n?) \\w+\\b",
  articleOrSome: "\\b([Aa]n?|[Ss]ome) \\w+\\b",
  plural: "\\b(?:[Tt]wo|[Tt]hree|[Ff]our|[Ff]ive|[Ss]ix|[Tt]en|[Mm]any|[Ss]ome)(?: \\w+)? \\w+s\\b",
  modal: "\\b([Cc]an|[Cc]annot|[Ww]ill|[Mm]ust|[Ss]hould|[Cc]ould|[Mm]ay|[Mm]ight)(?: not)? \\w+\\b",
  goingTo: "\\b(am|is|are) going to \\w+\\b",
  thirdPerson: "\\b\\w+s\\b",
  pastEd: "\\b\\w+ed\\b",
  presentPerfect: "\\b(have|has) \\w+\\b",
  comparative: "\\b(\\w+er than|more \\w+ than)\\b",
  superlative: "\\b[Tt]he (\\w+est|most \\w+)\\b",
  adverb: "\\b\\w+ly\\b",
  preposition: "\\b(in|on|at|under|behind|between|beside|above)\\b",
  quantity: "\\b([Mm]uch|[Mm]any|[Ss]ome|[Aa]ny|[Aa] few|[Ff]ew|[Aa] lot of)\\b",
  relative: "\\b([Ww]ho|[Ww]hich|[Tt]hat)\\b",
  infinitive: "\\bto \\w+\\b",
  possessive: "\\b\\w+'s\\b",
  subjectVerb: "\\b([Ii]|[Ww]e|[Yy]ou|[Tt]hey) \\w+\\b"
};

/* ------------------------------------------------------------------
 * The active level.
 *
 * CURRICULUM is what every other file talks to - a live view onto one
 * level of COURSE, sharing the SAME array references, so anything the
 * bank builder merges lands in the level it belongs to and is still
 * there after switching away and back.
 * ------------------------------------------------------------------ */

var CURRICULUM = null;

function levelByNumber(n) {
  const found = COURSE.levels.filter(function (l) { return l.level === Number(n); })[0];
  return found || COURSE.levels[0] || null;
}

function useLevel(n) {
  const L = levelByNumber(n);
  if (!L) return null;   // no level files loaded yet
  CURRICULUM = {
    school: COURSE.school,
    course: COURSE.course,
    level: L.level,
    label: L.label || ("Level " + L.level),
    levelName: L.name,
    ages: L.ages,
    defaults: L.defaults,
    units: L.units,
    vocab: L.vocab,
    grammarPoints: L.grammarPoints,
    phonicsPatterns: L.phonicsPatterns
  };
  return CURRICULUM;
}
