/* The parts of the Drive hook that can be checked without a Google account.
   The OAuth exchange and the upload itself need real credentials and a browser,
   so they are not covered here - what is covered is that the tool refuses
   clearly rather than crashing, and that whatever the teacher pastes as a
   folder is understood. */
const path = require("path");
const fs = require("fs");
const ROOT = path.resolve(__dirname, "..", "..");

let pass = 0, fail = 0;
function ok(n, c, x) { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n + (x ? "  -> " + x : "")); } }

(async function () {
  const drive = await import("file://" + path.join(ROOT, "tools", "drive.mjs").replace(/\\/g, "/"));

  console.log("\n== drive: reading a pasted folder ==");
  const id = "1AbC_defGHI-jkl123";
  ok("full folder URL", drive.folderIdFrom("https://drive.google.com/drive/folders/" + id) === id);
  ok("URL with query", drive.folderIdFrom("https://drive.google.com/drive/folders/" + id + "?usp=sharing") === id);
  ok("open?id= form", drive.folderIdFrom("https://drive.google.com/open?id=" + id) === id);
  ok("bare id", drive.folderIdFrom(id) === id);
  ok("surrounding spaces", drive.folderIdFrom("  " + id + "  ") === id);
  ok("junk rejected", drive.folderIdFrom("my worksheets folder") === null);
  ok("empty rejected", drive.folderIdFrom("") === null);
  ok("undefined rejected", drive.folderIdFrom(undefined) === null);

  console.log("\n== drive: refusing clearly ==");
  const credentials = path.join(ROOT, "tools", "google-credentials.json");
  const hadCredentials = fs.existsSync(credentials);
  ok("reports unconfigured when there are no credentials",
    hadCredentials ? true : drive.driveConfigured() === false);
  const help = drive.setupHelp();
  ok("setup help names the file to create", help.includes("google-credentials.json"));
  ok("setup help names the API to enable", /Google Drive API/.test(help));
  ok("setup help names the client type", /Desktop app/.test(help));

  console.log("\n== render.mjs wiring ==");
  const src = fs.readFileSync(path.join(ROOT, "tools", "render.mjs"), "utf8");
  ok("--drive is documented in --help", /--drive/.test(src.split("if (args.help)")[1] || ""));
  ok("upload happens after rendering, not instead of it",
    src.indexOf("MB total, in") < src.indexOf("drive.uploadPdf"));
  ok("a failed upload still leaves the PDFs on disk",
    /The PDFs are still on disk/.test(src));
  ok("credentials are gitignored",
    /tools\/google-credentials\.json/.test(fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8")));
  ok("tokens are gitignored",
    /tools\/google-token\.json/.test(fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8")));

  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
