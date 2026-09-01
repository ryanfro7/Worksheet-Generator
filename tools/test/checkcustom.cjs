/* Drives the Custom tab in jsdom and checks the edits actually reach the sheet. */
const fs = require("fs");
const { JSDOM } = require("jsdom");
const ROOT = require("path").resolve(__dirname, "..", "..");
const harness = require("./harness.cjs");

let pass = 0, fail = 0;
function ok(n, c, x) { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n + (x ? "  -> " + x : "")); } }

function boot(seed) {
  const dom = new JSDOM(fs.readFileSync(ROOT + "/index.html", "utf8"),
    { url: "http://localhost/index.html", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.print = function () {}; w.confirm = function () { return true; };
  w.prompt = function (q, d) { return d; };
  w.URL.createObjectURL = function () { return "blob:x"; };
  w.URL.revokeObjectURL = function () {};
  if (seed) Object.keys(seed).forEach(k => seed[k] != null && w.localStorage.setItem(k, seed[k]));
  const errs = [];
  try {
    w.eval(harness.scripts().map(f => fs.readFileSync(ROOT + "/" + f, "utf8")).join("\n;\n"));
  } catch (e) { errs.push(e.message); }
  return { w, d: w.document, errs };
}

console.log("\n== custom tab ==");
const { w, d, errs } = boot();
ok("boots clean", errs.length === 0, errs.join(" | "));

d.querySelector('[data-tab="custom"]').click();
ok("custom tab shows", d.getElementById("tab-custom").classList.contains("on"));

// branding
const school = d.getElementById("c-school");
school.value = "Rivermead Academy";
school.dispatchEvent(new w.Event("change"));
ok("school reaches the sheet header", /Rivermead Academy/.test(d.getElementById("output").innerHTML));
ok("school reaches the panel", /Rivermead Academy/.test(d.getElementById("brand-sub").textContent));

const course = d.getElementById("c-course");
course.value = "Literacy";
course.dispatchEvent(new w.Event("change"));
ok("course reaches the sheet header", /Literacy/.test(d.getElementById("output").innerHTML));

// level naming
const lab = d.getElementById("c-level-label");
lab.value = "Stage Three";
lab.dispatchEvent(new w.Event("change"));
ok("level label on the sheet", /Stage Three/.test(d.getElementById("output").innerHTML));
ok("level label in the level picker", /Stage Three/.test(d.getElementById("level").innerHTML));
ok("level label on the house-style button", /Stage Three/.test(d.getElementById("house-style").textContent));

// unit naming
const ut = d.getElementById("c-unit-title");
ut.value = "Creatures and Their Homes";
ut.dispatchEvent(new w.Event("change"));
ok("unit title on the sheet", /Creatures and Their Homes/.test(d.getElementById("output").innerHTML));
ok("unit title in the unit picker", /Creatures and Their Homes/.test(d.getElementById("unit").innerHTML));

const ubq = d.getElementById("c-unit-bq");
ubq.value = "Who builds the best home?";
ubq.dispatchEvent(new w.Event("change"));
ok("big question in the footer", /Who builds the best home\?/.test(d.getElementById("output").innerHTML));

// colours
const swatch = d.querySelector('#c-themes input[data-theme-for="vocabulary"]');
ok("a colour control per skill", d.querySelectorAll("#c-themes input[type=color]").length === 5,
  d.querySelectorAll("#c-themes input[type=color]").length);
swatch.value = "#aa0044";
swatch.dispatchEvent(new w.Event("input"));
const css = d.getElementById("theme-rule").textContent;
ok("theme rule written", /theme-vocabulary/.test(css), css.slice(0, 80));
ok("picked colour used verbatim", /--theme:#aa0044/.test(css), css.slice(0, 160));
ok("lighter partner derived", /--theme-2:#[0-9a-f]{6}/.test(css));
ok("pale tint derived", /--theme-soft:#[0-9a-f]{6}/.test(css));
ok("specific enough to win", /^\.pages \.theme-/m.test(css), css.slice(0, 40));

d.getElementById("c-theme-reset").click();
ok("reset clears the overrides", d.getElementById("theme-rule").textContent === "");

// house style capture
d.getElementById("lineSize").value = "xl";
d.getElementById("lineSize").dispatchEvent(new w.Event("change"));
d.getElementById("c-save-house").click();
const lvl = w.eval("levelByNumber(3)");
ok("house style captured from current look", lvl.defaults.lineSize === "xl", JSON.stringify(lvl.defaults));

console.log("\n== customisation survives a reload ==");
{
  const carried = {
    "kke-ws-course-v2": w.localStorage.getItem("kke-ws-course-v2"),
    "kke-ws-settings-v2": w.localStorage.getItem("kke-ws-settings-v2")
  };
  const two = boot(carried);
  ok("no errors", two.errs.length === 0, two.errs.join(" | "));
  ok("branding persisted", /Rivermead Academy/.test(two.d.getElementById("output").innerHTML));
  ok("level label persisted", /Stage Three/.test(two.d.getElementById("output").innerHTML));
  ok("unit title persisted", /Creatures and Their Homes/.test(two.d.getElementById("unit").innerHTML));
  ok("house style persisted", two.w.eval("levelByNumber(3).defaults.lineSize") === "xl");
  ok("Bridge is still level 0", two.w.eval("levelByNumber(0).level") === 0, String(two.w.eval("levelByNumber(0).level")));
  ok("all 7 levels survive", two.d.getElementById("level").options.length === 7, String(two.d.getElementById("level").options.length));
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
