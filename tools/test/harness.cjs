/* Loads the browser-global scripts into one scope so they can be exercised
   from node, exactly as the page loads them. */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");

/* The script list comes from index.html rather than being repeated here, so a
   new level file is picked up by the tests the moment the page loads it. */
function scripts() {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const out = [];
  const re = /<script src="([^"]+)"><\/script>/g;
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  if (!out.length) throw new Error("no <script src> tags found in index.html");
  return out;
}

/* Everything except the app shell - the pure logic layers. */
function logicScripts() {
  return scripts().filter(function (f) { return f !== "js/app.js"; });
}

function load(files) {
  const list = files || logicScripts();
  const src = list.map(function (f) {
    return "/* ==== " + f + " ==== */\n" + fs.readFileSync(path.join(ROOT, f), "utf8");
  }).join("\n;\n");

  const names = ["COURSE", "CURRICULUM", "useLevel", "levelByNumber", "defineLevel",
    "RULE", "CLOZE", "rules", "makeRng", "seedFromString",
    "buildPool", "stratifiedSample", "corrupt", "corruptions", "TEMPLATES", "esc",
    "buildPrompt", "buildUnitPrompt", "validateBank", "validateUnit", "mergeIntoBank",
    "mergeUnit", "normalise", "slug", "parseLoose", "toDataJs", "unitToDataJs",
    "detectPayload", "exportCourse", "importCourse", "syllables", "buildCrossword",
    "sentenceCapabilities", "GENERIC_ERROR_RULES", "pick", "writeLines"];

  const fn = new Function(src + "\nreturn {" +
    names.map(function (n) { return n + ": typeof " + n + " !== 'undefined' ? " + n + " : undefined"; }).join(",") +
    "};");
  return fn();
}

module.exports = { load: load, scripts: scripts, logicScripts: logicScripts, ROOT: ROOT };
