/* Boots the real index.html with the real scripts in jsdom and drives the
   controls the way a teacher would. */
const fs = require("fs");
const { JSDOM } = require("jsdom");
const ROOT = require("path").resolve(__dirname, "..", "..");

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("  ok   " + name); }
  else { fail++; console.log("  FAIL " + name + (extra ? "  -> " + extra : "")); }
}

function boot(url, seedStorage) {
  const html = fs.readFileSync(ROOT + "/index.html", "utf8");
  const errors = [];
  const dom = new JSDOM(html, {
    url: url || "http://localhost/index.html",
    runScripts: "outside-only",
    pretendToBeVisual: true
  });
  const w = dom.window;
  w.addEventListener("error", e => errors.push(String(e.error || e.message)));
  // jsdom has no localStorage across instances by default in old versions; it does now.
  w.print = function () { w.__printed = (w.__printed || 0) + 1; };
  w.alert = function () {};
  w.confirm = function () { return true; };
  w.prompt = function (q, d) { return w.__promptAnswer !== undefined ? w.__promptAnswer : d; };
  w.URL.createObjectURL = function () { return "blob:fake"; };
  w.URL.revokeObjectURL = function () {};

  // jsdom gives every instance its own localStorage, so a simulated reload has
  // to be handed the storage the previous page left behind, before boot.
  if (seedStorage) Object.keys(seedStorage).forEach(k => {
    if (seedStorage[k] != null) w.localStorage.setItem(k, seedStorage[k]);
  });

  // Separate eval() calls each get their own lexical scope, so a top-level
  // `const` in one would be invisible to the next. Real <script> tags share
  // the global lexical environment, so concatenate to match the browser.
  // The list comes from index.html, so a new level file is exercised here the
  // moment the page starts loading it.
  const files = require("./harness.cjs").scripts();
  const src = files.map(f => "/* " + f + " */\n" + fs.readFileSync(ROOT + "/" + f, "utf8")).join("\n;\n");
  try { w.eval(src); }
  catch (e) { errors.push(e.message + "\n" + (e.stack || "").split("\n").slice(0, 5).join("\n")); }
  return { w, d: w.document, errors };
}

console.log("\n== boot ==");
let { w, d, errors } = boot();
ok("no script errors on load", errors.length === 0, errors.join(" | "));
ok("sheets rendered", d.querySelectorAll(".sheet").length > 0, d.querySelectorAll(".sheet").length + " sheets");
ok("page classes applied", /line-solid/.test(d.getElementById("output").className), d.getElementById("output").className);
ok("level select filled", d.getElementById("level").options.length === 7, d.getElementById("level").options.length);
ok("unit select filled", d.getElementById("unit").options.length === 18, d.getElementById("unit").options.length);
ok("template list built", d.querySelectorAll("#templates .tpl").length === 22, d.querySelectorAll("#templates .tpl").length);
ok("pool readout populated", /words/.test(d.getElementById("pool").textContent));
ok("page count chip", /pages/.test(d.getElementById("sheet-count").textContent), d.getElementById("sheet-count").textContent);

console.log("\n== writing lines are actually emitted ==");
{
  // turn on every template so all line-consuming sheets render
  d.querySelector('[data-pick="all"]').click();
  const lines = d.querySelectorAll(".write-line").length;
  ok("write-lines present", lines > 0, lines + " lines");
  ok("trace word present on handwriting sheet", d.querySelectorAll(".trace").length > 0,
    d.querySelectorAll(".trace").length + " traces");
  const cw = d.querySelectorAll(".cw-cell").length;
  ok("crossword grid built", cw > 10, cw + " cells");
  ok("draw frames built", d.querySelectorAll(".draw-frame").length > 0);
  ok("syllable boxes built", d.querySelectorAll(".syl-box").length > 0);
  ok("no undefined leaked into any sheet", !/undefined|NaN|\[object/.test(d.getElementById("output").innerHTML));
}

console.log("\n== line style switching ==");
{
  const out = d.getElementById("output");
  ["hand", "dotted", "solid"].forEach(function (style) {
    const radio = d.querySelector('input[name="lineStyle"][value="' + style + '"]');
    radio.checked = true;
    radio.dispatchEvent(new w.Event("change"));
    ok("line-" + style + " applied", out.className.indexOf("line-" + style) !== -1, out.className);
  });
  ["sm", "md", "lg", "xl"].forEach(function (size) {
    const sel = d.getElementById("lineSize");
    sel.value = size;
    sel.dispatchEvent(new w.Event("change"));
    ok("linesize-" + size + " applied", out.className.indexOf("linesize-" + size) !== -1);
  });
}

console.log("\n== level switching applies house style ==");
{
  const lvl = d.getElementById("level");
  // pinnedLook is now true (we changed look controls), so force via the button
  lvl.value = "1";
  lvl.dispatchEvent(new w.Event("change"));
  ok("level 1 selected", d.getElementById("unit").options.length === 18, d.getElementById("unit").options.length);
  ok("unit list is level 1's", /All About Me/.test(d.getElementById("unit").innerHTML), d.getElementById("unit").innerHTML.slice(0, 80));
  const btn = d.getElementById("house-style");
  ok("house style button exists", !!btn, "");
  ok("button names the level", /Level 1/.test(btn.textContent), btn.textContent);
  btn.click();
  ok("house style set handwriting rules", d.getElementById("output").className.indexOf("line-hand") !== -1,
    d.getElementById("output").className);
  ok("house style set xl lines", d.getElementById("output").className.indexOf("linesize-xl") !== -1);
  ok("house style set item count", d.getElementById("count").value === "6", d.getElementById("count").value);
}

console.log("\n== per-template item counts ==");
{
  d.querySelector('[data-pick="none"]').click();
  const box = d.querySelector('#templates input[value="vocab-gapfill"]');
  box.checked = true;
  box.dispatchEvent(new w.Event("change"));
  const counter = d.querySelector('#templates input[data-count-for="vocab-gapfill"]');
  ok("per-template counter appears when selected", !!counter);
  counter.value = "3";
  counter.dispatchEvent(new w.Event("change"));
  const items = d.querySelectorAll(".sheet:not(.is-key) .q-list > li").length;
  ok("override respected (3 items)", items === 3, items + " items");
}

console.log("\n== keys ==");
{
  const keys = d.getElementById("showKeys");
  keys.checked = false; keys.dispatchEvent(new w.Event("change"));
  ok("keys hidden", d.querySelectorAll(".sheet.is-key").length === 0);
  keys.checked = true; keys.dispatchEvent(new w.Event("change"));
  ok("keys shown", d.querySelectorAll(".sheet.is-key").length === 1);
  const order = d.getElementById("keyOrder");
  order.value = "after"; order.dispatchEvent(new w.Event("change"));
  const sheets = [...d.querySelectorAll(".sheet")].map(s => s.classList.contains("is-key"));
  ok("key follows its worksheet", sheets.length === 2 && sheets[0] === false && sheets[1] === true, JSON.stringify(sheets));
}

console.log("\n== paper + ink + print ==");
{
  const paper = d.getElementById("paper");
  paper.value = "letter"; paper.dispatchEvent(new w.Event("change"));
  ok("letter class applied", d.getElementById("output").className.indexOf("paper-letter") !== -1);
  ok("@page rule rewritten", /Letter/.test(d.getElementById("page-rule").textContent), d.getElementById("page-rule").textContent);
  const ink = d.getElementById("ink");
  ink.value = "bw"; ink.dispatchEvent(new w.Event("change"));
  ok("ink class applied", d.getElementById("output").className.indexOf("ink-bw") !== -1);
  d.getElementById("print").click();
  ok("print button calls window.print", w.__printed === 1);
}

console.log("\n== import by paste ==");
{
  const unit = {
    // 99 so it does not collide with the level's own 18 units and get renumbered
    unit: { number: 99, title: "Space", icon: "\u{1F680}" },
    vocab: [
      { word: "orbit", pos: "n", cat: "a space thing", definition: "the path around a planet", example: "The station stays in orbit." },
      { word: "rocket", pos: "n", cat: "a space thing", definition: "a machine that flies into space", example: "The rocket left the ground." },
      { word: "planet", pos: "n", cat: "a space thing", definition: "a large world going around a star", example: "Mars is a red planet." },
      { word: "launch", pos: "v", cat: "an action", definition: "to send up into the sky", example: "They launch it at dawn." }
    ],
    grammar: { name: "Future with going to", structure: "subject + is going to + verb", sentences: [
      { text: "The rocket is going to launch at dawn.", difficulty: 1, target: "is going to launch" },
      { text: "We are going to watch the landing.", difficulty: 2, target: "are going to watch" },
      { text: "She is going to study the red planet.", difficulty: 2, target: "is going to study" },
      { text: "They are going to build a new station.", difficulty: 3, target: "are going to build" }
    ] }
  };
  d.getElementById("bb-json").value = "Here you go!\n```json\n" + JSON.stringify(unit) + "\n```";
  d.getElementById("bb-validate").click();
  const report = d.getElementById("bb-report").textContent;
  ok("import reported success", /added to Level/.test(report), report.slice(0, 160));
  ok("mentions it stripped the fence", /code fence/.test(report), report.slice(0, 200));
  ok("new unit is now selected", d.getElementById("unit").value.indexOf("u99") !== -1, d.getElementById("unit").value);
  ok("unit appears in the list", /Space/.test(d.getElementById("unit").innerHTML));
  ok("sheets rebuilt for it", d.querySelectorAll(".sheet").length > 0);
  ok("toast shown", !d.getElementById("toast").hidden);

  // and it survives a reload, because the course is persisted
  const saved = w.localStorage.getItem("kke-ws-course-v2");
  ok("course written to localStorage", !!saved && saved.length > 1000, saved ? saved.length + " bytes" : "nothing");
}

console.log("\n== a reload keeps everything ==");
{
  const carried = {
    "kke-ws-course-v2": w.localStorage.getItem("kke-ws-course-v2"),
    "kke-ws-settings-v2": w.localStorage.getItem("kke-ws-settings-v2")
  };
  const four = boot(null, carried);
  ok("no errors on reload", four.errors.length === 0, four.errors.join(" | "));
  ok("imported unit still there", /Space/.test(four.d.getElementById("unit").innerHTML),
    four.d.getElementById("unit").innerHTML.slice(0, 120));
  ok("still on the imported unit", four.d.getElementById("unit").value.indexOf("u99") !== -1,
    four.d.getElementById("unit").value);
  ok("its sheets render after reload", four.d.querySelectorAll(".sheet").length > 0);

  // a corrupt saved course must not brick the page
  const five = boot(null, { "kke-ws-course-v2": "{not json at all" });
  ok("survives corrupt saved course", five.errors.length === 0 && five.d.querySelectorAll(".sheet").length > 0,
    five.errors.join(" | "));
}

console.log("\n== share link round trip ==");
{
  const five = boot();
  five.d.getElementById("seed").value = "zebra-42";
  five.d.getElementById("seed").dispatchEvent(new five.w.Event("change"));
  const link = five.w.shareUrl();
  ok("link carries the seed", /seed=zebra-42/.test(link), link);
  const six = boot(link);
  ok("link restores the seed", six.d.getElementById("seed").value === "zebra-42", six.d.getElementById("seed").value);
  ok("no errors from url params", six.errors.length === 0, six.errors.join(" | "));

  // Bridge is level 0, and "+v || fallback" throws a legitimate zero away.
  const bridge = boot("http://localhost/index.html?lvl=0&unit=L0u11&t=handwriting-copy");
  ok("a link can reach level 0 (Bridge)", bridge.d.getElementById("level").value === "0",
    bridge.d.getElementById("level").value);
  ok("and its unit", bridge.d.getElementById("unit").value === "L0u11", bridge.d.getElementById("unit").value);
  ok("and prints the Bridge label, not 'Level 0'",
    /Bridge/.test(bridge.d.getElementById("output").innerHTML) &&
    !/Level 0/.test(bridge.d.getElementById("output").innerHTML));
}

console.log("\n== reset ==");
{
  const seven = boot();
  seven.d.querySelector('[data-tab="bank"]').click();
  seven.d.getElementById("reset").click();
  ok("reset clears imported units", !/Space/.test(seven.d.getElementById("unit").innerHTML),
    seven.d.getElementById("unit").innerHTML.slice(0, 120));
  ok("back to level 3", seven.d.getElementById("level").value === "3");
  ok("still renders", seven.d.querySelectorAll(".sheet").length > 0);
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
