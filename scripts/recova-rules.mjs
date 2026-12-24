// The rules every change to Recova must follow, checked on what the change adds. No packages needed.
//   node scripts/recova-rules.mjs              compare with main
//   node scripts/recova-rules.mjs --base <ref> compare with something else
//   node scripts/recova-rules.mjs --pr         check the words of the pull request (GitHub only)
// If a line must stay, end it with a comment that says why:  recova-allow: why
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";

const args = process.argv.slice(2), problems = [];
const say = (what, where, fix) => problems.push({ what, where, fix });
const git = (...words) => execFileSync("git", words, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
const finish = (good) => {
  if (!problems.length) { console.log(good); return; }
  for (const { what, where, fix } of problems) {
    console.log(`\n✖ ${what}\n  ${where}\n  ${fix}`);
    const at = where.match(/^(.+?):(\d+)$/); if (process.env.GITHUB_ACTIONS) console.log(`::error ${at ? `file=${at[1]},line=${at[2]},` : ""}title=${what}::${fix}`);
  }
  console.log(`\n${problems.length} ${problems.length === 1 ? "thing" : "things"} to fix. The rules are in AGENTS.md.`); process.exitCode = 1;
};

if (args.includes("--pr")) {
  const { pull_request: pr } = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, "utf8")), body = (pr.body ?? "").replace(/<!--[\s\S]*?-->/g, "").trim(), title = pr.title.trim();
  const files = git("diff", "--name-only", `${pr.base.sha}...${pr.head.sha}`).split("\n").filter(Boolean), seen = files.some((file) => /^(src|frontend\/src)\/.*\.(tsx|css)$/.test(file) && !/\.test\./.test(file));
  if (title.split(/\s+/).length < 3 || /^(update|updates|fix|fixes|changes|wip|misc|test|final)\b[\s\w]{0,8}$/i.test(title)) say("The title does not say what changed", title || "(empty)", "Write one plain line, such as “Show the next session on the doctor's Home”.");
  if (body.length < 60) say("The description is missing", "Description", "Say what changed and why, in a few lines.");
  const checked = body.match(/^#+\s*(?:how it was )?checked\b.*\n([\s\S]*?)(?=^#+\s|$(?![\s\S]))/im)?.[1]?.trim();
  if (!checked || checked.length < 15) say("It does not say how this was checked", "Description", "Add a “## Checked” part: what you ran, what you looked at, and what you could not try.");
  if (seen && !/!\[[^\]]*\]\(|<img\s|user-images|user-attachments|No visible change/i.test(body)) say("A screen changed, but there is no picture", "Description", "Add pictures on a phone and a computer. If nothing looks different, write “No visible change”.");
  finish("The pull request explains itself.");
} else {
  // What this change adds, compared with where it left main.
  const asked = args[args.indexOf("--base") + 1], wanted = args.includes("--base") && asked && !/^0+$/.test(asked) ? asked : "origin/main";
  let base; for (const ref of [wanted, "origin/main", "HEAD~1"]) try { base = git("merge-base", ref, "HEAD").trim(); if (base === git("rev-parse", "HEAD").trim() && ref !== "HEAD~1" && process.env.CI) continue; break; } catch { /* try the next */ }
  if (!base) { console.log("Nothing to compare with."); process.exit(0); }
  const against = process.env.CI ? [base, "HEAD"] : [base], names = git("diff", "--name-status", "-M", ...against).split("\n").filter(Boolean).map((line) => line.split("\t")).map(([kind, ...paths]) => ({ kind: kind[0], file: paths.at(-1) }));
  const here = names.filter(({ kind }) => kind !== "D").map(({ file }) => file), gone = names.filter(({ kind }) => kind === "D").map(({ file }) => file);
  const code = (file) => /\.(m?[jt]sx?|cjs|py)$/.test(file), test = (file) => /(^|\/)(tests?|__tests__|e2e)\/|\.(test|spec)\./.test(file), own = (file) => /recova-(rules|design|ready|pages|audit)\.mjs$|^design\/(rules|check|ready|pages|audit)\.mjs$/.test(file), written = (file) => /\.(md|mdx|mdc|txt)$/.test(file), locked = (file) => /(pnpm-lock\.yaml|package-lock\.json|yarn\.lock)$/.test(file);

  const LINES = [
    ["A secret is written in the code", (file) => !locked(file) && !own(file), /gsk_[A-Za-z0-9]{30,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|\bsk-[A-Za-z0-9_-]{32,}|AIza[0-9A-Za-z_-]{35}|AKIA[0-9A-Z]{16}|xox[baprs]-[0-9A-Za-z-]{20,}|\bre_[A-Za-z0-9]{8}_[A-Za-z0-9]{20,}|\beyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/, "Take it out, change that key at once, and read it from an environment variable."],
    ["A private key is written in the code", (file) => !own(file), /-----BEGIN [A-Z ]*PRIVATE KEY-----(?!.*(?:\.\.\.|your|YOUR|<))/, "Take it out, make a new key, and read it from an environment variable."],
    ["A database address has its password in it", (file) => !test(file) && !own(file) && !/\.ya?ml$|\.example$/.test(file), /\b(?:postgres(?:ql)?(?:\+\w+)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^\s:@/]+:(?!\$|<|\{|password@|pass@|postgres@)[^\s@]{4,}@(?!localhost|127\.0\.0\.1|db[:/]|postgres[:/])/, "Read it from an environment variable."],
    ["A merge was left half done", () => true, /^(<{7}|>{7})( |$)/, "Finish the merge and remove the marks."],
    ["Type errors were switched off", (file) => code(file) && !own(file), /ignoreBuildErrors\s*:\s*true|ignoreDuringBuilds\s*:\s*true|@ts-nocheck|@ts-ignore/, "Fix the type instead. AGENTS.md rule 13."],
    ["A lint rule was switched off with no reason", (file) => /\.[jt]sx?$/.test(file) && !own(file), /eslint-disable(?!.*\s--\s*\S{3})/, "Fix it, or add “ -- ” and the reason on the same line."],
    ["A test was switched off", (file) => test(file), /\b(?:test|it|describe)\.(?:skip|only)\b|\bxit\(|\bxdescribe\(|@pytest\.mark\.skip(?!if)(?!\(reason=)/, "Make the test pass, or remove it and say why in the pull request."],
    ["A check was told to pass anyway", (file) => /^\.github\/workflows\//.test(file), /continue-on-error:\s*true|\|\|\s*true\b/, "A check that cannot fail is not a check."],
    ["A public call room", (file) => code(file) && !test(file) && !own(file) && !/next\.config\./.test(file), /meet\.jit\.si|\broom["']?\s*:\s*["']\*["']/, "Use the signed room for this session. AGENTS.md rule 6."],
    ["A time lost its time zone", (file) => file.endsWith(".py") && !test(file), /\.replace\(\s*tzinfo\s*=\s*None\s*\)|datetime\.utcnow\(\)/, "Use utc_now() or normalize_datetime_to_utc(). AGENTS.md rule 3."],
    ["Every website is let in", (file) => file.endsWith(".py") && !test(file), /allow_origins\s*=\s*\[\s*["']\*["']\s*\]/, "List the Recova addresses."],
    ["A password or token would be printed", (file) => code(file) && !test(file) && !own(file), /(?:console\.\w+|print|logger?\.\w+)\([^)]*\b(?:password|access_token|refresh_token|secret_key)\b(?!["'\s]*(?:is|was|must|not|missing|required|reset|changed|failed))/i, "Never log a password or a token."],
    ["Made-up data in the app", (file) => /(^|\/)(src|app)\//.test(file) && code(file) && !test(file) && !own(file), /\b(?:const|let|var)\s+(?:mock|dummy|fake|sample|demo)[A-Z_]\w*\s*[:=]|\b(?:MOCK|DUMMY|FAKE)_[A-Z]+\b|[Ll]orem ipsum/, "Use the real answer, or show that there is nothing yet. AGENTS.md rule 15."],
    ["The browser's own pop-up or list", (file) => /\.[jt]sx$/.test(file) && /(^|\/)src\//.test(file) && !test(file) && !/recova-ui\//.test(file), /(?<![\w.])(?:window\.)?(?:alert|confirm|prompt)\(\s*["'`]|<select[\s>]/, "Use askRecova, tellRecova or RecovaSelect."],
  ];
  const added = git("diff", "--unified=0", "--no-color", "--no-ext-diff", "-M", ...against); let file = "", at = 0; const shown = new Map();
  for (const line of added.split("\n")) {
    if (line.startsWith("+++ ")) { file = line.slice(6); continue; }
    const hunk = line.match(/^@@ -\S+ \+(\d+)/); if (hunk) { at = +hunk[1]; continue; }
    if (!line.startsWith("+") || !file) continue;
    const text = line.slice(1).replace(/\r$/, "");
    for (const [what, where, wrong, fix] of LINES) if (where(file) && wrong.test(text) && !/recova-allow:\s*\S{3}/.test(text) && !(written(file) && !/secret|key|password/i.test(what))) { const n = (shown.get(what) ?? 0) + 1; shown.set(what, n); if (n <= 5) say(what, `${file}:${at}`, fix); }
    at++;
  }

  for (const name of here) {
    if (/(^|\/)\.env(\.(?!example$|sample$|template$)[\w.]+)?$|\.(pem|p12|pfx|key)$|(^|\/)id_(rsa|ed25519)$/.test(name)) say("A file that holds secrets", name, "Remove it from the change, and make new keys if they were real.");
    else if (/\.(db|sqlite3?|dump)$|(^|\/)(node_modules|\.next|__pycache__)\//.test(name)) say("A file that is made on your computer", name, "Remove it and add it to .gitignore.");
    else if (/(^|\/)(package-lock\.json|yarn\.lock|bun\.lockb?)$/.test(name) && fs.existsSync(name.replace(/[^/]+$/, "pnpm-lock.yaml"))) say("The wrong package manager", name, "This repository uses pnpm. Undo this file.");
    else if (fs.existsSync(name) && fs.statSync(name).isFile() && fs.statSync(name).size > (/^public\//.test(name) ? 12 : 2.5) * 1024 * 1024) say("A very large file", name, "Make it smaller, or keep it somewhere else.");
  }
  if (here.includes("package.json") && fs.existsSync("pnpm-lock.yaml") && !here.includes("pnpm-lock.yaml")) {
    const parts = (text) => { const { dependencies, devDependencies } = JSON.parse(text); return JSON.stringify([dependencies, devDependencies]); };
    if (parts(git("show", `${base}:package.json`)) !== parts(fs.readFileSync("package.json", "utf8"))) say("Packages changed but the lock file did not", "package.json", "Run pnpm install and include pnpm-lock.yaml.");
  }
  const lost = gone.filter(test); if (lost.length > here.filter((name) => test(name) && names.some((one) => one.file === name && one.kind === "A")).length) say("Tests were removed", lost.slice(0, 5).join(", "), "Put them back, or replace them with tests for what the code does now.");

  // Parts that are copied from recova-packages are only changed there.
  const LIST = "docs/design/copied.json";
  if (fs.existsSync(LIST)) for (const [name, print] of Object.entries(JSON.parse(fs.readFileSync(LIST, "utf8")))) {
    const now = fs.existsSync(name) ? createHash("sha256").update(fs.readFileSync(name, "utf8").replaceAll("\r\n", "\n")).digest("hex").slice(0, 16) : null;
    if (now !== print) say("A shared Recova file was changed here", name, "Change it in recova-packages, then run node kit/sync.mjs for this app.");
  }
  finish(`Every rule is kept. ${here.length} ${here.length === 1 ? "file" : "files"} looked at.`);
}
