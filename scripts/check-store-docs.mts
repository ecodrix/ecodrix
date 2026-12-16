/**
 * Runs every erix-store docs sample (src/lib/docs/store.ts) against a LOCAL store and
 * compares each output with src/lib/docs/store-outputs.json. `--write` records the
 * outputs instead (that is how the real output gets into the docs).
 *
 *   npx tsx scripts/check-store-docs.mts --env <file> [--write] [--only <sample id>]
 *
 * The env file sets ERIX_STORE_URL (localhost only) and one store key per fixture:
 * KEY_MAIN (unlocked), KEY_LOCKED (locked to "acme"), KEY_REVOKED, KEY_PAUSED (project
 * suspended), KEY_RATE (20 requests a minute) and KEY_SMALL (1 KB values, 2 keys).
 * Make it with `bash ../erix-store/scripts/store-docs-fixtures.sh` (local store running);
 * it writes ~/.config/erix/store-docs.env, outside any git checkout.
 * ERIX_STORE_SDK points at the client package (default ../erix-store/sdk). Keys reach
 * the samples through the environment only and are never printed.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { type FixtureKey, STORE_CLIENT, STORE_EXAMPLES, type StoreExample } from "../src/lib/docs/store";

const ROOT = resolve(import.meta.dirname, "..");
const OUT_FILE = join(ROOT, "src/lib/docs/store-outputs.json");
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const WRITE = args.includes("--write");
const ONLY = flag("--only");

const envFile = flag("--env");
if (envFile) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^(?:export\s+)?([A-Z_]+)=(.*)$/);
    if (m) process.env[m[1]] = m[2];
  }
}
const STORE_URL = process.env.ERIX_STORE_URL ?? "";
let host = "";
try {
  host = new URL(STORE_URL).hostname;
} catch {
  // refused just below
}
if (!["localhost", "127.0.0.1", "[::1]"].includes(host)) {
  console.error("ERIX_STORE_URL must be a local store (localhost). These samples write data.");
  process.exit(1);
}
const KEYS: Record<FixtureKey | "main", string | undefined> = {
  main: process.env.KEY_MAIN,
  locked: process.env.KEY_LOCKED,
  revoked: process.env.KEY_REVOKED,
  paused: process.env.KEY_PAUSED,
  rate: process.env.KEY_RATE,
  small: process.env.KEY_SMALL,
};
for (const [name, key] of Object.entries(KEYS)) {
  if (!key?.startsWith("erix_st_")) {
    console.error(`Missing KEY_${name.toUpperCase()} (an erix_st_ key) in the environment.`);
    process.exit(1);
  }
}

// A throwaway folder where `@ecodrix/erix-store` resolves to the client package.
const SDK = resolve(process.env.ERIX_STORE_SDK ?? join(ROOT, "../erix-store/sdk"));
const WORK = mkdtempSync(join(tmpdir(), "store-docs-"));
mkdirSync(join(WORK, "node_modules/@ecodrix"), { recursive: true });
mkdirSync(join(WORK, "node_modules/@types"), { recursive: true });
symlinkSync(SDK, join(WORK, "node_modules/@ecodrix/erix-store"));
symlinkSync(join(ROOT, "node_modules/@types/node"), join(WORK, "node_modules/@types/node"));
writeFileSync(
  join(WORK, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      target: "es2022",
      module: "nodenext",
      moduleResolution: "nodenext",
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: ["node"],
    },
    include: ["*.mts"],
  }),
);

const MASKS: [RegExp, string][] = [
  [/\b[a-z0-9]{8}-[a-z0-9]{8}\b/g, "<id>"],
  [/\b1\d{12}\b/g, "<ms>"],
  [/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/g, "<date>"],
];
const mask = (s: string, ex: StoreExample) => {
  let out = s;
  for (const [re, to] of MASKS) out = out.replace(re, to);
  for (const re of ex.mask ?? []) out = out.replace(re, "<varies>");
  return out;
};
const clean = (s: string) =>
  s
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trimEnd();

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Empty one namespace before a run (for fixtures that can't use a fresh namespace). */
async function flush(key: string, tenant: string) {
  const res = await fetch(`${STORE_URL}/cmd`, {
    method: "POST",
    headers: { "x-erix-key": key, "x-tenant-id": tenant, "content-type": "application/json" },
    body: JSON.stringify({ cmd: "FLUSHDB", args: [] }),
  });
  if (!res.ok) throw new Error(`FLUSHDB failed: ${res.status}`);
}

function tsProgram(ex: StoreExample, rename: (s: string) => string): string {
  if (ex.full) return rename(ex.ts);
  const lines = ex.ts.split("\n");
  const imports = lines.filter((l) => /^import .+ from ".+";$/.test(l));
  const body = lines.filter((l) => !imports.includes(l)).join("\n");
  return rename(`${imports.join("\n")}\n${STORE_CLIENT}\n\n${body.trim()}\n\nawait store.close();\n`);
}

/** cURL gets the two values (STORE_HTTP_URL, STORE_KEY); TypeScript the one-line ERIX_STORE_URL for `ns`. */
function run(cmd: string, argv: string[], key: string, label: string, ns: string) {
  const r = spawnSync(cmd, argv, {
    cwd: WORK,
    encoding: "utf8",
    timeout: 60_000,
    env: {
      NODE_ENV: "development",
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      STORE_HTTP_URL: STORE_URL,
      STORE_KEY: key,
      ERIX_STORE_URL: `erix://${ns}:${key}@${new URL(STORE_URL).host}?tls=false`,
    },
  });
  // A cURL sample may end on a non-zero code on purpose (a timed-out stream); judge it by its output.
  if (r.status !== 0 && !(cmd === "bash" && r.stdout))
    throw new Error(`${label} exited ${r.status}: ${(r.stderr || r.error?.message || "").slice(0, 400)}`);
  return r.stdout;
}

const previous: Record<string, { ts: string; curl: string }> = JSON.parse(readFileSync(OUT_FILE, "utf8"));
const recorded: Record<string, { ts: string; curl: string }> = { ...previous };
const examples = STORE_EXAMPLES.filter((e) => !ONLY || e.id === ONLY);
let failed = 0;
let lastRate = 0;
const files: string[] = [];

for (const ex of examples) {
  const fixture = ex.key ?? "main";
  const key = KEYS[fixture] as string;
  const out = { ts: "", curl: "" };
  for (const variant of ["curl", "ts"] as const) {
    // Unlocked samples run in a fresh namespace each time, so runs never see each other's data.
    const nonce = `r${Date.now().toString(36)}${variant}`;
    const fresh = fixture === "main";
    const rename = (s: string) =>
      fresh ? s.replace(/\bacme\b/g, `acme_${nonce}`).replace(/\bglobex\b/g, `globex_${nonce}`) : s;
    const unrename = (s: string) =>
      fresh ? s.replaceAll(`acme_${nonce}`, "acme").replaceAll(`globex_${nonce}`, "globex") : s;
    if (fixture === "locked" || fixture === "small") await flush(key, "acme");
    if (fixture === "rate") {
      // The limit counts per minute from the first request: start every run in a new window.
      const wait = lastRate ? 61_000 - (Date.now() - lastRate) : 61_000;
      if (wait > 0) {
        console.log(`…     waiting ${Math.ceil(wait / 1000)} s for a new rate window`);
        await sleep(wait);
      }
      lastRate = Date.now();
    }
    try {
      let raw: string;
      if (variant === "curl") {
        raw = run("bash", ["-c", rename(ex.curl)], key, `${ex.id} (curl)`, fresh ? `acme_${nonce}` : "acme");
      } else {
        const file = `${ex.id}.mts`;
        writeFileSync(join(WORK, file), tsProgram(ex, rename));
        files.push(file);
        raw = run(process.execPath, [file], key, file, fresh ? `acme_${nonce}` : "acme");
      }
      out[variant] = clean(unrename(raw));
    } catch (err) {
      failed++;
      console.log(`FAIL  ${ex.id} (${variant}): ${(err as Error).message}`);
      continue;
    }
    const want = previous[ex.id]?.[variant];
    if (WRITE) {
      console.log(`RAN   ${ex.id} (${variant})`);
    } else if (want !== undefined && mask(want, ex) === mask(out[variant], ex)) {
      console.log(`PASS  ${ex.id} (${variant})`);
    } else {
      failed++;
      console.log(`FAIL  ${ex.id} (${variant}): output differs from store-outputs.json`);
      console.log(`  expected:\n${mask(want ?? "(none)", ex).replace(/^/gm, "    ")}`);
      console.log(`  actual:\n${mask(out[variant], ex).replace(/^/gm, "    ")}`);
    }
  }
  if (out.ts && out.curl) recorded[ex.id] = out;
}

// Typecheck every TypeScript sample as the reader would write it, with the client's own types.
const tsc = spawnSync(join(ROOT, "node_modules/.bin/tsc"), ["-p", WORK], { encoding: "utf8" });
if (tsc.status === 0) console.log(`PASS  typecheck (${files.length} TypeScript programs)`);
else {
  failed++;
  console.log(`FAIL  typecheck:\n${tsc.stdout.replaceAll(WORK, "").slice(0, 2000)}`);
}

if (WRITE && !failed) {
  const ordered = Object.fromEntries(STORE_EXAMPLES.filter((e) => recorded[e.id]).map((e) => [e.id, recorded[e.id]]));
  writeFileSync(OUT_FILE, `${JSON.stringify(ordered, null, 2)}\n`);
  console.log(`wrote ${Object.keys(ordered).length} outputs to src/lib/docs/store-outputs.json`);
}
rmSync(WORK, { recursive: true, force: true });
console.log(failed ? `RESULT: ${failed} failed` : `RESULT: all ${examples.length * 2} samples passed`);
process.exit(failed ? 1 : 0);
