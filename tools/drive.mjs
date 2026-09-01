/* Google Drive upload for the batch renderer.
 *
 * The PDFs are good because Chromium renders them, so the upload happens here,
 * after rendering, rather than from the browser - a web page cannot script its
 * own print-to-PDF, and rebuilding the pages with a JavaScript PDF library
 * loses the writing rules and the embedded fonts.
 *
 * SETUP, once:
 *   1. console.cloud.google.com -> new project -> enable the Google Drive API
 *   2. Credentials -> Create credentials -> OAuth client ID -> Desktop app
 *   3. Download the JSON, save it as tools/google-credentials.json
 *   4. Run any render with --drive. A browser opens once; approve it.
 *
 * The refresh token is cached in tools/google-token.json. Both files are
 * gitignored - they are this machine's keys, not the project's.
 */

import fs from "fs";
import path from "path";
import http from "http";
import { spawn } from "child_process";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const CREDENTIALS = path.join(here, "google-credentials.json");
const TOKEN = path.join(here, "google-token.json");

/* Full drive scope, because the whole point is writing into a folder the
   school already has - typically one on a Shared Drive. The narrower
   drive.file scope only reaches files this tool created itself, so it cannot
   put anything into an existing folder you paste the ID of. */
const SCOPES = ["https://www.googleapis.com/auth/drive"];

export function driveConfigured() {
  return fs.existsSync(CREDENTIALS);
}

export function setupHelp() {
  return [
    "Google Drive upload is not set up yet. One-off, about two minutes:",
    "",
    "  1. https://console.cloud.google.com  ->  new project",
    "  2. APIs & Services -> Library -> enable 'Google Drive API'",
    "  3. APIs & Services -> Credentials -> Create credentials",
    "     -> OAuth client ID -> Application type: Desktop app",
    "  4. Download JSON, save it as:",
    "     " + CREDENTIALS,
    "",
    "Then run the same command again and approve the browser prompt once.",
  ].join("\n");
}

function openBrowser(url) {
  const cmd = process.platform === "win32" ? "cmd"
    : process.platform === "darwin" ? "open" : "xdg-open";
  const args = process.platform === "win32" ? ["/c", "start", "", url] : [url];
  try { spawn(cmd, args, { detached: true, stdio: "ignore" }).unref(); }
  catch { /* the URL is printed anyway */ }
}

/* The installed-app flow with a loopback redirect. Google deprecated the
   copy-the-code-out-of-the-browser flow, so this listens on 127.0.0.1 and
   catches the redirect itself. */
async function authorize(OAuth2Client) {
  const raw = JSON.parse(fs.readFileSync(CREDENTIALS, "utf8"));
  const conf = raw.installed || raw.web;
  if (!conf) throw new Error("google-credentials.json is not an OAuth client file (no 'installed' key). Create a Desktop app client.");

  if (fs.existsSync(TOKEN)) {
    const client = new OAuth2Client(conf.client_id, conf.client_secret, "http://127.0.0.1");
    client.setCredentials(JSON.parse(fs.readFileSync(TOKEN, "utf8")));
    return client;
  }

  const server = http.createServer();
  await new Promise((res) => server.listen(0, "127.0.0.1", res));
  const port = server.address().port;
  const redirect = `http://127.0.0.1:${port}`;
  const client = new OAuth2Client(conf.client_id, conf.client_secret, redirect);

  const url = client.generateAuthUrl({ access_type: "offline", scope: SCOPES, prompt: "consent" });
  console.log("\nApprove Drive access in the browser window that just opened.");
  console.log("If it did not open, paste this into a browser:\n  " + url + "\n");
  openBrowser(url);

  const code = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timed out waiting for the browser (5 minutes)")), 300000);
    server.on("request", (req, res) => {
      const q = new URL(req.url, redirect).searchParams;
      const got = q.get("code");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<h2 style='font:600 18px system-ui;padding:40px'>" +
        (got ? "Approved. You can close this tab." : "No code received - try again.") + "</h2>");
      clearTimeout(timer);
      if (got) resolve(got); else reject(new Error(q.get("error") || "no code in the redirect"));
    });
  }).finally(() => server.close());

  const { tokens } = await client.getToken(code);
  client.setCredentials(tokens);
  fs.writeFileSync(TOKEN, JSON.stringify(tokens, null, 2));
  console.log("Saved the token to " + path.basename(TOKEN) + " - you will not be asked again.\n");
  return client;
}

export async function driveClient() {
  const { google } = await import("googleapis");
  const { OAuth2Client } = await import("google-auth-library");
  const auth = await authorize(OAuth2Client);
  return google.drive({ version: "v3", auth });
}

/* Shared Drives need these flags on every call, and a school's worksheets
   folder is almost always on one. */
const SHARED = { supportsAllDrives: true, includeItemsFromAllDrives: true };

function escapeQuery(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

/* Find a subfolder by name, or make it. Mirrors --folders locally. */
export async function ensureFolder(drive, name, parentId) {
  const q = [
    "mimeType = 'application/vnd.google-apps.folder'",
    "trashed = false",
    `name = '${escapeQuery(name)}'`,
    parentId ? `'${escapeQuery(parentId)}' in parents` : null,
  ].filter(Boolean).join(" and ");

  const found = await drive.files.list({
    q, fields: "files(id,name)", pageSize: 1, corpora: "allDrives", ...SHARED,
  });
  if (found.data.files.length) return found.data.files[0].id;

  const made = await drive.files.create({
    requestBody: {
      name,
      mimeType: "application/vnd.google-apps.folder",
      parents: parentId ? [parentId] : undefined,
    },
    fields: "id",
    ...SHARED,
  });
  return made.data.id;
}

/* Upload, replacing any file of the same name already in the folder.
   Re-rendering the same worksheet should update it, not litter the folder with
   "Unit-3-pack (1).pdf". Returns the Drive link. */
export async function uploadPdf(drive, filePath, folderId) {
  const name = path.basename(filePath);
  const media = { mimeType: "application/pdf", body: fs.createReadStream(filePath) };

  const existing = await drive.files.list({
    q: `name = '${escapeQuery(name)}' and '${escapeQuery(folderId)}' in parents and trashed = false`,
    fields: "files(id)", pageSize: 1, corpora: "allDrives", ...SHARED,
  });

  if (existing.data.files.length) {
    const res = await drive.files.update({
      fileId: existing.data.files[0].id, media, fields: "id,webViewLink", ...SHARED,
    });
    return { link: res.data.webViewLink, replaced: true };
  }

  const res = await drive.files.create({
    requestBody: { name, parents: [folderId] },
    media, fields: "id,webViewLink", ...SHARED,
  });
  return { link: res.data.webViewLink, replaced: false };
}

/* Turn whatever the teacher pasted into a folder id. Accepts a bare id or any
   of the URL shapes Drive puts in the address bar. */
export function folderIdFrom(value) {
  const s = String(value || "").trim();
  if (!s) return null;
  const m = s.match(/\/folders\/([A-Za-z0-9_-]+)/) || s.match(/[?&]id=([A-Za-z0-9_-]+)/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{10,}$/.test(s) ? s : null;
}
