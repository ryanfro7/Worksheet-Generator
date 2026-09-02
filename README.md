# KKE Worksheet Generator

Generates printable supplementary worksheets - vocabulary, grammar, phonics,
writing and handwriting - aligned to our own scope and sequence, with answer
keys, in seconds.

**A supplement, not a copy of the course.** It gives more practice on what the
books already teach: extra reps, harder variations, and spiral review that mixes
earlier units back in. It stores no course content of its own, which is what
keeps it clear of anyone's copyright.

**Seven levels of eighteen units** - Bridge, then Levels 1 to 6 - and
twenty-two worksheet types. Every sheet is reproducible from a seed, so a
reprint is identical and next term's set is genuinely new.

No build step, no install, no server - open `index.html`.

See `sample-output.pdf` (a Level 3 packet with answer keys) and
`sample-handwriting.pdf` (Bridge, on handwriting rules).

## The course

| | Level | Ages | Grammar strand | Spelling strand |
| --- | --- | --- | --- | --- |
| 0 | **Bridge** - Foundations | 4-5 | one structure per unit: I am, this is, can, plurals | short-vowel rime families, then the first digraphs |
| 1 | **Level 1** - Starters | 5-6 | have got, there is/are, present simple, was/were | long-vowel digraphs, r-controlled vowels, -ing / -ed |
| 2 | **Level 2** - Movers | 6-7 | past simple, comparatives, going to, will | spelling patterns and the first suffixes |
| 3 | **Level 3** - Explorers | 7-9 | present perfect, passive, relative clauses, conditionals | morphology: -tion, -able, -ness, -ship |
| 4 | **Level 4** - Discoverers | 9-10 | reported speech, past perfect, modals | Greek and Latin word parts: auto, tele, struct, dict |
| 5 | **Level 5** - Navigators | 10-11 | academic register across subject topics | roots: chron, ped, man, cred, mal, bene |
| 6 | **Level 6** - Scholars | 11-12 | abstract argument, subordinate clauses | the roots that unlock unfamiliar academic words |

126 units, 1,008 vocabulary entries, 756 practice sentences and 126 phonics or
spelling patterns. **All of it is sample content** written to exercise the
templates - see Status.

## Status

Working prototype, tested but not yet piloted. What's solid, and what isn't:

| | |
| --- | --- |
| Engine, templates, print output | Done - `npm test`, plus output inspected page by page |
| Writing rules (solid / handwriting / dotted) | Done |
| Seven levels x eighteen units, per-level house styles | Done |
| Customisation - branding, level and unit names, colours | Done |
| JSON import - units, sentence batches, whole courses | Done |
| Saving new material | Done - persists in the browser, exports as a course file |
| Batch render to PDF / Google Drive | Done |
| AI bank builder + validation | Done |
| **Real curriculum data** | **Not started** - every level in `js/levels/` is sample content, not our scope and sequence |
| Multi-teacher use | Not built - one browser, no accounts. The exported course file is the handover format |
| Classroom trial | Not done - no class has used these yet |

Swap in real units and everything downstream works unchanged. That is the whole
point of keeping targets separate from content.

## Using it

Open `index.html`. The panel has four tabs.

**Build** — what goes on the sheet:

| Control | What it does |
| --- | --- |
| Level | Which course. Levels never mix; each has its own units, words, grammar and phonics |
| Unit | The focus unit |
| Recycle earlier units | **The spiral-review lever.** Widens the pool backwards, pulling earlier vocabulary *and* earlier grammar targets into the same sheet |
| Difficulty ceiling | Caps which banked sentences are eligible — the differentiation lever |
| Worksheet types | One printed page per ticked type. Filter by name, or pick a whole skill at once. Each ticked type can override the item count |
| Items per sheet | Default questions per worksheet (2–24) |
| Seed | Same seed ⇒ identical sheet. "New" reshuffles everything |
| Answer keys | On or off, all at the end or after each worksheet |

**Look** — how it prints. Writing lines, line height, text size, font, colour
mode, paper size, one-page fitting, and what appears on every sheet.

**Custom** — see below.

**Bank** — importing, exporting, and generating new material.

Below the tabs: **Print / Save as PDF**, and **Copy link** — the whole setup
lives in the URL, so a teacher can bookmark or share an exact set:

```
index.html?lvl=3&unit=L3u3&recycle=all&diff=2&t=grammar-error-correction&seed=3B-monday&count=8&line=hand
```

The top bar shows the page count, saved setups, and a zoom slider.

## Writing lines

What children actually write on is a setting, not a property of a template, so
it applies to every sheet at once.

| Style | What prints |
| --- | --- |
| **Solid** (default) | One firm rule, as in most exercise books |
| **Handwriting** | Proper primary ruling: a soft top line, a dashed midline, and a firm baseline, with clear descender space below |
| **Dotted** | A lighter guide for a busy page |

Four line heights, from *Small* for older classes to *Extra large* for early
years. Bridge and Levels 1–2 default to handwriting rules; Levels 3–6 to solid.

Two details in `css/app.css` that look odd and are deliberate:

- **The handwriting rule draws three lines, not four.** There is no rule at the
  bottom, and stacked lines butt together with no gap, so one line's top rule
  closes the descender space of the line above it. Drawing a fourth line put two
  hairlines a few pixels apart — it printed as a smudged double line and gave a
  child two different lines to aim at.
- **The traced word is sized from the line height** (`--line-h * 0.62`), so its
  x-height fills the midline-to-baseline band at every setting. Undersize it and
  a child traces letters that never reach the midline they are being taught to
  aim at.

Rules are painted as CSS backgrounds rather than borders. Chromium rasterises a
`dotted` border into uneven clumps when printing, and a border cannot draw three
rules at different heights at all. Don't "simplify" them back to borders.

## Keeping a worksheet to one page

How many items fit is not a property of the template or of the count — it
depends on line height, text size, paper, and how long the sentences happen to
be. Any fixed number is wrong for some combination: at each level's own
defaults, a quarter of all worksheets spilled a near-empty second page.

So the app measures the rendered height against the paper and steps the item
count down until it fits, reporting what it trimmed ("8→4") in the top bar.
Anything still too tall — an answer key with long answers, or a sheet already at
its minimum — gets a warning badge on screen that never prints. Turn the whole
behaviour off in **Look** if you want exactly the count you asked for.

## Making it yours

The **Custom** tab changes what the sheets say and how they look without
touching a source file:

| | |
| --- | --- |
| **School and course** | The two lines printed in every sheet header |
| **Level** | What it is called ("Bridge", "Stage Three"), its nickname and age range |
| **House style** | *Save the current look as this level's house style* stores the line style, sizes, item count and difficulty you have set, so that level always opens that way |
| **Unit** | Title, big question and icon of the unit you are looking at |
| **Colours** | One colour per skill. The header band, chips, borders and pale tints are all derived from it in HSL, so the hue stays exactly what you picked |

Branding, level and unit edits live in the course, so they travel with an
exported course file and reach another teacher intact. The colours are a local
preference and stay in this browser.

Adding a level is adding a file: each of `js/levels/*.js` calls `defineLevel()`
and registers itself, and `index.html` lists them. The **Bank** tab can also
create an empty level and import units straight into it.

## Templates

| id | Domain | Output |
| --- | --- | --- |
| `vocab-gapfill` | Vocabulary | Target word cut from its example sentence, word bank above |
| `vocab-match` | Vocabulary | Numbered words ↔ lettered definitions, answer boxes |
| `word-search` | Vocabulary | Letter grid, 8 directions; key highlights the placed letters |
| `crossword` | Vocabulary | Interlocking grid built from the pool, definitions as clues |
| `vocab-scramble` | Vocabulary | Letters jumbled as tiles, meaning as the clue |
| `vocab-missing-letters` | Vocabulary | ~40% of each word removed; the first letter is always kept |
| `vocab-abc-order` | Vocabulary | Rewrite the word bank A–Z |
| `vocab-odd-one-out` | Vocabulary | Groups of four where three share a meaning category |
| `vocab-definition-write` | Vocabulary | Word given, child writes what it means |
| `sentence-unscramble` | Grammar | Target structure scrambled, writing line beneath |
| `grammar-error-correction` | Grammar | One deliberate error per sentence, built from the target's error rules |
| `grammar-choose-correct` | Grammar | Three versions of a sentence, two broken; circle the right one |
| `grammar-cloze` | Grammar | The target structure itself removed, with a bank of the missing phrases |
| `punctuation-fix` | Grammar | Capital letter and end mark stripped off; rewrite it correctly |
| `phonics-sort` | Phonics | Mixed word bank sorted into pattern columns |
| `phonics-find-pattern` | Phonics | 20-word grid — circle the ones carrying the target sound |
| `phonics-syllables` | Phonics | Clap the beats, write the number in the box |
| `sentence-writing` | Writing | Word and meaning given; write your own sentence on ruled lines |
| `spelling-test` | Writing | Blank dictation lines; the key is the teacher's read-aloud list |
| `dictation-sentences` | Writing | Teacher reads whole sentences; child writes them on ruled lines |
| `vocab-draw` | Writing | Sentence in a box with a frame underneath to draw it |
| `handwriting-copy` | Handwriting | Model word to trace, then ruled lines to copy it |

`grammar-error-correction`, `grammar-choose-correct` and `grammar-cloze` are the
supplement's engine. All three consume the *same* bank of correct sentences as
the unscramble, generating different exercises from each grammar point's
`errorRules` and `clozeTarget`. Bank one new sentence, get four worksheets.

`punctuation-fix` is the one that needs nothing at all: stripping the capital and
the full stop off a correct sentence is always a valid exercise, so it works on
any bank, including a freshly imported one.

## Files

| File | Role |
| --- | --- |
| `js/levels/*.js` | **The part that matters.** One file per level, each calling `defineLevel()`. Targets (what is taught, and when) kept separate from the practice bank (our material) |
| `js/data.js` | The course shell: the reusable **error-rule** and **cloze** libraries every grammar target composes from, and the active-level view |
| `js/select.js` | The query layer — turns *(level, unit, how far to recycle, difficulty)* into a pool of eligible words and sentences |
| `js/templates.js` | Pure render functions `(pool, rng, opts) → { instructions, body, key }`. No DOM, no network |
| `js/rng.js` | Seeded RNG (mulberry32) so sheets are reproducible |
| `js/app.js` | Controls, persistence, page assembly, the page-fitter |
| `js/authoring.js` | Tolerant JSON reader, prompt builder, and **validator** for imported and AI-generated material |
| `css/app.css` | The worksheet design system — writing rules, theme colours, shapes, type |
| `css/print.css` | Page rules. **This is the real deliverable** — a headless Chromium produces the same PDF server-side |
| `tools/bank-builder.mjs` | Node CLI that calls Claude and runs that same validator |
| `tools/render.mjs` | Batch-renders worksheets to PDF via headless Chrome/Edge — the route into Drive |
| `tools/test/` | The suites behind `npm test` |
| `fonts/` | Self-hosted Andika + Comic Neue (SIL OFL) — see `fonts/LICENSE.md` |

## How 126 grammar targets stay correct

Each grammar target knows how to break its own sentences, and that is what lets
one bank of correct sentences produce find-the-mistake, choose-the-correct and
cloze practice. With 126 targets, hand-writing a regex set for each one would
guarantee that some of them are subtly wrong — so targets compose from a tested
library in `js/data.js` instead:

```js
errorRules: rules(RULE.presentPerfect, RULE.haveHas, RULE.plural)
```

The contract for every rule is absolute: **applied to a correct sentence it must
produce a genuinely incorrect one.** A rule that sometimes yields another valid
sentence is worse than no rule, because it prints a "find the mistake" question
whose mistake is the right answer. Three rules broke that contract during this
build and are now fixed, with a `checkdata` assertion guarding the class:

- dropping `have`/`has` from the present perfect turns it into a correct past
  simple;
- `did` + the captured stem gave "did load", which is correct emphatic English —
  the capture has to include the `-ed`;
- applying the active "did" rule to a passive produced "were did abandon", which
  is not a mistake anyone makes. Passives now use their own bundle.

Capital letters caused a whole second class of bug: patterns written lowercase
silently skip every sentence that starts with the word they target — `A cow…`,
`Two puppies…`, `Can she…`, `Many children…`, `The smallest…`. Those bundles now
carry explicit capitalised variants rather than a case-insensitive flag, so
breaking `An old horse…` yields `A old horse…` and does not also destroy the
capital letter.

## Getting material in and out

Everything you import or generate is saved in the browser and survives a reload.
**Export course** writes the whole thing — every level, unit, word and sentence —
to one JSON file, which is both the backup and the way to hand a course to
another teacher. **Reset to built-in** throws it all away and returns to the
shipped sample content.

Drop a `.json` file anywhere on the page, or use the Bank tab. Three shapes are
recognised automatically, so you never have to say which one you have:

| Shape | What it is |
| --- | --- |
| `{ "unit": {...}, "vocab": [...], "grammar": {...} }` | A unit pack |
| `{ "sentences": [...] }` | A batch of practice sentences for an existing grammar target |
| `{ "levels": [...] }` | A whole course, as exported from here |

### Why importing rarely fails any more

The first version rejected a great deal of perfectly good material, which is the
same thing as being broken. Two changes fixed it.

**What arrives is often not quite JSON.** It is JSON wrapped in a markdown code
fence, or with "Sure! Here's your unit:" in front of it, or with a trailing
comma, or with curly quotes because it went through a document on the way. All
of those are machine-fixable, and refusing them just teaches a teacher that the
feature does not work. The reader repairs fences, surrounding prose, byte-order
marks, comments, trailing commas, curly quotes and unquoted keys — and tells you
what it had to change rather than fixing it silently. If it still cannot parse,
it points at the line and the character instead of saying "unexpected token".

Repairs are only ever attempted *after* the text has failed to parse on its own.
An earlier version applied one of them first and wrapped every well-formed unit
pack in `[ ]`, because valid JSON contains `},{` too.

**Validation is capability-based, not pass/fail.** A sentence with no `wrong`
versions cannot feed find-the-mistake or multiple choice, but it is still fine
for unscrambling, cloze, punctuation and dictation. So it is accepted and
annotated, not thrown away. Only genuinely unusable material is rejected — no
text, a definition that would print a blank clue, a duplicate, or a "wrong"
version that is itself a correct sentence already in the bank.

Around that, the validator repairs rather than refuses: it capitalises and
punctuates sentences, defaults a missing part of speech, renumbers a unit whose
number is taken (or replaces it, your choice), accepts `sentence`/`meaning`/
`partOfSpeech` as aliases, and resolves a grammar target given by name instead
of id. A word whose example sentence does not actually contain the word keeps
the word and drops the example — everything except gap-fill still works.

A brand-new grammar target has no error rules of its own, so it inherits a set
of general English ones (a/an, is/are, was/were, have/has, than/then,
their/there). Without that, no imported unit could ever produce a find-the-mistake
sheet.

### Bank builder (AI authoring)

The browser never holds an API key. It composes a prompt that already knows the
target, the vocabulary in play and the house style; you run it in any chat and
paste the JSON back. `tools/bank-builder.mjs` does the same thing against the
API, server-side, using the same validators:

```
node tools/bank-builder.mjs --level=3 --target=comparatives --count=12
```

It writes only the survivors to `tools/out/`, as a paste-ready `data.js`
snippet, and prints what the batch cost. It never writes to `js/data.js` — a
human reads the batch first — and it never runs at print time. Worksheets are
rendered from the bank by deterministic code; the model's job is finished before
a teacher opens the generator.

## Batch rendering, and getting sheets into Google Drive

```
node tools/render.mjs --level=1 --unit=L1u2 --t=all --split --line=hand --lsize=xl
node tools/render.mjs --all-units --keys --out="G:/Shared drives/KS2 English/Worksheets"
```

It drives the same page a teacher uses, so what lands in the file is exactly
what they previewed — including the page-fitter. Chromium renders into a
scratch directory and only the finished PDF is moved into place, so a shared
Drive folder never receives its profile directories or crash-dump temp files.
Run `node tools/render.mjs --help` for the full flag list.

There are two ways into Drive.

**A synced folder — no setup.** Point `--out` at a Google Drive for Desktop
folder and Drive does the rest. Save the path once in `tools/config.json` (copy
`config.example.json`) to stop retyping it.

**Straight through the Drive API — `--drive`.** Uploads the finished PDFs into
a folder you name, whether or not Drive for Desktop is installed:

```
node tools/render.mjs --all-units --keys --drive="https://drive.google.com/drive/folders/1AbC..."
node tools/render.mjs --all-units --folders --drive        # folder id from tools/config.json
```

Paste the folder URL straight from the address bar or just its id; both work,
and Shared Drives are supported. Re-rendering a worksheet **replaces** the file
in Drive rather than leaving `Unit-3-pack (1).pdf` behind, and `--folders`
creates one Drive subfolder per unit so the Drive layout matches the local one.

First run opens a browser once to approve access, then caches a refresh token
in `tools/google-token.json`. Setup is a one-off couple of minutes — a Google
Cloud project, the Drive API enabled, and an OAuth client of type *Desktop app*
saved as `tools/google-credentials.json`. Run with `--drive` and the tool prints
those steps with the exact path to save the file to. Both files are gitignored:
they are the machine's keys, not the project's.

The scope is full `drive`, because the point is writing into a folder the school
already has. The narrower `drive.file` scope only reaches files the tool itself
created, so it cannot put anything into a folder you paste the id of.

The upload happens *after* rendering, and a failed upload leaves the PDFs on
disk and says so. The reason it lives in the renderer rather than in the page is
that a web page cannot script its own print-to-PDF: these PDFs look right
because Chromium made them, and rebuilding the pages with a JavaScript PDF
library loses the writing rules and the embedded fonts.

### Known: PDF file sizes

About 60KB per page for a typical packet. Colour emoji are a large part of that —
Chromium embeds them as Type3 fonts painted with shading patterns — and the
writing rules matter more than you would expect: the same sheet is **286KB with
solid rules, 303KB with handwriting rules, and 580KB with dotted ones**, because
Chromium rasterises the repeating dot gradient into tiles. Solid is now the
default, which roughly halved file sizes against the earlier prototype.

Old PDF viewers can choke on the Type3-plus-pattern combination. **The files are
valid** — Edge, Chrome, Acrobat and Preview all render them; the VS Code PDF
preview extension (PDF.js 2.10, 2021) does not.

## Look and feel

Sheets are **colour-coded by skill** — teal for vocabulary, purple for grammar,
orange for phonics, blue for writing, pink for handwriting. A child can tell at a
glance what kind of activity they've been handed, and a teacher can find the
phonics sheet in a stack of thirty. Themes are three CSS variables per domain.

Other deliberate choices:

- **Word banks and scrambled words are pills**, so scrambled sentences read as
  cards to be rearranged rather than a wall of text.
- **Numbered circles** instead of plain digits, in the sheet's theme colour.
- **A fast-finisher box** on every sheet, anchored above the footer.
- **A self-assessment strip** — "How did you do? ☆☆☆, colour a star."
- **Emoji as illustration.** No licensing question, renders in colour on
  Windows, and prints. Not a substitute for real phonics artwork.
- **Answer keys are unmistakable**: bright chip in the header, "Teacher copy —
  do not hand out" across the footer.
- **The crossword is a CSS grid, not a table.** A table sizes columns from their
  content, and a crossword's columns are mostly empty, so the squares came out
  as rectangles of assorted widths. Cells are outlined rather than bordered, so
  neighbours draw their shared edge in the same place instead of doubling it.

**Fonts are self-hosted and picked in the panel.** Both bundled faces are SIL
Open Font License, ~19KB each, committed so worksheets render identically
offline and on any machine:

- **Andika** — SIL's literacy typeface, drawn for beginning readers.
  Single-storey **a** and **g**, matching the letter forms children are taught
  to write.
- **Comic Neue** — Comic Sans redrawn by a type designer. The warmth without
  the wince.

Three presets: *Friendly* (Andika body, Comic Neue titles — the default), *Calm*
(Andika throughout), *Geometric* (Century Gothic, no webfont). All three keep a
single-storey **a** in the body face — that's the property worth protecting if
someone restyles this.

**Colour, low ink and black & white** modes are in the Look tab. The palette was
picked so the themes fall to distinguishable greys and nothing depends on hue
alone. Turn **background graphics on** in the print dialog, or the tints, chips
and writing rules drop out.

## Verification

```
npm install       # jsdom, for the app suite
npm test
npm run test:fit  # optional; needs Chrome or Edge, renders 132 PDFs
```

**WSL note:** if this checkout lives under `/mnt/*` (a Windows drive mounted
into WSL2), `npm install` can silently corrupt files during extraction - it
truncated jsdom's `lib/api.js` and made `checkapp` fail with a `SyntaxError`
that has nothing to do with this project's code. Run
`tools/npm-install-native.sh` instead: it installs into a native
`~/.local-node-modules/` directory and symlinks `node_modules` into place,
which sidesteps the DrvFs write issue entirely. Not needed on native Linux or
macOS.

Six suites:

- **`checkdata`** — the content itself, across all 126 units. Every one of the
  1,008 vocabulary entries has an example that genuinely contains its word and a
  definition that does not use it; every one of the 756 sentences can be broken
  into a mistake and has a locatable cloze target; every phonics column word
  actually contains its spelling pattern; every unit can support odd-one-out;
  and **no generated wrong version is itself a correct sentence from the bank**.
  This caught a cloze pattern that matched none of its own sentences, an
  over-regularised stem ("were catalogu"), and a "did + base verb" rule that was
  producing perfectly correct English as the mistake to find.
- **`checkrender`** — 11,088 combinations: every template against a sample of
  units from every level, at three recycling settings, two difficulty ceilings
  and four item counts. Checks for exceptions, unbalanced markup, and
  `undefined` leaking onto a page. This caught a 16-letter alphabet running out
  on a cumulative pool of 20 words.
- **`checkimport`** — the tolerant reader against the shapes people actually
  paste (fences, chatty preambles, BOMs, trailing commas, curly quotes, unquoted
  keys), the validator's repairs, unit-number collisions, and a full course
  export/import round trip.
- **`checkapp`** — boots the real `index.html` in jsdom and drives the controls:
  switching level applies the house style, per-template counts are respected,
  keys appear where you asked, the paper rule is rewritten, an imported unit
  survives a reload, a corrupt saved course does not brick the page, and a shared
  link restores the seed.
- **`checkcustom`** — drives the Custom tab and proves the edits reach the
  printed sheet and survive a reload: branding, level and unit names, the
  derived colour palette, and the captured house style. This caught the course
  file dropping a renamed level's label, and Bridge being renumbered from level
  0 to level 1 on every save (where it then shadowed the real Level 1).

- **`checkdrive`** — the Drive hook, as far as it can be checked without a
  Google account: every shape of pasted folder URL or id is understood, junk is
  refused, the tool explains its own setup rather than crashing, the upload runs
  after rendering, a failed upload still leaves the PDFs on disk, and the
  credentials and token are gitignored. **The OAuth exchange and a real upload
  are not covered** - they need credentials and a browser.

All the browser suites take their script list from `index.html`, so a new level file is
exercised the moment the page loads it.

`test:fit` renders every template at every level's defaults through headless
Chromium and counts the printed pages, because "does this worksheet fit on one
page" cannot be answered without laying it out. It is what caught the 25
overflowing sheets that the page-fitter now handles.

Beyond the obvious, the suites check the properties that would silently produce
a *wrong* worksheet: that no pool leaks material from a unit that hasn't been
taught yet, that every "wrong" sentence really differs from the original and is
not itself a valid sentence from the bank, that find-the-sound distractors
provably do **not** contain the target spelling. A distractor that happens to
also be correct is the kind of bug a teacher only discovers while marking thirty
scripts.

## Still open

1. **Short activities still leave the middle of the page empty.** The page-fitter
   stops a sheet overflowing; it does not fill one that is half empty. The real
   fix is packing two activities onto one page, which means half-page template
   variants.
2. **No images.** Phonics for younger learners is picture-driven (sound–picture
   match, initial-sound circling) and none of that is possible without a licensed
   image set. Emoji covers decoration, not instruction. This is the first hard
   dependency for the Spectrum side.
3. **One browser.** Material persists locally and exports as a file; there are no
   accounts and no sharing. The course file is the handover format until that
   changes.
4. **Six sentences per grammar target is thin.** Every unit meets the floor for
   all 22 templates, but a class that does the same target twice will start to
   see repeats. This is the number the bank builder exists to grow.
5. **Customisation stops at the sheet.** You can rename anything and recolour
   every skill, but adding a *new* worksheet type or a new skill domain still
   means editing `js/templates.js`.

The ongoing work isn't code — it's **banking sentences**. Every sentence added
against a grammar target makes every future worksheet on that target less
repetitive, in four formats at once. That is the job an LLM should do, into a
review queue, with a teacher approving before anything reaches a child.
