/* Batch-render worksheets to PDF files, without the print dialog.
 *
 *   node tools/render.mjs --unit=u3 --recycle=all --t=vocab-gapfill,grammar-cloze
 *   node tools/render.mjs --unit=u3 --t=all --split --out="G:/Shared drives/KS2/Worksheets"
 *
 * This is the prerequisite for every "get these into Drive" option - once a
 * PDF exists as a file, putting it in Drive is either a copy, a sync, or an
 * API call. It drives the same page a teacher uses, so what lands in the file
 * is exactly what they previewed.
 *
 * --out pointed at a Google Drive for Desktop folder is, for most schools,
 * the entire integration. See the README.
 */

import fs from "fs";
import path from "path";
import os from "os";
import vm from "vm";
import { fileURLToPath, pathToFileURL } from "url";
import { spawnSync } from "child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");

/* The list of browser scripts comes from index.html rather than being repeated
   here, so adding a level file (or any other script) cannot leave this tool
   loading a different course from the one the page shows. */
function browserScripts(exclude) {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const out = [];
  const re = /<script src="([^"]+)"><\/script>/g;
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out.filter((f) => !(exclude || []).includes(f));
}

/* ---- the curriculum, for sensible filenames, and the template list ----
   Both are read from the same source the browser uses, so this script cannot
   drift out of step with the app the way a hardcoded list does. */
const src = browserScripts(["js/authoring.js", "js/app.js"])
  .map((f) => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(src + ";globalThis.__api={COURSE,useLevel,TEMPLATES};", ctx);
const { COURSE, useLevel, TEMPLATES } = ctx.__api;

/* ---- args ---- */
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v === undefined ? true : v];
  })
);

if (args.help) {
  console.log(`
  --level=3          level number (default: 3)
  --unit=L3u3        unit id (default: first)     --all-units  every unit
  --recycle=all      0 | 1 | 2 | all              --diff=1..3
  --t=a,b,c          template ids, or "all"
  --seed=3B-monday   --count=8                    --keys
  --split            one PDF per worksheet instead of one packet
  --folders          put each unit in its own subfolder
  --out=DIR          where to write (default: tools/config.json, else tools/out)

  Google Drive:
  --drive            upload the PDFs to the folder in tools/config.json
  --drive=<id|url>   upload to this folder (paste the Drive folder URL)
                     Re-rendering replaces the file rather than duplicating it.
                     With --folders it makes one Drive subfolder per unit.
                     First run opens a browser once to approve access.

  Look:
  --line=solid|hand|dotted     writing rules ("hand" = handwriting guides)
  --lsize=sm|md|lg|xl          line height      --tsize=sm|md|lg   text size
  --ink=colour|low|bw          --paper=a4|letter
  --font=friendly|calm|geometric

  Templates: ${TEMPLATES.map((t) => t.id).join(", ")}

  Point --out at a Google Drive for Desktop folder and Drive does the rest.
  Save the path once in tools/config.json to stop retyping it.
  `);
  process.exit(0);
}

/* An optional tools/config.json keeps the school's Drive path in one place:
     { "out": "G:/Shared drives/KS2 English/Worksheets", "folders": true }
   Command-line flags still win. */
let config = {};
const configPath = path.join(here, "config.json");
if (fs.existsSync(configPath)) {
  try {
    config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  } catch (e) {
    console.error(`tools/config.json is not valid JSON (${e.message}) - ignoring it.`);
  }
}

/* ---- find a Chromium ---- */
const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = CANDIDATES.find((p) => { try { return fs.existsSync(p); } catch { return false; } });
if (!browser) {
  console.error("No Chrome or Edge found. Looked in:\n  " + CANDIDATES.join("\n  "));
  console.error("\nSet CHROME_PATH to the executable and try again.");
  process.exit(1);
}

/* ---- what to render ---- */
const ALL_TEMPLATES = TEMPLATES.map((t) => t.id);

/* Bridge is level 0, and `Number("0") || 3` is 3 - so the usual falsy-default
   idiom would make Bridge unreachable from the command line. */
const levelArg = args.level !== undefined ? args.level : config.level;
const levelNumber = (levelArg === undefined || levelArg === true) ? 3 : Number(levelArg);
if (!COURSE.levels.some((l) => l.level === levelNumber)) {
  console.error(`Unknown --level=${args.level}. Available: ${COURSE.levels.map((l) => l.level).join(", ")}`);
  process.exit(1);
}
const CURRICULUM = useLevel(levelNumber);

let units;
if (args["all-units"]) {
  units = CURRICULUM.units.slice();
} else {
  const unitId = args.unit || config.unit || CURRICULUM.units[0].id;
  const found = CURRICULUM.units.find((u) => u.id === unitId);
  if (!found) {
    console.error(`Unknown unit "${unitId}" in level ${levelNumber}. ` +
      `Available: ${CURRICULUM.units.map((u) => u.id).join(", ")}`);
    process.exit(1);
  }
  units = [found];
}

const templates = args.t === true || args.t === "all"
  ? ALL_TEMPLATES
  : String(args.t || "vocab-gapfill").split(",").map((s) => s.trim()).filter(Boolean);

const unknown = templates.filter((t) => !ALL_TEMPLATES.includes(t));
if (unknown.length) {
  console.error(`Unknown template(s): ${unknown.join(", ")}`);
  console.error(`Available: ${ALL_TEMPLATES.join(", ")}`);
  process.exit(1);
}

const seed = args.seed || config.seed || "batch";
const baseOut = path.resolve(String(args.out || config.out || path.join(here, "out")));
const useFolders = args.folders !== undefined ? Boolean(args.folders) : Boolean(config.folders);

/* Filenames a teacher can find in a Drive folder six weeks later: unit first,
   then what the sheet is, then the seed that reproduces it exactly. */
const slug = (s) => String(s).replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");

function urlFor(unit, list) {
  const page = pathToFileURL(path.join(root, "index.html"));
  const q = new URLSearchParams({
    lvl: String(levelNumber),
    unit: unit.id,
    t: list.join(","),
    seed,
    count: String(args.count || config.count || 8),
    keys: args.keys ? "1" : "0",
  });
  const recycle = args.recycle !== undefined ? args.recycle : config.recycle;
  const diff = args.diff !== undefined ? args.diff : config.diff;
  if (recycle !== undefined) q.set("recycle", String(recycle));
  if (diff !== undefined) q.set("diff", String(diff));

  // Look options, so a batch matches what the teacher previewed.
  const look = { font: "font", line: "line", lsize: "lsize", tsize: "tsize", ink: "ink", paper: "paper" };
  Object.keys(look).forEach((k) => {
    const v = args[k] !== undefined ? args[k] : config[k];
    if (v !== undefined && v !== true) q.set(look[k], String(v));
  });
  return page.href + "?" + q.toString();
}

/* Chromium scatters a profile directory and crash-dump temp files beside its
   output unless it is told where to put them. With --out pointed at a shared
   Drive folder, as the whole workflow suggests, that litter syncs to everyone
   in the school. Give it a scratch directory of its own instead. */
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "kke-render-"));
process.on("exit", () => {
  try { fs.rmSync(scratch, { recursive: true, force: true }); } catch { /* best effort */ }
});

function renderTo(file, unit, list) {
  // Render inside the scratch directory and move only the finished PDF into
  // place, so the destination never sees Chromium's intermediate .tmp files.
  const staged = path.join(scratch, path.basename(file));

  const res = spawnSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    // Chrome's normal startup kicks off several background network calls
    // (GCM registration, component update checks, domain reliability
    // pings). On a network that can't complete them cleanly - a school
    // proxy, a VPN, a sandboxed CI box - they hang rather than fail fast,
    // and --print-to-pdf never runs. Nothing here is needed for rendering
    // a local file to PDF, so it is all turned off.
    "--disable-background-networking",
    "--disable-sync",
    "--disable-component-update",
    "--disable-domain-reliability",
    "--disable-client-side-phishing-detection",
    "--no-service-autorun",
    "--host-resolver-rules=MAP * 127.0.0.1",
    `--user-data-dir=${path.join(scratch, "profile")}`,
    `--crash-dumps-dir=${scratch}`,
    `--disk-cache-dir=${path.join(scratch, "cache")}`,
    "--no-first-run",
    "--no-default-browser-check",
    `--print-to-pdf=${staged}`,
    urlFor(unit, list),
  ], { encoding: "utf8", timeout: 90000, cwd: scratch });

  if (!fs.existsSync(staged)) {
    console.error(`  FAILED ${path.basename(file)}`);
    if (res.stderr) console.error(res.stderr.split("\n").slice(0, 3).join("\n"));
    return 0;
  }

  // copy + unlink rather than rename: the scratch directory is on the system
  // temp drive, which is often not the drive --out points at.
  fs.copyFileSync(staged, file);
  fs.rmSync(staged, { force: true });
  return fs.statSync(file).size;
}

console.log(`Rendering with ${browser.split(/[\\/]/).pop()} into ${baseOut}\n`);

const written = [];
let bytes = 0;

for (const unit of units) {
  const dir = useFolders
    ? path.join(baseOut, `Unit ${unit.number} - ${unit.title}`)
    : baseOut;
  fs.mkdirSync(dir, { recursive: true });

  console.log(`Unit ${unit.number} — ${unit.title}`);
  const stem = `Unit-${unit.number}-${slug(unit.title)}`;

  const jobs = args.split
    ? templates.map((t) => ({ file: path.join(dir, `${stem}_${t}_${slug(seed)}.pdf`), list: [t] }))
    : [{ file: path.join(dir, `${stem}_pack_${slug(seed)}.pdf`), list: templates }];

  for (const job of jobs) {
    const size = renderTo(job.file, unit, job.list);
    if (size) {
      written.push({ file: job.file, unit });
      bytes += size;
      console.log(`  ${path.basename(job.file)}  ${(size / 1024).toFixed(0)} KB`);
    }
  }
}

console.log(`\n${written.length} file(s), ${(bytes / 1048576).toFixed(1)} MB total, in ${baseOut}`);

/* ---- Google Drive ----
   Rendering has to have finished before anything is uploaded, because the
   whole reason the upload lives here rather than in the browser is that these
   PDFs came out of Chromium. */
const driveTarget = args.drive !== undefined ? args.drive : config.drive;

if (driveTarget !== undefined && written.length) {
  const drive = await import("./drive.mjs");

  if (!drive.driveConfigured()) {
    console.error("\n" + drive.setupHelp());
    process.exit(1);
  }

  // --drive on its own means "the folder from tools/config.json"; --drive=<id>
  // or a pasted Drive URL overrides it for this run.
  const raw = driveTarget === true ? config.driveFolder : driveTarget;
  const rootId = drive.folderIdFrom(raw);
  if (!rootId) {
    console.error(
      "\nNo Drive folder given. Open the folder in Drive and paste its URL or id:\n" +
      '  node tools/render.mjs --drive="https://drive.google.com/drive/folders/1AbC..."\n' +
      '  or save it once as { "driveFolder": "1AbC..." } in tools/config.json'
    );
    process.exit(1);
  }

  try {
    const api = await drive.driveClient();
    console.log(`\nUploading to Drive folder ${rootId}`);

    // One Drive subfolder per unit when --folders is on, matching the local
    // layout, so the two never drift apart.
    const folderCache = new Map();
    let up = 0;

    for (const item of written) {
      let target = rootId;
      if (useFolders) {
        const name = `Unit ${item.unit.number} - ${item.unit.title}`;
        if (!folderCache.has(name)) folderCache.set(name, await drive.ensureFolder(api, name, rootId));
        target = folderCache.get(name);
      }
      const res = await drive.uploadPdf(api, item.file, target);
      up++;
      console.log(`  ${res.replaced ? "updated" : "uploaded"}  ${path.basename(item.file)}`);
      if (res.link) console.log(`            ${res.link}`);
    }

    console.log(`\n${up} file(s) in Drive.`);
  } catch (e) {
    console.error("\nDrive upload failed: " + e.message);
    console.error("The PDFs are still on disk in " + baseOut);
    process.exit(1);
  }
}
if (!written.length) process.exit(1);
