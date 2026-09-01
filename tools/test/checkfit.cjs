/* Renders every template at each level's own default settings and counts how
   many printed pages each single worksheet actually takes. A worksheet is
   supposed to be one page. */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = require("path").resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "tools", "out", "fit");
const { load } = require("./harness.cjs");
const G = load();

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv[2];
let over = 0, total = 0;

G.COURSE.levels.forEach(function (L) {
  if (only && String(L.level) !== only) return;
  const d = L.defaults;
  const unit = L.units[L.units.length - 1];
  G.TEMPLATES.forEach(function (t) {
    const file = path.join(OUT, "L" + L.level + "_" + t.id + ".pdf");
    try {
      execFileSync("node", [path.join(ROOT, "tools/render.mjs"),
        "--level=" + L.level, "--unit=" + unit.id, "--t=" + t.id,
        "--line=" + d.lineStyle, "--lsize=" + d.lineSize, "--tsize=" + d.textSize,
        "--count=" + d.count, "--diff=" + d.maxDifficulty, "--recycle=all",
        "--seed=fit", "--out=" + OUT], { stdio: "pipe", timeout: 120000 });
    } catch (e) { console.log("  render failed: L" + L.level + " " + t.id); return; }

    const produced = fs.readdirSync(OUT).filter(f => f.endsWith(".pdf") && f.indexOf("Unit-") === 0);
    if (!produced.length) { console.log("  no pdf: " + t.id); return; }
    const src = path.join(OUT, produced[0]);
    const buf = fs.readFileSync(src);
    const pages = (buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
    fs.renameSync(src, file);
    total++;
    if (pages > 1) {
      over++;
      console.log("  OVERFLOW  L" + L.level + " " + t.id.padEnd(26) +
        pages + " pages  (count " + d.count + ", " + d.lineStyle + "/" + d.lineSize + ")");
    }
  });
  console.log("L" + L.level + " done");
});

console.log("\n" + total + " worksheets at level defaults, " + over + " spilled onto a second page");
