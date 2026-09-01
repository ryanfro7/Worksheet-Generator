const { load } = require("./harness.cjs");
const G = load();

let fails = 0, empties = 0, cells = 0;
const emptyBy = {};

/* Every unit of every level against every template and every setting is a
   six-figure number of renders. Sample the units instead - the first, the
   middle and the last of each level - because what varies between units is
   the content, and what varies between the sampled settings is the code. */
function sampleUnits(units) {
  if (units.length <= 3) return units;
  return [units[0], units[Math.floor(units.length / 2)], units[units.length - 1]];
}

G.COURSE.levels.forEach(function (L) {
  const cur = G.useLevel(L.level);
  sampleUnits(L.units).forEach(function (unit) {
    [0, 1, "all"].forEach(function (recycle) {
      [1, 3].forEach(function (diff) {
        const pool = G.buildPool(cur, { focusUnit: unit.number, recycle: recycle, maxDifficulty: diff });
        G.TEMPLATES.forEach(function (tpl) {
          [2, 6, 14, 20].forEach(function (count) {
            cells++;
            const rng = G.makeRng(G.seedFromString("t:" + L.level + unit.number + tpl.id + count + recycle + diff));
            let res;
            try {
              res = tpl.render(pool, rng, { count: count });
            } catch (e) {
              fails++;
              console.log("THROW", "L" + L.level, "u" + unit.number, tpl.id, "n=" + count, "rec=" + recycle, "d=" + diff, "->", e.message);
              return;
            }
            if (!res || typeof res.body !== "string" || typeof res.key !== "string" || typeof res.instructions !== "string") {
              fails++; console.log("BAD SHAPE", tpl.id); return;
            }
            if (/big-note/.test(res.body)) {
              empties++;
              const k = tpl.id + " @L" + L.level + "u" + unit.number + " d" + diff + " rec" + recycle;
              emptyBy[k] = (emptyBy[k] || 0) + 1;
            }
            // unbalanced markup is the failure mode that silently wrecks a print
            const open = (res.body.match(/<(ol|ul|table|div|li)\b/g) || []).length;
            const close = (res.body.match(/<\/(ol|ul|table|div|li)>/g) || []).length;
            if (open !== close) { fails++; console.log("UNBALANCED", tpl.id, open, close); }
            if (/undefined|NaN|\[object/.test(res.body + res.key)) {
              fails++; console.log("PLACEHOLDER LEAK", tpl.id, "L" + L.level, "u" + unit.number);
            }
          });
        });
      });
    });
  });
});

console.log("\n" + cells + " render combinations, " + fails + " failures, " + empties + " graceful-empty");
const keys = Object.keys(emptyBy);
if (keys.length) { console.log("\nEmpty-state cases (should be explainable):"); keys.slice(0, 20).forEach(k => console.log("  " + k)); }
console.log(fails ? "\nFAIL" : "\nALL RENDER CHECKS PASS");
