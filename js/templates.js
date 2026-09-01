/* Worksheet templates.
 *
 * Every template is a pure function of (pool, rng, options) and returns the
 * worksheet body AND its own answer key - keys are generated, never written
 * by hand. Templates never touch the DOM or the network, which is what makes
 * them portable to a server-side PDF renderer later.
 *
 * They consume a POOL (see select.js), not a unit. A template has no idea
 * whether its ten words came from one unit or five - which is exactly why the
 * same templates produce this week's practice, a spiral review, and an
 * end-of-term consolidation sheet without anyone writing new code.
 *
 * Everything here is DETERMINISTIC code over the bank. No LLM at print time.
 * Widening coverage means adding sentences to the bank, not new templates:
 * the error rules already turn each new sentence into three exercise types.
 *
 * WRITING LINES. Templates never choose a line style. They emit writeLines(n)
 * and the sheet's line-* class decides whether that renders as a solid rule,
 * a dotted rule, or a full three-zone handwriting guide. That is why the
 * handwriting setting applies to every sheet at once instead of being a
 * property of one template.
 */

function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

/* n ruled lines for a child to write on. `trace` optionally prints the word
   in grey on the first line, sitting on the baseline, for letter formation
   practice. The style (solid / dotted / handwriting guide) and the height
   come from CSS variables on the page, not from here. */
function writeLines(n, trace) {
  let out = "";
  for (let i = 0; i < Math.max(1, n || 1); i++) {
    out += '<div class="write-line">' +
      (i === 0 && trace ? '<span class="trace">' + esc(trace) + "</span>" : "") +
      "</div>";
  }
  return out;
}

function wordBank(words) {
  return (
    '<div class="word-bank"><div class="word-bank-label">Word Bank</div><div class="word-bank-words">' +
    words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") +
    "</div></div>"
  );
}

/* Every template returns something printable, even when the query it was
   handed cannot fill it. A sheet that explains why it is empty is far better
   than a blank page or a thrown exception halfway through a print job. */
function emptyNote(instructions, why) {
  return {
    instructions: instructions,
    body: '<p class="note big-note">' + esc(why) + "</p>",
    key: '<p class="note">Nothing to mark.</p>'
  };
}

/* Names the grammar being practised - one structure when the sheet is
   focused, a list of targets when it has widened into a mixed review. */
function targetLine(pool) {
  if (!pool.grammarPoints.length) return "";
  if (pool.grammarPoints.length === 1) {
    return "<strong>Structure:</strong> " + esc(pool.grammarPoints[0].structure);
  }
  return (
    "<strong>Mixed review:</strong> " +
    pool.grammarPoints.map(function (p) { return esc(p.name); }).join(", ")
  );
}

/* The exact span a cloze should blank out, or null if this sentence can't be
   used for cloze at all. A sentence authored with its own `target` wins - that
   is how newly generated material works without a hand-written regex; a
   hand-built grammar point falls back to its clozeTarget pattern. */
function clozeSpan(item) {
  if (item.target && item.text.indexOf(item.target) !== -1) return item.target;
  if (item.point.clozeTarget) {
    try {
      const m = item.text.match(new RegExp(item.point.clozeTarget));
      if (m) return m[0];
    } catch (e) { /* an imported point can carry a broken pattern */ }
  }
  return null;
}

/* Syllable counting, for the phonics "clap the beats" sheet.
 *
 * Vowel-group counting with a silent-e rule gets the overwhelming majority of
 * primary vocabulary right. It cannot get all of English right, so the words
 * it is known to miss are listed instead of guessed - and the answer key says
 * plainly that it is the expected answer, because "quiet" really is arguable. */
const SYLLABLE_EXCEPTIONS = {
  museum: 3, quiet: 2, science: 2, idea: 3, area: 3, radio: 3, video: 3,
  lion: 2, being: 2, ocean: 2, poem: 2, diary: 3, cereal: 3, create: 2,
  every: 3, family: 3, different: 3, favourite: 3, interesting: 4,
  temperature: 4, jellyfish: 3, battery: 3, library: 3, pharaoh: 2
};

function syllables(word) {
  const w = String(word).toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (SYLLABLE_EXCEPTIONS[w]) return SYLLABLE_EXCEPTIONS[w];

  // A final "e" is usually silent ("kite"), but not in "-le" ("apple").
  const trimmed = /[^aeiou]le$/.test(w) ? w : w.replace(/e$/, "");
  const groups = trimmed.match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

/* ------------------------------------------------------------------
 * Crossword construction.
 *
 * Words are placed longest-first; each new word looks for a shared letter
 * with something already on the grid and crosses it. A candidate placement is
 * rejected unless the cells before and after the word are empty and every new
 * letter has empty neighbours on both sides - without that, two words end up
 * running side by side and the grid reads as nonsense.
 *
 * Anything that cannot be crossed in is dropped rather than printed as a clue
 * with no square to write it in.
 * ------------------------------------------------------------------ */
function buildCrossword(entries, rng, size) {
  const N = size || 15;
  const grid = [];
  for (let r = 0; r < N; r++) grid.push(new Array(N).fill(null));

  const placed = [];
  const cell = function (r, c) {
    return (r < 0 || c < 0 || r >= N || c >= N) ? null : grid[r][c];
  };

  // -1 = illegal, otherwise the number of letters it shares with the grid.
  function score(word, r, c, down) {
    const dr = down ? 1 : 0;
    const dc = down ? 0 : 1;
    if (r < 0 || c < 0) return -1;
    if (r + dr * (word.length - 1) >= N || c + dc * (word.length - 1) >= N) return -1;
    if (cell(r - dr, c - dc)) return -1;                              // room before
    if (cell(r + dr * word.length, c + dc * word.length)) return -1;  // room after

    let crossings = 0;
    for (let i = 0; i < word.length; i++) {
      const rr = r + dr * i;
      const cc = c + dc * i;
      const cur = grid[rr][cc];
      if (cur) {
        if (cur !== word[i]) return -1;
        crossings++;
      } else if (cell(rr + dc, cc + dr) || cell(rr - dc, cc - dr)) {
        return -1; // would run alongside another word
      }
    }
    return crossings;
  }

  function place(entry, r, c, down) {
    const dr = down ? 1 : 0;
    const dc = down ? 0 : 1;
    for (let i = 0; i < entry.word.length; i++) grid[r + dr * i][c + dc * i] = entry.word[i];
    placed.push({ word: entry.word, clue: entry.clue, r: r, c: c, down: down });
  }

  const queue = entries.slice().sort(function (a, b) { return b.word.length - a.word.length; });
  if (!queue.length) return null;

  const first = queue.shift();
  place(first, Math.floor(N / 2), Math.max(0, Math.floor((N - first.word.length) / 2)), false);

  const dropped = [];
  queue.forEach(function (entry) {
    let best = null;
    placed.forEach(function (p) {
      for (let i = 0; i < p.word.length; i++) {
        for (let j = 0; j < entry.word.length; j++) {
          if (p.word[i] !== entry.word[j]) continue;
          const down = !p.down;
          const r = p.down ? p.r + i : p.r - j;
          const c = p.down ? p.c - j : p.c + i;
          const s = score(entry.word, r, c, down);
          if (s > 0 && (!best || s > best.s)) best = { r: r, c: c, down: down, s: s };
        }
      }
    });
    if (best) place(entry, best.r, best.c, best.down);
    else dropped.push(entry.word);
  });

  // Trim to the bounding box so the printed grid has no dead margin.
  let minR = N, maxR = -1, minC = N, maxC = -1;
  placed.forEach(function (p) {
    const endR = p.r + (p.down ? p.word.length - 1 : 0);
    const endC = p.c + (p.down ? 0 : p.word.length - 1);
    minR = Math.min(minR, p.r); maxR = Math.max(maxR, endR);
    minC = Math.min(minC, p.c); maxC = Math.max(maxC, endC);
  });

  const rows = maxR - minR + 1;
  const cols = maxC - minC + 1;
  const out = [];
  for (let r = 0; r < rows; r++) {
    out.push([]);
    for (let c = 0; c < cols; c++) out[r].push(grid[minR + r][minC + c]);
  }
  placed.forEach(function (p) { p.r -= minR; p.c -= minC; });

  // Number the squares that start a word, in reading order.
  let n = 0;
  const numbers = {};
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!out[r][c]) continue;
      const startsAcross = (c === 0 || !out[r][c - 1]) && c + 1 < cols && out[r][c + 1];
      const startsDown = (r === 0 || !out[r - 1][c]) && r + 1 < rows && out[r + 1][c];
      if (startsAcross || startsDown) numbers[r + "," + c] = ++n;
    }
  }
  placed.forEach(function (p) { p.number = numbers[p.r + "," + p.c]; });

  return { grid: out, rows: rows, cols: cols, placed: placed, numbers: numbers, dropped: dropped };
}

const TEMPLATES = [
  /* ---------------------------------------------------------------- */
  {
    id: "vocab-gapfill",
    icon: "✏️",
    bonus: "Pick two words from the word bank. Draw a picture for each one.",
    name: "Vocabulary gap-fill",
    domain: "Vocabulary",
    description: "Target word removed from its example sentence, with a word bank.",
    render: function (pool, rng, opts) {
      // An imported word whose example did not actually contain it has had the
      // example stripped (see validateUnit). Gapping a sentence that does not
      // hold the word would print a blank with no answer.
      const usable = pool.vocab.filter(function (v) {
        return v.example && new RegExp("\\b" + v.word + "\\b", "i").test(v.example);
      });
      if (!usable.length) {
        return emptyNote("Write the correct word in each gap.",
          "None of the words in this selection have an example sentence containing the word.");
      }
      const items = rng.sample(usable, opts.count || 8);
      const bank = rng.shuffle(items.map(function (i) { return i.word; }));

      const rows = items.map(function (item) {
        const re = new RegExp("\\b" + item.word + "\\b", "i");
        const gapped = esc(item.example).replace(re, '<span class="blank"></span>');
        const answered = esc(item.example).replace(re, '<span class="answer">' + esc(item.word) + "</span>");
        return {
          q: '<li class="q-item">' + gapped + "</li>",
          a: '<li class="q-item">' + answered + "</li>"
        };
      });

      return {
        instructions: "Write the correct word from the word bank in each gap.",
        body: wordBank(bank) + '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-match",
    icon: "🔗",
    bonus: "Choose three words. Write a new sentence for each one.",
    name: "Word / meaning match",
    domain: "Vocabulary",
    description: "Numbered words matched to lettered definitions.",
    render: function (pool, rng, opts) {
      if (pool.vocab.length < 2) return emptyNote("Match each word to its meaning.", "Not enough vocabulary in this selection.");
      const letters = "abcdefghijklmnopqrstuvwxyz".split("");
      // One lettered definition per item, so the sheet can never ask for more
      // items than there are letters to label them with.
      const items = rng.sample(pool.vocab, Math.min(opts.count || 8, letters.length));
      const defs = rng.shuffle(items.slice());

      const left = items.map(function (item, i) {
        return (
          '<tr><td class="num">' + (i + 1) + '.</td>' +
          '<td class="box"></td>' +
          '<td class="term">' + esc(item.word) + ' <span class="pos">(' + esc(item.pos) + ")</span></td></tr>"
        );
      }).join("");

      const right = defs.map(function (item, i) {
        return '<tr><td class="num">' + letters[i] + ".</td><td>" + esc(item.definition) + "</td></tr>";
      }).join("");

      const keyRows = items.map(function (item, i) {
        const letter = letters[defs.indexOf(item)];
        return '<tr><td class="num">' + (i + 1) + '.</td><td class="box answer">' + letter +
               '</td><td class="term">' + esc(item.word) + "</td></tr>";
      }).join("");

      return {
        instructions: "Write the letter of the correct meaning in the box next to each word.",
        body:
          '<div class="two-col"><table class="match-table">' + left + "</table>" +
          '<table class="match-table defs">' + right + "</table></div>",
        key: '<table class="match-table">' + keyRows + "</table>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "word-search",
    icon: "🔍",
    bonus: "Find two more real words hidden in the grid that are NOT on the list!",
    name: "Word search",
    domain: "Vocabulary",
    description: "Letter grid with the pool's words hidden in eight directions.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Find and circle each word.", "No vocabulary in this selection.");
      const words = rng.sample(pool.vocab, opts.count || 10)
        .map(function (i) { return i.word.toUpperCase().replace(/[^A-Z]/g, ""); })
        .sort(function (a, b) { return b.length - a.length; });

      const size = Math.max(12, Math.min(18, words[0].length + 4));
      const grid = [];
      const used = []; // parallel grid marking placed-word cells, for the key
      for (let r = 0; r < size; r++) {
        grid.push(new Array(size).fill(null));
        used.push(new Array(size).fill(false));
      }

      const dirs = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];
      const placed = [];

      words.forEach(function (word) {
        for (let attempt = 0; attempt < 400; attempt++) {
          const d = rng.pick(dirs);
          const r0 = rng.int(size);
          const c0 = rng.int(size);
          const rEnd = r0 + d[0] * (word.length - 1);
          const cEnd = c0 + d[1] * (word.length - 1);
          if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

          let ok = true;
          for (let i = 0; i < word.length; i++) {
            const cell = grid[r0 + d[0] * i][c0 + d[1] * i];
            if (cell !== null && cell !== word[i]) { ok = false; break; }
          }
          if (!ok) continue;

          for (let i = 0; i < word.length; i++) {
            grid[r0 + d[0] * i][c0 + d[1] * i] = word[i];
            used[r0 + d[0] * i][c0 + d[1] * i] = true;
          }
          placed.push(word);
          return;
        }
        // Could not place it - drop it rather than print a word list
        // containing a word that isn't actually in the grid.
      });

      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === null) grid[r][c] = alphabet[rng.int(26)];
        }
      }

      function renderGrid(showAnswers) {
        return (
          '<table class="ws-grid">' +
          grid.map(function (row, r) {
            return "<tr>" + row.map(function (ch, c) {
              const cls = showAnswers ? (used[r][c] ? "hit" : "miss") : "";
              return '<td class="' + cls + '">' + ch + "</td>";
            }).join("") + "</tr>";
          }).join("") +
          "</table>"
        );
      }

      const list =
        '<div class="ws-words">' +
        placed.slice().sort().map(function (w) { return "<span>" + w + "</span>"; }).join("") +
        "</div>";

      return {
        instructions: "Find and circle each word. Words go across, down and diagonally - forwards and backwards.",
        body: renderGrid(false) + list,
        key: renderGrid(true)
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "crossword",
    icon: "🧩",
    bonus: "Write a new clue for one of the across words.",
    name: "Crossword",
    domain: "Vocabulary",
    description: "Interlocking grid built from the pool, with the definitions as clues.",
    render: function (pool, rng, opts) {
      const usable = pool.vocab.filter(function (v) {
        return /^[a-zA-Z]{3,}$/.test(v.word);
      });
      if (usable.length < 4) {
        return emptyNote("Read each clue and write the word in the grid.",
          "Not enough words of three letters or more in this selection.");
      }

      const entries = rng.sample(usable, Math.min(opts.count || 10, 12)).map(function (v) {
        return { word: v.word.toUpperCase(), clue: v.definition, plain: v.word };
      });

      const cw = buildCrossword(entries, rng, 15);
      if (!cw) return emptyNote("Read each clue and write the word in the grid.", "The grid could not be built.");

      /* A CSS grid, not a table. A table sizes its columns from their content,
         and a crossword's columns are mostly empty cells, so the auto layout
         collapsed them to different widths and the squares came out as
         rectangles of assorted sizes. A fixed grid track is square by
         construction. */
      function renderGrid(showAnswers) {
        let html = '<div class="cw" style="grid-template-columns:repeat(' + cw.cols + ',var(--cw-cell))">';
        for (let r = 0; r < cw.rows; r++) {
          for (let c = 0; c < cw.cols; c++) {
            const ch = cw.grid[r][c];
            if (!ch) { html += '<span class="cw-void"></span>'; continue; }
            const num = cw.numbers[r + "," + c];
            html += '<span class="cw-cell">' +
              (num ? '<span class="cw-num">' + num + "</span>" : "") +
              (showAnswers ? '<span class="cw-letter">' + ch + "</span>" : "") +
              "</span>";
          }
        }
        return html + "</div>";
      }

      const across = cw.placed.filter(function (p) { return !p.down; })
        .sort(function (a, b) { return a.number - b.number; });
      const down = cw.placed.filter(function (p) { return p.down; })
        .sort(function (a, b) { return a.number - b.number; });

      const clueList = function (list, title) {
        if (!list.length) return "";
        return '<div class="cw-clues"><h3>' + title + "</h3><ol>" +
          list.map(function (p) {
            return "<li><b>" + p.number + ".</b> " + esc(p.clue) +
              ' <span class="cw-len">(' + p.word.length + ")</span></li>";
          }).join("") + "</ol></div>";
      };

      const keyList = function (list, title) {
        if (!list.length) return "";
        return '<div class="cw-clues"><h3>' + title + "</h3><ol>" +
          list.map(function (p) {
            return "<li><b>" + p.number + ".</b> <span class='answer'>" + esc(p.word.toLowerCase()) + "</span></li>";
          }).join("") + "</ol></div>";
      };

      return {
        instructions: "Read each clue. Write the word in the grid, one letter in each square.",
        body: '<div class="cw-wrap">' + renderGrid(false) + "</div>" +
              '<div class="cw-columns">' + clueList(across, "Across") + clueList(down, "Down") + "</div>",
        key: '<div class="cw-wrap">' + renderGrid(true) + "</div>" +
             '<div class="cw-columns">' + keyList(across, "Across") + keyList(down, "Down") + "</div>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "sentence-unscramble",
    icon: "🔀",
    bonus: "Write one more sentence of your own using the same pattern.",
    name: "Sentence unscramble",
    domain: "Grammar",
    description: "Target structure scrambled word-by-word, rewritten on a line.",
    render: function (pool, rng, opts) {
      if (!pool.sentences.length) return emptyNote("Put the words in the correct order.", "No sentences in this selection.");
      const picked = stratifiedSample(pool.sentences, opts.count || 6, rng);

      const rows = picked.map(function (item) {
        const clean = item.text.replace(/[.?!]$/, "");
        const words = clean.split(" ");

        // Lowercase the opening word before scrambling, or its capital letter
        // gives the answer away. "I" keeps its capital.
        // LIMITATION: a sentence that genuinely opens on a proper noun
        // ("Friday will be wet") would be wrongly lowercased - mark those with
        // a properNouns field per sentence when this moves to the real schema.
        if (words[0] !== "I") words[0] = words[0].charAt(0).toLowerCase() + words[0].slice(1);

        const tokens = rng.shuffle(words);
        return {
          q:
            '<li class="q-item"><div class="scramble">' +
            tokens.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("<em>/</em>") +
            "</div>" + writeLines(1) + "</li>",
          a: '<li class="q-item"><span class="answer">' + esc(item.text) + "</span></li>"
        };
      });

      return {
        instructions:
          "Put the words in the correct order. Start with a capital letter and end with a full stop. " +
          targetLine(pool),
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  /* The two templates below are the supplement's engine: they take the SAME
     bank of correct sentences and generate error-hunting and forced-choice
     practice from each grammar point's own error rules. Nothing new has to be
     written to get a second and third worksheet on a target. */
  {
    id: "grammar-error-correction",
    icon: "🔧",
    bonus: "Look back at your own writing. Can you find one mistake like these?",
    name: "Find and fix the mistake",
    domain: "Grammar",
    description: "One deliberate error per sentence, built from the target's error rules.",
    render: function (pool, rng, opts) {
      // Only sentences that at least one error rule can actually break.
      const usable = pool.sentences.filter(function (item) {
        return corruptions(item.text, item.point.errorRules, item.wrong).length > 0;
      });
      if (!usable.length) {
        return emptyNote("Each sentence has one mistake. Write it correctly on the line.",
          "None of the sentences in this selection can be broken into an error to find.");
      }
      const picked = stratifiedSample(usable, opts.count || 6, rng);

      // Spread the error TYPES across the sheet too. Left to chance, one rule
      // wins four times out of eight and the child learns to spot that rule
      // rather than to read the sentence.
      const usedLabels = {};

      const rows = picked.map(function (item) {
        const variants = corruptions(item.text, item.point.errorRules, item.wrong);
        const leastUsed = Math.min.apply(null, variants.map(function (v) {
          return usedLabels[v.label] || 0;
        }));
        const fresh = variants.filter(function (v) {
          return (usedLabels[v.label] || 0) === leastUsed;
        });
        const broken = rng.pick(fresh);
        usedLabels[broken.label] = (usedLabels[broken.label] || 0) + 1;

        return {
          q:
            '<li class="q-item"><div class="wrong-sentence">' + esc(broken.text) + "</div>" +
            writeLines(1) + "</li>",
          a:
            '<li class="q-item"><span class="answer">' + esc(item.text) + "</span>" +
            '<span class="err-label">' + esc(broken.label) + "</span></li>"
        };
      });

      return {
        instructions:
          "Each sentence has one mistake. Write it correctly on the line. " + targetLine(pool),
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "grammar-choose-correct",
    icon: "✅",
    bonus: "Choose one wrong sentence. Explain to a partner why it is wrong.",
    name: "Choose the correct sentence",
    domain: "Grammar",
    description: "Three versions of a sentence, two broken by the target's error rules.",
    render: function (pool, rng, opts) {
      // Needs two distinct wrong versions before a sentence can be used.
      const usable = pool.sentences.filter(function (item) {
        return corruptions(item.text, item.point.errorRules, item.wrong).length >= 2;
      });
      if (!usable.length) {
        return emptyNote("Only one sentence in each group is correct. Circle its letter.",
          "No sentence in this selection has two different wrong versions to choose between.");
      }
      const picked = stratifiedSample(usable, opts.count || 5, rng);
      const letters = ["a", "b", "c"];

      const rows = picked.map(function (item) {
        const wrong = rng.sample(corruptions(item.text, item.point.errorRules, item.wrong), 2);
        const options = rng.shuffle([
          { text: item.text, correct: true },
          { text: wrong[0].text, correct: false },
          { text: wrong[1].text, correct: false }
        ]);

        const optionHtml = options.map(function (o, i) {
          return (
            '<div class="option"><span class="option-letter">' + letters[i] + "</span>" +
            "<span>" + esc(o.text) + "</span></div>"
          );
        }).join("");

        let correctLetter = "?";
        options.forEach(function (o, i) { if (o.correct) correctLetter = letters[i]; });

        return {
          q: '<li class="q-item"><div class="options">' + optionHtml + "</div></li>",
          a: '<li class="q-item"><span class="answer">' + correctLetter + ")</span> " + esc(item.text) + "</li>"
        };
      });

      return {
        instructions:
          "Only one sentence in each group is correct. Circle its letter. " + targetLine(pool),
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "grammar-cloze",
    icon: "🧮",
    bonus: "Write one more sentence using any phrase from the word bank.",
    name: "Grammar cloze",
    domain: "Grammar",
    description: "The target structure itself is removed, with a bank of the missing phrases.",
    render: function (pool, rng, opts) {
      const usable = pool.sentences.filter(function (item) { return clozeSpan(item); });
      if (!usable.length) {
        return emptyNote("Write the missing part of each sentence.",
          "The target structure could not be located in any sentence in this selection.");
      }
      const picked = stratifiedSample(usable, opts.count || 7, rng);

      const chunks = [];
      const rows = picked.map(function (item) {
        const chunk = clozeSpan(item);
        chunks.push(chunk);

        // Split on the raw sentence and escape the pieces, rather than
        // regex-replacing inside already-escaped HTML - a sentence containing
        // a quote or ampersand would otherwise fail to match its own target.
        const at = item.text.indexOf(chunk);
        const before = esc(item.text.slice(0, at));
        const after = esc(item.text.slice(at + chunk.length));

        return {
          q: '<li class="q-item">' + before + '<span class="blank wide"></span>' + after + "</li>",
          a: '<li class="q-item">' + before + '<span class="answer">' + esc(chunk) + "</span>" + after + "</li>"
        };
      });

      return {
        instructions:
          "Write the missing part of each sentence. Use the word bank. " + targetLine(pool),
        body: wordBank(rng.shuffle(chunks)) +
              '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  /* Capitals and full stops need no error rules at all - stripping them off a
     correct sentence is always a valid exercise, so this template works on
     any bank, including a brand-new imported one. */
  {
    id: "punctuation-fix",
    icon: "🔠",
    bonus: "Find a sentence in your reading book. Copy it with perfect punctuation.",
    name: "Capitals and full stops",
    domain: "Grammar",
    description: "Sentences stripped of their capital letter and end mark, to be rewritten.",
    render: function (pool, rng, opts) {
      if (!pool.sentences.length) return emptyNote("Rewrite each sentence correctly.", "No sentences in this selection.");
      const picked = stratifiedSample(pool.sentences, opts.count || 6, rng);

      const rows = picked.map(function (item) {
        const stripped = item.text.replace(/[.?!]+$/, "");
        const lowered = stripped.charAt(0).toLowerCase() + stripped.slice(1);
        return {
          q: '<li class="q-item"><div class="wrong-sentence plain-sentence">' + esc(lowered) + "</div>" +
             writeLines(1) + "</li>",
          a: '<li class="q-item"><span class="answer">' + esc(item.text) + "</span></li>"
        };
      });

      return {
        instructions:
          "Each sentence is missing its capital letter and its full stop. Write it correctly on the line.",
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "phonics-sort",
    icon: "👂",
    bonus: "Can you think of one more word for each column? Add it at the bottom.",
    name: "Phonics sound sort",
    domain: "Phonics",
    description: "Mixed word bank sorted into columns by spelling pattern.",
    render: function (pool, rng, opts) {
      if (!pool.phonics) {
        return emptyNote("Write each word in the correct column.",
          "This unit has no phonics pattern. Add one in the bank builder, or choose a unit that has one.");
      }
      const cols = pool.phonics.columns;
      const perCol = opts.count ? Math.max(2, Math.floor(opts.count / cols.length)) : 4;

      const chosen = cols.map(function (col) {
        return { label: col.label, words: rng.sample(col.words, perCol) };
      });

      const bank = rng.shuffle(
        chosen.reduce(function (acc, c) { return acc.concat(c.words); }, [])
      );

      let bodyRows = "";
      for (let r = 0; r < perCol + 1; r++) { // one spare line per column
        bodyRows += "<tr>" + chosen.map(function () { return '<td class="sort-cell"></td>'; }).join("") + "</tr>";
      }
      let keyRows = "";
      for (let r = 0; r < perCol; r++) {
        keyRows += "<tr>" + chosen.map(function (c) {
          return '<td class="sort-cell answer">' + esc(c.words[r] || "") + "</td>";
        }).join("") + "</tr>";
      }

      const head = "<tr>" + chosen.map(function (c) { return "<th>" + esc(c.label) + "</th>"; }).join("") + "</tr>";

      return {
        instructions:
          "Read each word in the word bank. Write it in the correct column. " +
          "<strong>Focus:</strong> " + esc(pool.phonics.focus),
        body: wordBank(bank) + '<table class="sort-table">' + head + bodyRows + "</table>",
        key: '<table class="sort-table">' + head + keyRows + "</table>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "phonics-find-pattern",
    icon: "🔎",
    bonus: "Say each circled word aloud. Can you hear the same sound in all of them?",
    name: "Find the sound",
    domain: "Phonics",
    description: "Pattern words mixed with vocabulary that doesn't contain the pattern.",
    render: function (pool, rng, opts) {
      if (!pool.phonics) {
        return emptyNote("Circle every word with the target sound.",
          "This unit has no phonics pattern. Add one in the bank builder, or choose a unit that has one.");
      }
      const labels = pool.phonics.columns.map(function (c) { return c.label; });
      const patternWords = pool.phonics.columns.reduce(function (acc, c) {
        return acc.concat(c.words);
      }, []);

      // Distractors are real vocabulary the children already know, filtered to
      // words that genuinely do not contain the target spelling - so a circled
      // word is never arguably correct.
      const distractors = pool.vocab.map(function (v) { return v.word; }).filter(function (w) {
        return !labels.some(function (l) { return w.toLowerCase().indexOf(l) !== -1; });
      });

      // A find-the-sound grid needs to be *busy* to be worth doing - scanning
      // eight words is not a search. Aim for ~20 words, half of them targets.
      const half = Math.max(6, Math.min(10, (opts.count || 8) + 2));
      const targets = rng.sample(patternWords, Math.min(half, patternWords.length));
      const others = rng.sample(distractors, Math.min(half, distractors.length));
      const all = rng.shuffle(targets.concat(others));

      const grid = function (asKey) {
        return '<div class="find-grid">' + all.map(function (w) {
          const hit = targets.indexOf(w) !== -1;
          return '<span class="find-word' + (asKey && hit ? " hit" : "") + '">' + esc(w) + "</span>";
        }).join("") + "</div>";
      };

      return {
        instructions:
          "Circle every word that has the target sound in it. " +
          "<strong>Listen for:</strong> " + esc(pool.phonics.focus),
        body: grid(false),
        key: grid(true)
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "phonics-syllables",
    icon: "👏",
    bonus: "Clap your own name. How many beats does it have?",
    name: "Count the syllables",
    domain: "Phonics",
    description: "Clap the beats in each word and write the number in the box.",
    render: function (pool, rng, opts) {
      const source = pool.vocab.map(function (v) { return v.word; })
        .concat(pool.phonics ? pool.phonics.columns.reduce(function (a, c) { return a.concat(c.words); }, []) : []);
      const unique = [];
      const seen = {};
      source.forEach(function (w) { if (!seen[w]) { seen[w] = 1; unique.push(w); } });
      if (!unique.length) return emptyNote("Clap the beats in each word.", "No words in this selection.");

      const words = rng.sample(unique, opts.count || 10);

      const rows = words.map(function (w) {
        return {
          q: '<li class="q-item syl-item"><span class="syl-word">' + esc(w) + '</span><span class="syl-box"></span></li>',
          a: '<li class="q-item syl-item"><span class="syl-word">' + esc(w) +
             '</span><span class="syl-box answer">' + syllables(w) + "</span></li>"
        };
      });

      return {
        instructions: "Say each word aloud and clap the beats. Write how many beats you hear in the box.",
        body: '<ol class="q-list two-up">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<p class="note">Expected answers. Accept a different count if the child can clap and justify it - ' +
             'some words are genuinely said in two ways.</p>' +
             '<ol class="q-list two-up">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-scramble",
    icon: "🔤",
    bonus: "Scramble a word of your own and swap with a partner.",
    name: "Word scramble",
    domain: "Vocabulary",
    description: "Letters jumbled, with the meaning as the clue.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Unscramble the letters.", "No vocabulary in this selection.");
      const items = rng.sample(pool.vocab, opts.count || 8);

      const rows = items.map(function (item) {
        const letters = item.word.split("");
        let mixed = rng.shuffle(letters);
        // A scramble that comes out as the original word is not a puzzle.
        for (let i = 0; i < 12 && mixed.join("") === item.word; i++) mixed = rng.shuffle(letters);

        return {
          q:
            '<li class="q-item"><div class="tile-row">' +
            mixed.map(function (c) { return '<span class="tile">' + esc(c.toUpperCase()) + "</span>"; }).join("") +
            '</div><div class="clue-row"><span class="clue">' + esc(item.definition) + "</span>" +
            '<span class="blank"></span></div></li>',
          a: '<li class="q-item"><span class="answer">' + esc(item.word) + "</span></li>"
        };
      });

      return {
        instructions: "Unscramble the letters to make a word. The clue tells you what it means.",
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-missing-letters",
    icon: "🧱",
    bonus: "Cover the page. Can you still spell three of the words?",
    name: "Missing letters",
    domain: "Vocabulary",
    description: "Roughly 40% of each word removed; spelling practice with a meaning clue.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Fill in the missing letters.", "No vocabulary in this selection.");
      const items = rng.sample(pool.vocab, opts.count || 8);

      const rows = items.map(function (item) {
        const chars = item.word.split("");
        // Never hide the first letter - it gives a foothold for a young speller.
        const hideCount = Math.max(1, Math.round((chars.length - 1) * 0.4));
        const candidates = chars.map(function (_, i) { return i; }).slice(1);
        const hidden = rng.sample(candidates, hideCount);

        const render = function (asKey) {
          return chars.map(function (c, i) {
            if (hidden.indexOf(i) === -1) return '<span class="tile plain">' + esc(c) + "</span>";
            return asKey
              ? '<span class="tile filled">' + esc(c) + "</span>"
              : '<span class="tile blank-tile"></span>';
          }).join("");
        };

        return {
          q:
            '<li class="q-item"><div class="tile-row">' + render(false) + "</div>" +
            '<div class="clue-row"><span class="clue">' + esc(item.definition) + "</span></div></li>",
          a: '<li class="q-item"><div class="tile-row">' + render(true) + "</div></li>"
        };
      });

      return {
        instructions: "Fill in the missing letters. The clue tells you what the word means.",
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-abc-order",
    icon: "🔡",
    bonus: "Add your own name to the list. Where would it go?",
    name: "Alphabetical order",
    domain: "Vocabulary",
    description: "Words listed out of order; rewrite them A-Z.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Write the words in alphabetical order.", "No vocabulary in this selection.");
      const words = rng.sample(pool.vocab, opts.count || 8).map(function (i) { return i.word; });
      const jumbled = rng.shuffle(words);
      const sorted = words.slice().sort();

      let lines = "";
      for (let i = 0; i < sorted.length; i++) {
        lines += '<li class="q-item">' + writeLines(1) + "</li>";
      }

      return {
        instructions: "Write the words from the word bank in alphabetical order.",
        body: wordBank(jumbled) + '<ol class="q-list two-up">' + lines + "</ol>",
        key:
          '<ol class="q-list two-up">' +
          sorted.map(function (w) {
            return '<li class="q-item"><span class="answer">' + esc(w) + "</span></li>";
          }).join("") +
          "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-odd-one-out",
    icon: "🚫",
    bonus: "Make your own group of four for a partner to solve.",
    name: "Odd one out",
    domain: "Vocabulary",
    description: "Groups of four where three share a meaning category.",
    render: function (pool, rng, opts) {
      const byCat = {};
      pool.vocab.forEach(function (v) { (byCat[v.cat] = byCat[v.cat] || []).push(v); });
      const cats = Object.keys(byCat);
      const bigCats = rng.shuffle(cats.filter(function (c) { return byCat[c].length >= 3; }));

      if (!bigCats.length || cats.length < 2) {
        return emptyNote("Circle the word that does not belong.",
          "This selection needs one meaning group of three words and a second group to draw the odd word from. Widen the recycling window.");
      }

      const remaining = {};
      bigCats.forEach(function (c) { remaining[c] = rng.shuffle(byCat[c].slice()); });

      const want = Math.max(3, Math.min(6, Math.round((opts.count || 8) / 2)));
      const letters = ["a", "b", "c", "d"];
      const groups = [];

      for (let g = 0; g < want; g++) {
        const cat = bigCats[g % bigCats.length];
        if (remaining[cat].length < 3) remaining[cat] = rng.shuffle(byCat[cat].slice());
        const three = remaining[cat].splice(0, 3);
        const otherCats = cats.filter(function (c) { return c !== cat; });
        if (!otherCats.length) break;
        const odd = rng.pick(byCat[rng.pick(otherCats)]);
        groups.push({ four: rng.shuffle(three.concat([odd])), odd: odd, cat: cat });
      }

      const rows = groups.map(function (grp) {
        const cells = grp.four.map(function (v, i) {
          return '<span class="odd-cell"><span class="option-letter">' + letters[i] + "</span>" +
                 esc(v.word) + "</span>";
        }).join("");
        return {
          q: '<li class="q-item"><div class="odd-row">' + cells + "</div></li>",
          a:
            '<li class="q-item"><span class="answer">' + esc(grp.odd.word) + "</span>" +
            '<span class="err-label">the others are ' + esc(grp.cat) + "</span></li>"
        };
      });

      return {
        instructions: "Three words in each row go together. Circle the one that does not belong.",
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-definition-write",
    icon: "💬",
    bonus: "Which word was hardest to explain? Draw it instead.",
    name: "Write the meaning",
    domain: "Vocabulary",
    description: "Word given, child writes what it means in their own words.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Write what each word means.", "No vocabulary in this selection.");
      const items = rng.sample(pool.vocab, opts.count || 6);

      const rows = items.map(function (item) {
        return {
          q: '<li class="q-item"><div class="prompt-word">' + esc(item.word) +
             ' <span class="pos">(' + esc(item.pos) + ")</span></div>" + writeLines(1) + "</li>",
          a: '<li class="q-item"><b>' + esc(item.word) + '</b> &ndash; <span class="answer">' +
             esc(item.definition) + "</span></li>"
        };
      });

      return {
        instructions: "Write what each word means. Use your own words - a full sentence is not needed.",
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<p class="note">Accept any answer with the same meaning. These are the bank definitions.</p>' +
             '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "sentence-writing",
    icon: "✍️",
    bonus: "Read your best sentence to a partner.",
    name: "Use it in a sentence",
    domain: "Writing",
    description: "Word and meaning given; child writes an original sentence on ruled lines.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Write a sentence for each word.", "No vocabulary in this selection.");
      const items = rng.sample(pool.vocab, opts.count || 5);

      const rows = items.map(function (item) {
        return {
          q: '<li class="q-item"><div class="prompt-word">' + esc(item.word) +
             '<span class="clue">' + esc(item.definition) + "</span></div>" + writeLines(2) + "</li>",
          a: '<li class="q-item"><b>' + esc(item.word) + "</b> &ndash; e.g. <span class='answer'>" +
             esc(item.example) + "</span></li>"
        };
      });

      return {
        instructions:
          "Write your own sentence for each word. Start with a capital letter and end with a full stop.",
        body: '<ol class="q-list spaced">' + rows.map(function (r) { return r.q; }).join("") + "</ol>",
        key: '<p class="note">Any sentence that uses the word correctly is right. These are examples only.</p>' +
             '<ol class="q-list spaced-tight">' + rows.map(function (r) { return r.a; }).join("") + "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  /* Handwriting is the one template where the LINE is the exercise, so it
     leans hardest on the page's line setting: on handwriting rules a child
     gets ascender, midline and baseline to aim at, which is the whole point
     of the setting existing. */
  {
    id: "handwriting-copy",
    icon: "🖊️",
    bonus: "Choose your neatest word. Put a star next to it.",
    name: "Handwriting practice",
    domain: "Handwriting",
    description: "Model word to trace, then ruled lines to copy it. Best on handwriting rules.",
    render: function (pool, rng, opts) {
      const source = pool.vocab.map(function (v) { return v.word; })
        .concat(pool.phonics ? pool.phonics.columns.reduce(function (a, c) { return a.concat(c.words); }, []) : []);
      const unique = [];
      const seen = {};
      source.forEach(function (w) { if (!seen[w]) { seen[w] = 1; unique.push(w); } });
      if (!unique.length) return emptyNote("Trace each word, then write it yourself.", "No words in this selection.");

      // Fewer items than other sheets: each one takes three ruled lines.
      const words = rng.sample(unique, Math.max(2, Math.min(opts.count || 6, 8)));

      const rows = words.map(function (w) {
        return '<li class="q-item hw-item">' +
          '<div class="hw-model">' + esc(w) + "</div>" +
          writeLines(1, w) +   // first line: trace over the grey word
          writeLines(2) +      // then write it unaided
          "</li>";
      }).join("");

      return {
        instructions:
          "Trace the grey word on the first line. Then write it yourself on the next two lines. " +
          "Start every letter at the top and sit it on the bottom line.",
        body: '<ol class="q-list hw-list">' + rows + "</ol>",
        key: '<p class="note">Teacher copy. Check letter formation, size and spacing rather than spelling:</p>' +
             '<div class="ws-words">' + words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") + "</div>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "spelling-test",
    icon: "🎧",
    bonus: "Tick the words you found tricky. Practise those three at home.",
    name: "Spelling test",
    domain: "Writing",
    description: "Blank numbered lines for dictation; the key is the teacher's read-aloud list.",
    render: function (pool, rng, opts) {
      if (!pool.vocab.length) return emptyNote("Listen, then write each word.", "No vocabulary in this selection.");
      const words = rng.sample(pool.vocab, Math.max(2, opts.count || 10))
        .map(function (i) { return i.word; });

      let lines = "";
      for (let i = 0; i < words.length; i++) {
        lines += '<li class="q-item">' + writeLines(1) + "</li>";
      }

      return {
        instructions: "Your teacher will say each word. Listen carefully, then write it on the line.",
        body: '<ol class="q-list spaced">' + lines + "</ol>",
        key:
          '<p class="note">Read these aloud in order. Say the word, use it in a sentence, say it again.</p>' +
          '<ol class="q-list two-up">' +
          words.map(function (w) {
            return '<li class="q-item"><span class="answer">' + esc(w) + "</span></li>";
          }).join("") +
          "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "dictation-sentences",
    icon: "📣",
    bonus: "Check your own work. Did every sentence get a capital and a full stop?",
    name: "Sentence dictation",
    domain: "Writing",
    description: "Teacher reads whole sentences from the bank; child writes them on ruled lines.",
    render: function (pool, rng, opts) {
      if (!pool.sentences.length) return emptyNote("Listen, then write each sentence.", "No sentences in this selection.");
      const picked = stratifiedSample(pool.sentences, Math.max(2, Math.min(opts.count || 5, 8)), rng);

      let body = '<ol class="q-list spaced">';
      picked.forEach(function () { body += '<li class="q-item">' + writeLines(2) + "</li>"; });
      body += "</ol>";

      return {
        instructions:
          "Your teacher will read each sentence twice. Listen, then write it on the lines. " +
          "Remember your capital letter and your full stop.",
        body: body,
        key:
          '<p class="note">Read each sentence twice at normal speed, then once more at the end for checking.</p>' +
          '<ol class="q-list spaced-tight">' +
          picked.map(function (item) {
            return '<li class="q-item"><span class="answer">' + esc(item.text) + "</span></li>";
          }).join("") +
          "</ol>"
      };
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vocab-draw",
    icon: "🎨",
    bonus: "Label one part of each picture.",
    name: "Read and draw",
    domain: "Writing",
    description: "Sentence in a box with a frame underneath to draw what it says.",
    render: function (pool, rng, opts) {
      const drawable = pool.vocab.filter(function (v) { return v.example; });
      if (!drawable.length) {
        return emptyNote("Read each sentence and draw it.",
          "None of the words in this selection have an example sentence to draw.");
      }
      // Four or six boxes fill a page; more than that and each frame is too
      // small for a child to draw in.
      const n = Math.max(2, Math.min(opts.count || 4, 6));
      const items = rng.sample(drawable, n);

      const boxes = items.map(function (item) {
        return '<div class="draw-box"><div class="draw-caption">' + esc(item.example) + "</div>" +
               '<div class="draw-frame"></div></div>';
      }).join("");

      return {
        instructions: "Read each sentence. Draw a picture in the box to show what it means.",
        body: '<div class="draw-grid">' + boxes + "</div>",
        key: '<p class="note">Teacher copy. Look for the target word understood in the picture:</p>' +
             '<ol class="q-list spaced-tight">' +
             items.map(function (i) {
               return '<li class="q-item"><b>' + esc(i.word) + "</b> &ndash; " + esc(i.example) + "</li>";
             }).join("") + "</ol>"
      };
    }
  }
];
