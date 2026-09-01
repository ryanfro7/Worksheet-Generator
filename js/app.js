/* The shell: wires the controls to the templates and renders sheets.
 *
 * Deliberately no framework and no build step - this exists to look at
 * printed output. The parts worth keeping are data.js (the schema),
 * select.js (the query) and templates.js (the renderers); everything here is
 * plumbing around them.
 *
 * Three things are persisted, and they are deliberately separate:
 *   settings - how you like your sheets. Small, changes constantly.
 *   course   - the material itself, including anything imported or generated.
 *              Without this, everything the bank builder produced died on
 *              reload, which made the whole feature a demo rather than a tool.
 *   presets  - named settings snapshots, for "my Monday phonics set".
 */

const SETTINGS_KEY = "kke-ws-settings-v2";
const COURSE_KEY = "kke-ws-course-v2";
const PRESETS_KEY = "kke-ws-presets-v2";

/* The built-in course, captured before anything is restored over the top of
   it, so "reset to built-in" has something true to go back to. */
const PRISTINE_COURSE = JSON.parse(JSON.stringify({
  school: COURSE.school, course: COURSE.course, levels: COURSE.levels
}));

const state = {
  level: 3,
  unitId: null,
  templates: ["vocab-gapfill", "grammar-error-correction"],
  counts: {},          // per-template overrides, keyed by template id
  count: 8,
  seed: "3B-monday",
  showKeys: true,
  keyOrder: "end",     // "end" | "after"
  recycle: 0,          // 0 = this unit only | 1, 2 = also the last n units | "all"
  maxDifficulty: 3,

  font: "friendly",
  lineStyle: "solid",  // solid | hand | dotted
  lineSize: "md",
  textSize: "md",
  ink: "colour",
  paper: "a4",

  showNames: true,
  showBonus: true,
  showStars: true,
  showSeed: true,
  fitPage: true,      // trim a worksheet's items until it fits one page
  note: "",
  themes: {},        // per-skill colour overrides, keyed by domain

  zoom: 60,
  // Set once the teacher has touched a look control, so switching level stops
  // overwriting their choices with the level's house style.
  pinnedLook: false
};

function el(id) { return document.getElementById(id); }

/* ---------------------------------------------------------------- */
/* Storage                                                           */
/* ---------------------------------------------------------------- */

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (saved) Object.assign(state, saved);
  } catch (e) { /* private window, blocked storage - just use the defaults */ }
}

function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state)); }
  catch (e) { /* non-fatal */ }
}

function loadCourse() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(COURSE_KEY) || "null"); }
  catch (e) { return; }
  if (!saved) return;
  const res = importCourse(COURSE, saved);
  if (res.fatal) {
    // A corrupt saved course must not brick the app on every load.
    try { localStorage.removeItem(COURSE_KEY); } catch (e) { /* ignore */ }
  }
}

function saveCourse() {
  try { localStorage.setItem(COURSE_KEY, JSON.stringify(exportCourse(COURSE))); return true; }
  catch (e) {
    toast("Could not save the bank - browser storage is full or blocked.", true);
    return false;
  }
}

function loadPresets() {
  try { return JSON.parse(localStorage.getItem(PRESETS_KEY) || "{}") || {}; }
  catch (e) { return {}; }
}

function savePresets(p) {
  try { localStorage.setItem(PRESETS_KEY, JSON.stringify(p)); } catch (e) { /* non-fatal */ }
}

/* A worksheet's full identity fits in a URL, which is how a teacher shares or
   re-prints a set later. */
const URL_KEYS = {
  level: "lvl", unitId: "unit", seed: "seed", count: "count", recycle: "recycle",
  maxDifficulty: "diff", font: "font", lineStyle: "line", lineSize: "lsize",
  textSize: "tsize", ink: "ink", paper: "paper", keyOrder: "keys2", note: "note"
};

function applyUrlOverrides() {
  const p = new URLSearchParams(location.search);
  if (!p.toString()) return;

  Object.keys(URL_KEYS).forEach(function (k) {
    const v = p.get(URL_KEYS[k]);
    if (v === null) return;
    if (k === "count" || k === "maxDifficulty" || k === "level") {
      // Bridge is level 0, and `+v || state[k]` throws away a legitimate zero,
      // which made Bridge unreachable from a shared link or a batch render.
      const n = Number(v);
      state[k] = isFinite(n) ? n : state[k];
    }
    else if (k === "recycle") state[k] = v === "all" ? "all" : +v;
    else state[k] = v;
  });

  if (p.get("t")) state.templates = p.get("t").split(",").filter(Boolean);
  if (p.get("keys") !== null) state.showKeys = p.get("keys") !== "0";
  ["showNames", "showBonus", "showStars", "showSeed", "fitPage"].forEach(function (k) {
    const v = p.get(k.toLowerCase());
    if (v !== null) state[k] = v !== "0";
  });
  if (p.get("n")) {
    // per-template counts, as "id:6,id2:10"
    p.get("n").split(",").forEach(function (pair) {
      const bits = pair.split(":");
      if (bits.length === 2 && +bits[1]) state.counts[bits[0]] = +bits[1];
    });
  }
  state.pinnedLook = true; // a shared link is an explicit choice
}

function shareUrl() {
  const p = new URLSearchParams();
  Object.keys(URL_KEYS).forEach(function (k) {
    if (state[k] !== "" && state[k] !== null && state[k] !== undefined) p.set(URL_KEYS[k], state[k]);
  });
  p.set("t", state.templates.join(","));
  p.set("keys", state.showKeys ? "1" : "0");
  ["showNames", "showBonus", "showStars", "showSeed", "fitPage"].forEach(function (k) {
    p.set(k.toLowerCase(), state[k] ? "1" : "0");
  });
  const counts = Object.keys(state.counts)
    .filter(function (k) { return state.counts[k]; })
    .map(function (k) { return k + ":" + state.counts[k]; });
  if (counts.length) p.set("n", counts.join(","));
  return location.origin + location.pathname + "?" + p.toString();
}

/* ---------------------------------------------------------------- */
/* Current selection                                                 */
/* ---------------------------------------------------------------- */

function currentUnit() {
  const found = CURRICULUM.units.filter(function (u) { return u.id === state.unitId; })[0];
  if (found) return found;
  // A generated unit lives only in this browser. After a reset, or after
  // switching level, the saved unit id can point at something that no longer
  // exists here - fall back rather than crashing on an undefined unit.
  state.unitId = CURRICULUM.units.length ? CURRICULUM.units[0].id : null;
  return CURRICULUM.units[0] || null;
}

function currentPool() {
  const unit = currentUnit();
  return buildPool(CURRICULUM, {
    focusUnit: unit ? unit.number : 1,
    recycle: state.recycle,
    maxDifficulty: state.maxDifficulty
  });
}

function countFor(tplId) {
  return state.counts[tplId] || state.count;
}

/* ---------------------------------------------------------------- */
/* One sheet                                                         */
/* ---------------------------------------------------------------- */

function sheet(opts) {
  const nameFields = state.showNames
    ? '<div class="meta">' +
        '<span class="pill">Name <i></i></span>' +
        '<span class="pill">Class <i class="short"></i></span>' +
        '<span class="pill">Date <i class="short"></i></span>' +
      "</div>"
    : "";

  const stars = state.showStars
    ? '<div class="stars">' +
        '<span class="stars-label">How did you do?</span>' +
        '<span class="star">&#9734;</span><span class="star">&#9734;</span><span class="star">&#9734;</span>' +
        '<span class="stars-hint">colour a star</span>' +
      "</div>"
    : "";

  const footRight =
    (state.showSeed ? '<span class="seed">seed: ' + esc(state.seed) + "</span>" : "") +
    (state.note ? '<span class="note-text">' + esc(state.note) + "</span>" : "");

  return (
    '<section class="sheet theme-' + opts.theme + (opts.isKey ? " is-key" : "") + '">' +
      '<div class="sheet-inner">' +
        '<header class="sheet-head">' +
          '<div class="head-main">' +
            '<span class="head-icon">' + opts.unitIcon + "</span>" +
            '<span class="head-text">' +
              "<b>Unit " + opts.unitNumber + " &middot; " + esc(opts.unitTitle) + "</b>" +
              "<i>" + esc(CURRICULUM.school) + " &middot; " + esc(CURRICULUM.course) +
                " &middot; " + esc(CURRICULUM.label || ("Level " + CURRICULUM.level)) +
                (CURRICULUM.levelName ? " " + esc(CURRICULUM.levelName) : "") +
                (opts.scope ? ' &middot; <span class="scope">' + esc(opts.scope) + "</span>" : "") +
              "</i>" +
            "</span>" +
          "</div>" +
          (opts.isKey ? '<div class="key-flag">Answer Key</div>' : nameFields) +
        "</header>" +

        '<div class="title-row">' +
          '<span class="title-icon">' + opts.icon + "</span>" +
          "<h1>" + esc(opts.name) + "</h1>" +
          '<span class="domain-chip">' + esc(opts.domain) + "</span>" +
        "</div>" +

        '<p class="instructions"><span class="ins-icon">&#128072;</span><span>' + opts.instructions + "</span></p>" +

        '<div class="sheet-body">' + opts.body + "</div>" +

        // Fills the dead space at the foot of the page and gives early
        // finishers something to do while the rest of the class catches up.
        (opts.isKey || !opts.bonus || !state.showBonus
          ? ""
          : '<div class="bonus"><span class="bonus-label">&#11088; Fast finisher</span>' +
            "<span>" + esc(opts.bonus) + "</span></div>") +

        '<footer class="sheet-foot">' +
          (opts.isKey ? '<div class="stars key-note">Teacher copy &mdash; do not hand out</div>' : stars) +
          '<div class="foot-meta">' +
            "<span>" + opts.unitIcon + " " + esc(opts.footer) + "</span>" +
            "<span>" + footRight + "</span>" +
          "</div>" +
        "</footer>" +
      "</div>" +
    "</section>"
  );
}

/* ---------------------------------------------------------------- */
/* Render                                                            */
/* ---------------------------------------------------------------- */

function pageClasses() {
  return [
    "pages",
    "font-" + state.font,
    "line-" + state.lineStyle,
    "linesize-" + state.lineSize,
    "text-" + state.textSize,
    "ink-" + state.ink,
    "paper-" + state.paper
  ].join(" ");
}

function applyPageRule() {
  const rule = state.paper === "letter"
    ? "@page { size: Letter portrait; margin: 0; }"
    : "@page { size: A4 portrait; margin: 0; }";
  const node = el("page-rule");
  if (node && node.textContent !== rule) node.textContent = rule;
}

function render() {
  const out = el("output");
  applyPageRule();
  applyThemeRule();
  out.className = pageClasses();
  out.style.setProperty("--zoom", state.zoom / 100);

  const unit = currentUnit();
  if (!unit) {
    out.innerHTML = '<p class="empty">This level has no units yet. Add one in the Bank tab.</p>';
    updatePoolReadout(null);
    el("sheet-count").textContent = "";
    return;
  }

  const pool = currentPool();
  updatePoolReadout(pool);

  const chosen = TEMPLATES.filter(function (t) { return state.templates.indexOf(t.id) !== -1; });
  if (!chosen.length) {
    out.innerHTML = '<p class="empty">Choose at least one worksheet type.</p>';
    el("sheet-count").textContent = "";
    return;
  }

  const scope = pool.isCumulative
    ? "recycling units " + pool.fromUnit + "–" + pool.focusUnit
    : "";

  /* Build one worksheet at a given item count. Each template gets its own RNG
     stream, derived from the shared seed + the template id, so ticking a new
     template on does not reshuffle the sheets already on screen - and re-rolling
     the same template at a lower count is deterministic too. */
  const build = function (tpl, count, isKey) {
    const rng = makeRng(seedFromString(state.seed + ":" + unit.id + ":" + tpl.id));
    let result;
    try {
      result = tpl.render(pool, rng, { count: count });
    } catch (e) {
      // One broken template must not blank the whole run.
      result = {
        instructions: "This worksheet could not be built.",
        body: '<p class="note big-note">' + esc(tpl.name) + " failed to render: " + esc(e.message) + "</p>",
        key: '<p class="note">—</p>'
      };
    }
    return sheet({
      name: tpl.name,
      icon: tpl.icon,
      domain: tpl.domain,
      theme: tpl.domain.toLowerCase(),
      unitNumber: unit.number,
      unitTitle: unit.title,
      unitIcon: unit.icon,
      bonus: tpl.bonus,
      scope: scope,
      instructions: result.instructions,
      footer: unit.bigQuestion || CURRICULUM.course,
      body: isKey ? result.key : result.body,
      isKey: isKey
    });
  };

  const plan = chosen.map(function (tpl) {
    return { tpl: tpl, count: countFor(tpl.id), asked: countFor(tpl.id) };
  });

  // Worksheets first, so each one can be measured against the paper on its own.
  out.innerHTML = plan.map(function (p) { return build(p.tpl, p.count, false); }).join("");

  /* Fit to the page.
   *
   * How many items fit is not a property of the template or of the count - it
   * depends on the line height, the text size, the paper and, for imported
   * material, how long the sentences happen to be. Any fixed number is wrong
   * for some combination of those, which is why the level defaults alone left
   * a quarter of all worksheets spilling a second page. So measure the real
   * rendered height and step the count down until it fits. */
  if (state.fitPage) {
    plan.forEach(function (p, i) {
      let guard = 0;
      while (guard++ < 16 && p.count > 2 && overflows(out.children[i])) {
        p.count--;
        out.children[i].outerHTML = build(p.tpl, p.count, false);
      }
    });
  }

  if (state.showKeys) {
    // Keys follow the count their worksheet settled on, or they would list
    // answers to questions that are not on the sheet.
    const keys = plan.map(function (p) { return build(p.tpl, p.count, true); });
    if (state.keyOrder === "after") {
      // Walk backwards so the indices of the sheets still to come don't shift.
      for (let i = plan.length - 1; i >= 0; i--) {
        out.children[i].insertAdjacentHTML("afterend", keys[i]);
      }
    } else {
      out.insertAdjacentHTML("beforeend", keys.join(""));
    }
  }

  const total = plan.length * (state.showKeys ? 2 : 1);
  const trimmed = plan.filter(function (p) { return p.count < p.asked; });
  el("sheet-count").textContent =
    total + (total === 1 ? " page" : " pages") +
    (trimmed.length
      ? " · " + trimmed.length + " trimmed to fit (" +
        trimmed.map(function (p) { return p.asked + "→" + p.count; }).join(", ") + ")"
      : "");

  flagOverflow();
}

/* True when this sheet's content is taller than the paper it is printed on. */
function overflows(sheetNode) {
  if (!sheetNode) return false;
  const inner = sheetNode.querySelector(".sheet-inner");
  if (!inner) return false;
  // min-height is the paper height; both readings are in the same units and
  // are scaled identically by the preview zoom, so they stay comparable.
  const paper = parseFloat(getComputedStyle(inner).minHeight) || 0;
  return paper > 0 && inner.offsetHeight > paper + 2;
}

/* Anything still too tall after the fitting pass - a key with long answers, or
   a worksheet already down to its minimum - gets flagged on screen. The layout
   lets it spill rather than clipping it, because losing a child's questions
   would be worse than an extra page, so the warning is how it gets said. */
function flagOverflow() {
  Array.prototype.forEach.call(document.querySelectorAll(".sheet"), function (s) {
    s.classList.toggle("overflowing", overflows(s));
  });
}

/* Shows what the current query actually selected. Without this the recycling
   controls feel like they do nothing - the pool is the whole point. */
function updatePoolReadout(pool) {
  const node = el("pool");
  if (!pool) { node.innerHTML = "<b>Nothing selected.</b>"; return; }
  node.innerHTML =
    "<b>" + pool.vocab.length + "</b> words &middot; " +
    "<b>" + pool.sentences.length + "</b> sentences &middot; " +
    "<b>" + pool.grammarPoints.length + "</b> grammar " +
    (pool.grammarPoints.length === 1 ? "target" : "targets") +
    (pool.phonics
      ? " &middot; phonics: " + esc(pool.phonics.columns.map(function (c) { return c.label; }).join(" / ")) +
        (pool.phonicsIsBorrowed ? " <i>(from unit " + pool.phonics.unit + ")</i>" : "")
      : ' &middot; <i class="warnish">no phonics in this unit</i>');
}

/* ---------------------------------------------------------------- */
/* Controls                                                          */
/* ---------------------------------------------------------------- */

function fill(select, items, value) {
  select.innerHTML = items.map(function (o) {
    return '<option value="' + esc(o.value) + '">' + esc(o.label) + "</option>";
  }).join("");
  if (value !== undefined && value !== null) select.value = String(value);
}

function buildTemplateList() {
  const q = (el("tpl-search").value || "").toLowerCase().trim();
  const list = TEMPLATES.filter(function (t) {
    if (!q) return true;
    return (t.name + " " + t.domain + " " + t.description).toLowerCase().indexOf(q) !== -1;
  });

  el("tpl-count").textContent = state.templates.length + " selected";

  el("templates").innerHTML = list.map(function (t) {
    const on = state.templates.indexOf(t.id) !== -1;
    return (
      '<label class="tpl' + (on ? " on" : "") + '" data-domain="' + esc(t.domain) + '">' +
        '<input type="checkbox" value="' + t.id + '"' + (on ? " checked" : "") + ">" +
        '<span class="tpl-name">' + esc(t.icon) + " " + esc(t.name) +
          "<em>" + esc(t.domain) + "</em></span>" +
        '<span class="tpl-desc">' + esc(t.description) + "</span>" +
        (on
          ? '<span class="tpl-count">items <input type="number" min="2" max="24" step="1" ' +
            'data-count-for="' + t.id + '" value="' + countFor(t.id) + '"></span>'
          : "") +
      "</label>"
    );
  }).join("") || '<p class="hint tight">Nothing matches that filter.</p>';

  Array.prototype.forEach.call(document.querySelectorAll("#templates input[type=checkbox]"), function (box) {
    box.onchange = function () {
      const id = this.value;
      const at = state.templates.indexOf(id);
      if (this.checked && at === -1) state.templates.push(id);
      else if (!this.checked && at !== -1) state.templates.splice(at, 1);
      buildTemplateList();
      commit();
    };
  });

  Array.prototype.forEach.call(document.querySelectorAll("#templates input[data-count-for]"), function (input) {
    // Stop a click on the number box from toggling the surrounding label.
    input.onclick = function (e) { e.preventDefault(); e.stopPropagation(); };
    input.onchange = function (e) {
      e.stopPropagation();
      const id = this.getAttribute("data-count-for");
      const v = Math.max(2, Math.min(24, +this.value || state.count));
      if (v === state.count) delete state.counts[id]; else state.counts[id] = v;
      commit();
    };
  });
}

function buildControls() {
  fill(el("level"), COURSE.levels.map(function (l) {
    return { value: l.level, label: (l.label || ("Level " + l.level)) + " – " + l.name + (l.ages ? " (" + l.ages + ")" : "") };
  }), state.level);

  el("level").onchange = function () {
    state.level = +this.value;
    useLevel(state.level);
    state.unitId = CURRICULUM.units.length ? CURRICULUM.units[0].id : null;
    applyLevelDefaults(false);
    buildControls();
    buildAuthoringControls();
    commit();
  };

  fill(el("unit"), CURRICULUM.units.map(function (u) {
    return { value: u.id, label: "Unit " + u.number + " – " + u.title };
  }), state.unitId);
  const unit = currentUnit();
  if (unit) el("unit").value = unit.id;
  el("unit").onchange = function () { state.unitId = this.value; commit(); };

  el("brand-sub").textContent = CURRICULUM.school + " · " + CURRICULUM.course;

  buildTemplateList();
  el("tpl-search").oninput = buildTemplateList;

  Array.prototype.forEach.call(document.querySelectorAll(".tpl-tools .mini"), function (btn) {
    btn.onclick = function () {
      const pick = this.getAttribute("data-pick");
      if (pick === "all") state.templates = TEMPLATES.map(function (t) { return t.id; });
      else if (pick === "none") state.templates = [];
      else {
        state.templates = TEMPLATES.filter(function (t) { return t.domain === pick; })
          .map(function (t) { return t.id; });
      }
      buildTemplateList();
      commit();
    };
  });

  const bind = function (id, key, transform) {
    const node = el(id);
    if (!node) return;
    node.value = String(state[key]);
    node.onchange = function () {
      state[key] = transform ? transform(this.value) : this.value;
      commit();
    };
  };

  bind("recycle", "recycle", function (v) { return v === "all" ? "all" : +v; });
  bind("difficulty", "maxDifficulty", function (v) { state.pinnedLook = true; return +v; });
  bind("count", "count", function (v) {
    state.pinnedLook = true;
    return Math.max(2, Math.min(24, +v || 8));
  });
  bind("seed", "seed", function (v) { return v || "1"; });
  bind("keyOrder", "keyOrder");
  bind("font", "font");
  bind("lineSize", "lineSize", function (v) { state.pinnedLook = true; return v; });
  bind("textSize", "textSize", function (v) { state.pinnedLook = true; return v; });
  bind("ink", "ink");
  bind("paper", "paper");
  bind("note", "note");

  // Line style is a radio group, because it is the setting most worth making
  // visible at a glance - each option shows a preview of the actual rule.
  Array.prototype.forEach.call(document.querySelectorAll('input[name="lineStyle"]'), function (radio) {
    radio.checked = radio.value === state.lineStyle;
    radio.onchange = function () {
      if (!this.checked) return;
      state.lineStyle = this.value;
      state.pinnedLook = true;
      commit();
    };
  });

  const checks = ["showKeys", "showNames", "showBonus", "showStars", "showSeed", "fitPage"];
  checks.forEach(function (k) {
    const node = el(k);
    if (!node) return;
    node.checked = !!state[k];
    node.onchange = function () {
      state[k] = this.checked;
      if (k === "showKeys") el("keyorder-field").hidden = !this.checked;
      commit();
    };
  });
  // Where the keys go is meaningless when there are no keys.
  el("keyorder-field").hidden = !state.showKeys;

  el("count").value = state.count;
  el("keyOrder").value = state.keyOrder;

  el("reseed").onclick = function () {
    state.seed = Math.random().toString(36).slice(2, 8);
    el("seed").value = state.seed;
    commit();
  };

  el("print").onclick = function () { window.print(); };

  el("share").onclick = function () {
    copyText(shareUrl(), this, "Copy link");
  };

  const zoom = el("zoom");
  zoom.value = state.zoom;
  el("zoom-out").textContent = state.zoom + "%";
  zoom.oninput = function () {
    state.zoom = +this.value;
    el("zoom-out").textContent = state.zoom + "%";
    el("output").style.setProperty("--zoom", state.zoom / 100);
  };
  zoom.onchange = saveSettings;

  buildHouseStyleButton();
  buildCustomControls();
  buildPresetControls();
  buildTabs();
}

/* "Use this level's house style" - the escape hatch for the fact that
   changing a look setting pins it. Without this there would be no way back to
   the level defaults once you had touched anything. */
function buildHouseStyleButton() {
  let btn = el("house-style");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "house-style";
    btn.type = "button";
    btn.className = "secondary";
    el("tab-look").appendChild(btn);
  }
  const L = levelByNumber(state.level);
  btn.textContent = "Use the " + (L.label || ("Level " + L.level)) + " house style";
  btn.title = "Line style, size, text size, item count and difficulty for " + L.name;
  btn.onclick = function () {
    applyLevelDefaults(true);
    buildControls();
    commit();
    toast("Applied the " + (L.label || ("Level " + L.level)) + " house style.");
  };
}

function applyLevelDefaults(force) {
  const d = (levelByNumber(state.level) || {}).defaults;
  if (!d) return;
  if (state.pinnedLook && !force) return;
  if (d.count) state.count = d.count;
  if (d.lineStyle) state.lineStyle = d.lineStyle;
  if (d.lineSize) state.lineSize = d.lineSize;
  if (d.textSize) state.textSize = d.textSize;
  if (d.maxDifficulty) state.maxDifficulty = d.maxDifficulty;
  if (force) state.pinnedLook = false;
}

const TABS = ["build", "look", "custom", "bank"];

function buildTabs() {
  Array.prototype.forEach.call(document.querySelectorAll("#tabs button"), function (btn) {
    btn.onclick = function () {
      const name = this.getAttribute("data-tab");
      Array.prototype.forEach.call(document.querySelectorAll("#tabs button"), function (b) {
        b.classList.toggle("on", b === btn);
      });
      TABS.forEach(function (t) {
        el("tab-" + t).classList.toggle("on", t === name);
      });
    };
  });
}

/* ---------------------------------------------------------------- */
/* Customisation                                                     */
/* ---------------------------------------------------------------- */
/* Everything a school would want to change about how the sheets look and
   what they are called, without editing a source file: the branding on
   every header, the name and house style of a level, the title of a unit,
   and the colour each skill is printed in. Branding, level and unit edits
   live in COURSE, so they travel with an exported course file; the colours
   are a local preference and live in settings. */

const DOMAINS = ["Vocabulary", "Grammar", "Phonics", "Writing", "Handwriting"];

const DEFAULT_THEME_COLOURS = {
  vocabulary: "#0d7d74",
  grammar: "#6d4bc7",
  phonics: "#d2541b",
  writing: "#1d4ed8",
  handwriting: "#b02a6b"
};

/* One picked colour has to produce three: the solid colour, a lighter partner
   for the header gradient, and a very pale tint for the filled panels. Doing
   that in HSL keeps the hue exactly and only moves lightness, so any colour a
   school picks stays recognisably itself. */
function hexToHsl(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}

function hslToHex(h, s, l) {
  const f = function (p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  let r, g, b;
  if (s === 0) { r = g = b = l; }
  else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3);
  }
  const hx = function (v) { return ("0" + Math.round(v * 255).toString(16)).slice(-2); };
  return "#" + hx(r) + hx(g) + hx(b);
}

function themeVars(hex) {
  const hsl = hexToHsl(hex);
  if (!hsl) return null;
  return {
    theme: hex,
    theme2: hslToHex(hsl[0], Math.min(1, hsl[1] * 0.92), Math.min(0.72, hsl[2] + 0.24)),
    soft: hslToHex(hsl[0], Math.min(1, hsl[1] * 0.6), 0.945)
  };
}

function applyThemeRule() {
  const node = el("theme-rule");
  if (!node) return;
  const css = Object.keys(state.themes || {}).map(function (key) {
    const v = themeVars(state.themes[key]);
    if (!v) return "";
    // ".pages ." beats the bare ".theme-*" rule in app.css without !important.
    return ".pages .theme-" + key + "{--theme:" + v.theme +
      ";--theme-2:" + v.theme2 + ";--theme-soft:" + v.soft + ";}";
  }).join("\n");
  if (node.textContent !== css) node.textContent = css;
}

function buildCustomControls() {
  const unit = currentUnit();
  const L = levelByNumber(state.level);

  const bindText = function (id, get, set) {
    const node = el(id);
    if (!node) return;
    node.value = get() || "";
    node.onchange = function () {
      set(this.value.trim());
      // CURRICULUM copies school, course and label from COURSE when the level
      // is selected, so editing COURSE alone leaves the live view - and every
      // sheet header - showing the old value until the next level switch.
      useLevel(state.level);
      saveCourse();
      buildControls();
      buildAuthoringControls();
      commit();
    };
  };

  bindText("c-school", function () { return COURSE.school; },
    function (v) { COURSE.school = v || "KKE"; });
  bindText("c-course", function () { return COURSE.course; },
    function (v) { COURSE.course = v || "English"; });

  bindText("c-level-label", function () { return L.label; },
    function (v) { L.label = v || ("Level " + L.level); });
  bindText("c-level-name", function () { return L.name; },
    function (v) { L.name = v; });
  bindText("c-level-ages", function () { return L.ages; },
    function (v) { L.ages = v; });

  el("c-save-house").onclick = function () {
    L.defaults = {
      count: state.count,
      lineStyle: state.lineStyle,
      lineSize: state.lineSize,
      textSize: state.textSize,
      maxDifficulty: state.maxDifficulty
    };
    saveCourse();
    buildHouseStyleButton();
    toast("Saved as the house style for " + (L.label || "this level") + ".");
  };

  ["c-unit-title", "c-unit-bq", "c-unit-icon"].forEach(function (id) {
    el(id).disabled = !unit;
  });
  if (unit) {
    bindText("c-unit-title", function () { return unit.title; },
      function (v) { unit.title = v || unit.title; });
    bindText("c-unit-bq", function () { return unit.bigQuestion; },
      function (v) { unit.bigQuestion = v; });
    bindText("c-unit-icon", function () { return unit.icon; },
      function (v) { unit.icon = v || unit.icon; });
  }

  el("c-themes").innerHTML = DOMAINS.map(function (d) {
    const key = d.toLowerCase();
    const value = (state.themes && state.themes[key]) || DEFAULT_THEME_COLOURS[key];
    return '<label class="theme-row"><input type="color" data-theme-for="' + key +
      '" value="' + esc(value) + '"><span>' + esc(d) + "</span></label>";
  }).join("");

  Array.prototype.forEach.call(document.querySelectorAll("#c-themes input[data-theme-for]"), function (input) {
    input.oninput = function () {
      state.themes = state.themes || {};
      state.themes[this.getAttribute("data-theme-for")] = this.value;
      applyThemeRule();
      saveSettings();
    };
  });

  el("c-theme-reset").onclick = function () {
    state.themes = {};
    applyThemeRule();
    buildCustomControls();
    saveSettings();
    toast("Colours reset.");
  };
}

/* ---------------------------------------------------------------- */
/* Presets                                                           */
/* ---------------------------------------------------------------- */

const PRESET_FIELDS = ["level", "unitId", "templates", "counts", "count", "recycle",
  "maxDifficulty", "showKeys", "keyOrder", "font", "lineStyle", "lineSize",
  "textSize", "ink", "paper", "showNames", "showBonus", "showStars", "showSeed", "note"];

function buildPresetControls() {
  const presets = loadPresets();
  const names = Object.keys(presets).sort();
  fill(el("presetList"), [{ value: "", label: names.length ? "Saved setups…" : "No saved setups yet" }]
    .concat(names.map(function (n) { return { value: n, label: n }; })), "");

  el("presetList").onchange = function () {
    const p = loadPresets()[this.value];
    if (!p) return;
    PRESET_FIELDS.forEach(function (f) { if (p[f] !== undefined) state[f] = p[f]; });
    state.pinnedLook = true;
    useLevel(state.level);
    buildControls();
    buildAuthoringControls();
    commit();
    toast('Loaded "' + this.value + '".');
  };

  el("presetSave").onclick = function () {
    const name = prompt("Name this setup", "Monday phonics");
    if (!name) return;
    const presets = loadPresets();
    const snap = {};
    PRESET_FIELDS.forEach(function (f) { snap[f] = state[f]; });
    presets[name] = snap;
    savePresets(presets);
    buildPresetControls();
    el("presetList").value = name;
    toast('Saved "' + name + '".');
  };

  el("presetDelete").onclick = function () {
    const name = el("presetList").value;
    if (!name) { toast("Choose a saved setup first."); return; }
    const presets = loadPresets();
    delete presets[name];
    savePresets(presets);
    buildPresetControls();
    toast('Deleted "' + name + '".');
  };
}

/* ---------------------------------------------------------------- */
/* Small UI helpers                                                  */
/* ---------------------------------------------------------------- */

let toastTimer = null;
function toast(message, isError) {
  const node = el("toast");
  node.textContent = message;
  node.className = "toast" + (isError ? " bad" : "");
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { node.hidden = true; }, 4200);
}

function copyText(text, button, resetLabel) {
  const done = function (ok) {
    if (!button) return;
    button.textContent = ok ? "Copied" : "Press Ctrl+C";
    setTimeout(function () { button.textContent = resetLabel; }, 1500);
  };
  if (navigator.clipboard && location.protocol !== "file:") {
    navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    return;
  }
  // execCommand still works from file://, where the async clipboard API is
  // blocked on an opaque origin.
  const box = document.createElement("textarea");
  box.value = text;
  box.style.position = "fixed";
  box.style.opacity = "0";
  document.body.appendChild(box);
  box.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  document.body.removeChild(box);
  done(ok);
}

function download(filename, text) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

/* ---------------------------------------------------------------- */
/* Bank builder + import                                             */
/* ---------------------------------------------------------------- */

function rejectionList(rejected) {
  if (!rejected || !rejected.length) return "";
  return (
    '<p class="bb-fail"><b>' + rejected.length + "</b> not used:</p><ul class=\"bb-list\">" +
    rejected.map(function (r) {
      return "<li><q>" + esc(r.text) + "</q><span>" + esc(r.reasons.join("; ")) + "</span></li>";
    }).join("") +
    "</ul>"
  );
}

function warningList(warnings) {
  if (!warnings || !warnings.length) return "";
  const shown = warnings.slice(0, 8);
  return shown.map(function (w) { return '<p class="bb-warn">' + esc(w) + "</p>"; }).join("") +
    (warnings.length > shown.length
      ? '<p class="hint tight">and ' + (warnings.length - shown.length) + " more.</p>" : "");
}

function keepBlock(snippet) {
  if (!snippet) return "";
  return (
    '<p class="hint tight">Saved in this browser. To put it in the source for good, ' +
    "paste into <code>js/data.js</code>:</p><textarea rows='5' readonly>" + esc(snippet) + "</textarea>"
  );
}

/* One entry point for every kind of JSON, whether it arrived by paste, by
   file picker, or by being dropped on the window. Working out what the file
   is, rather than making the teacher declare it, is most of the usability. */
function importAnything(rawText, source) {
  const report = el("bb-report");
  const parsed = parseLoose(rawText);

  if (!parsed.ok) {
    report.innerHTML = '<p class="bb-fail">' + esc(parsed.error) + "</p>";
    toast("That file could not be read as JSON.", true);
    el("tabs").querySelector('[data-tab="bank"]').click();
    return;
  }

  const repairs = parsed.repairs && parsed.repairs.length
    ? '<p class="bb-warn">Tidied it up first: ' + esc(parsed.repairs.join(", ")) + ".</p>"
    : "";

  const kind = detectPayload(parsed.value);

  if (kind === "course") {
    const res = importCourse(COURSE, parsed.value);
    if (res.fatal) {
      report.innerHTML = repairs + '<p class="bb-fail">' + esc(res.fatal) + "</p>";
      toast("That course file could not be used.", true);
      return;
    }
    state.level = COURSE.levels[0].level;
    useLevel(state.level);
    state.unitId = CURRICULUM.units.length ? CURRICULUM.units[0].id : null;
    saveCourse();
    buildControls();
    buildAuthoringControls();
    commit();
    report.innerHTML = repairs +
      '<p class="bb-pass">Course loaded: <b>' + res.levels + "</b> levels, <b>" + res.units +
      "</b> units, <b>" + res.words + "</b> words, <b>" + res.sentences + "</b> sentences.</p>" +
      warningList(res.warnings);
    toast("Course imported. " + res.units + " units.");
    return;
  }

  if (kind === "sentences") {
    const res = validateBank(CURRICULUM, parsed.value);
    if (res.fatal) {
      report.innerHTML = repairs + '<p class="bb-fail">' + esc(res.fatal) + "</p>";
      toast("Nothing could be added.", true);
      return;
    }
    const added = mergeIntoBank(CURRICULUM, res.accepted);
    if (added) saveCourse();
    commit();
    report.innerHTML = repairs +
      '<p class="' + (added ? "bb-pass" : "bb-fail") + '"><b>' + added + "</b> sentences added to Level " +
      CURRICULUM.level + ".</p>" +
      warningList(res.warnings) +
      rejectionList(res.rejected) +
      keepBlock(added ? toDataJs(res.accepted) : "");
    toast(added ? added + " sentences added." : "No sentences could be added.", !added);
    return;
  }

  if (kind === "unit" || kind === "vocab") {
    // A bare vocabulary list is a unit with no grammar - still worth having,
    // it feeds every vocabulary and handwriting sheet.
    const payload = kind === "vocab"
      ? { unit: {}, vocab: Array.isArray(parsed.value) ? parsed.value : parsed.value.vocab }
      : parsed.value;

    const res = validateUnit(CURRICULUM, payload, { onCollision: el("bb-collision").value });
    if (res.fatal) {
      report.innerHTML = repairs + '<p class="bb-fail">' + esc(res.fatal) + "</p>" + rejectionList(res.rejected);
      toast("That unit could not be added.", true);
      return;
    }

    const counts = mergeUnit(CURRICULUM, res);
    state.unitId = res.unit.id;
    saveCourse();
    buildControls();
    buildAuthoringControls();
    commit();

    report.innerHTML = repairs +
      '<p class="bb-pass">Unit ' + res.unit.number + " – " + esc(res.unit.title) +
      " added to Level " + CURRICULUM.level + ": <b>" + counts.words +
      "</b> words, <b>" + counts.sentences + "</b> sentences" +
      (counts.phonics ? ", <b>" + counts.phonics + "</b> phonics columns" : ", no phonics") +
      ". Now showing it.</p>" +
      warningList(res.warnings) +
      rejectionList(res.rejected) +
      keepBlock(unitToDataJs(res));
    toast("Unit " + res.unit.number + " added.");
    return;
  }

  report.innerHTML = repairs +
    '<p class="bb-fail">This is valid JSON, but not a shape this app knows. It expects one of:</p>' +
    '<ul class="bb-list">' +
    '<li><q>{ "unit": {...}, "vocab": [...], "grammar": {...} }</q><span>a unit pack</span></li>' +
    '<li><q>{ "sentences": [...] }</q><span>a batch of practice sentences</span></li>' +
    '<li><q>{ "levels": [...] }</q><span>a course exported from here</span></li>' +
    "</ul>";
  toast("Unrecognised JSON shape.", true);
}

function buildAuthoringControls() {
  const mode = el("bb-mode");
  const target = el("bb-target");

  fill(target, CURRICULUM.grammarPoints.map(function (p) {
    return { value: p.id, label: p.name + " (unit " + p.unit + ")" };
  }), null);

  function applyMode() {
    const unitMode = mode.value === "unit";
    el("bb-sentence-fields").hidden = unitMode;
    el("bb-unit-fields").hidden = !unitMode;
    el("bb-json").placeholder = unitMode
      ? '{"unit": {...}, "vocab": [...], "grammar": {...}}'
      : '{"sentences": [ ... ]}';
  }
  mode.onchange = applyMode;
  applyMode();

  // Default the new unit number to the next free one in this level.
  el("bb-num").value = Math.max.apply(null,
    CURRICULUM.units.map(function (u) { return u.number; }).concat([0])) + 1;

  el("bb-prompt").onclick = function () {
    const unit = currentUnit();
    el("bb-out").value = mode.value === "unit"
      ? buildUnitPrompt({
          level: CURRICULUM.level,
          levelName: CURRICULUM.levelName,
          ages: CURRICULUM.ages,
          number: +el("bb-num").value || 4,
          title: el("bb-title").value,
          bigQuestion: el("bb-bq").value,
          words: el("bb-vocab").value,
          grammarName: el("bb-gname").value,
          grammarStructure: el("bb-gstruct").value,
          phonicsLabels: el("bb-plabels").value,
          phonicsFocus: el("bb-pfocus").value
        })
      : buildPrompt(CURRICULUM, {
          grammarId: target.value,
          upToUnit: unit ? unit.number : 1,
          extraWords: el("bb-words").value,
          howMany: +el("bb-count").value || 12
        });
    toast("Prompt built. Copy it into any chat.");
  };

  el("bb-copy").onclick = function () {
    if (!el("bb-out").value) { toast("Build the prompt first."); return; }
    copyText(el("bb-out").value, this, "Copy prompt");
  };

  el("bb-validate").onclick = function () {
    importAnything(el("bb-json").value, "paste");
  };

  el("export").onclick = function () {
    const name = "kke-course-L" + CURRICULUM.level + "-" +
      new Date().toISOString().slice(0, 10) + ".json";
    download(name, JSON.stringify(exportCourse(COURSE), null, 2));
    toast("Exported " + name);
  };

  el("reset").onclick = function () {
    if (!confirm("Discard every imported and generated unit, and go back to the built-in course?")) return;
    const clean = JSON.parse(JSON.stringify(PRISTINE_COURSE));
    COURSE.school = clean.school;
    COURSE.course = clean.course;
    COURSE.levels = clean.levels;
    try { localStorage.removeItem(COURSE_KEY); } catch (e) { /* ignore */ }
    state.level = 3;
    useLevel(state.level);
    state.unitId = CURRICULUM.units[0].id;
    buildControls();
    buildAuthoringControls();
    commit();
    el("bb-report").innerHTML = "";
    toast("Back to the built-in course.");
  };

  el("lv-add").onclick = function () {
    const name = (el("lv-name").value || "").trim();
    if (!name) { toast("Give the level a name first."); return; }
    const next = Math.max.apply(null, COURSE.levels.map(function (l) { return l.level; }).concat([0])) + 1;
    COURSE.levels.push({
      level: next,
      name: name,
      ages: (el("lv-ages").value || "").trim(),
      defaults: { count: 8, lineStyle: "solid", lineSize: "md", textSize: "md", maxDifficulty: 3 },
      units: [], vocab: [], grammarPoints: [], phonicsPatterns: []
    });
    saveCourse();
    state.level = next;
    useLevel(next);
    state.unitId = null;
    el("lv-name").value = "";
    el("lv-ages").value = "";
    buildControls();
    buildAuthoringControls();
    commit();
    toast("Level " + next + " added. Import or generate a unit into it.");
  };

  updateStoreNote();
}

function updateStoreNote() {
  const units = COURSE.levels.reduce(function (a, l) { return a + l.units.length; }, 0);
  const words = COURSE.levels.reduce(function (a, l) { return a + l.vocab.length; }, 0);
  const sentences = COURSE.levels.reduce(function (a, l) {
    return a + l.grammarPoints.reduce(function (b, p) { return b + (p.sentences || []).length; }, 0);
  }, 0);
  el("store-note").innerHTML =
    "Holding <b>" + COURSE.levels.length + "</b> levels, <b>" + units + "</b> units, <b>" +
    words + "</b> words and <b>" + sentences + "</b> sentences, saved in this browser.";
}

/* Drag and drop, on the whole window - a teacher should not have to find the
   right rectangle to drop a file onto. */
function buildDropTarget() {
  let depth = 0;
  const veil = el("veil");

  const readFile = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      el("tabs").querySelector('[data-tab="bank"]').click();
      importAnything(String(reader.result), "file");
    };
    reader.onerror = function () { toast("That file could not be read.", true); };
    reader.readAsText(file);
  };

  window.addEventListener("dragenter", function (e) {
    if (!e.dataTransfer || Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") === -1) return;
    depth++;
    veil.hidden = false;
  });
  window.addEventListener("dragover", function (e) { e.preventDefault(); });
  window.addEventListener("dragleave", function () {
    depth = Math.max(0, depth - 1);
    if (!depth) veil.hidden = true;
  });
  window.addEventListener("drop", function (e) {
    e.preventDefault();
    depth = 0;
    veil.hidden = true;
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
      readFile(e.dataTransfer.files[0]);
    }
  });

  el("pick-file").onclick = function () { el("file").click(); };
  el("drop").onclick = function (e) { if (e.target === el("drop")) el("file").click(); };
  el("file").onchange = function () { readFile(this.files[0]); this.value = ""; };
}

/* ---------------------------------------------------------------- */
/* Boot                                                              */
/* ---------------------------------------------------------------- */

function commit() {
  saveSettings();
  updateStoreNote();
  render();
}

loadCourse();
loadSettings();
applyUrlOverrides();

/* No levels at all means the level files did not load - a typo in a script
   tag, a missing file, or the page opened from somewhere the files are not
   next to. Say so, rather than throwing on COURSE.levels[0] and leaving a
   blank screen with the reason only in the console. */
if (!COURSE.levels.length) {
  document.getElementById("output").innerHTML =
    '<p class="empty">No levels loaded. Check that the <code>js/levels/</code> ' +
    "files listed in index.html all exist.</p>";
  throw new Error("no levels registered - js/levels/*.js failed to load");
}

// The saved level may not exist any more (a reset, or a different course file).
if (!COURSE.levels.some(function (l) { return l.level === state.level; })) {
  state.level = COURSE.levels[0].level;
  state.unitId = null;
}
useLevel(state.level);
applyLevelDefaults(false);

buildControls();
buildAuthoringControls();
buildDropTarget();
render();
