/**
 * erix-store developer docs (doc.ecodrix.com/store): how a project calls the store
 * with a key from the ECODrIx admin panel. Public facts only. Never put operator
 * commands, internal hosts, real keys or real tenant names here: samples use the
 * key erix_st_xxx, the URL from $STORE_HTTP_URL and the namespace "acme".
 *
 * Every runnable sample is executed against a local store by
 * `scripts/check-store-docs.mts`, which also writes the real output of each one to
 * `store-outputs.json` (`--write`). Change a sample, then run it with `--write`.
 */
import type { DocBlock } from "./docs";
import OUTPUTS from "./store-outputs.json";

/** Which local fixture key the checker uses for a sample (default: an unlocked key). */
export type FixtureKey = "locked" | "revoked" | "paused" | "rate" | "small";

/** A sample with a TypeScript and a cURL version, each run by the checker. */
export interface StoreExample {
  kind: "example";
  id: string;
  title: string;
  text?: string;
  ts: string;
  curl: string;
  /** The TypeScript sample is a whole program; otherwise the Quickstart client is prepended. */
  full?: boolean;
  key?: FixtureKey;
  /** Values that change on every run (besides ids and timestamps), masked when comparing. */
  mask?: RegExp[];
}

/** A code block that is not a call (an env file, an install line). Not run. */
export interface StoreCode {
  kind: "code";
  label: string;
  lang: string;
  code: string;
}

export interface StoreHeading {
  kind: "h2";
  id: string;
  text: string;
}

export type StoreItem = DocBlock | StoreExample | StoreCode | StoreHeading;

export interface StorePage {
  id: string;
  group: string;
  title: string;
  /** One line for the overview cards and search. */
  summary: string;
  body: StoreItem[];
}

/** The real output of each sample, as recorded by the checker. */
export function storeOutput(id: string): { ts: string; curl: string } {
  const out = (OUTPUTS as Record<string, { ts: string; curl: string }>)[id];
  return out ?? { ts: "(not run yet)", curl: "(not run yet)" };
}

/** The client every TypeScript sample after the Quickstart starts from. */
export const STORE_CLIENT = `import { createStore } from "@ecodrix/erix-store";

const store = createStore(); // reads ERIX_STORE_URL`;

/** The same client for a process that subscribes: it waits for the WebSocket. */
const STORE_CLIENT_WS = `import { createStore } from "@ecodrix/erix-store";

const store = createStore({ url: process.env.ERIX_STORE_URL!, transport: "ws" });`;

export const STORE_PACKAGE = "@ecodrix/erix-store";
export const STORE_MIN_VERSION = "1.1.0";

const HEADERS = `  -H "x-erix-key: $STORE_KEY" \\
  -H "x-tenant-id: acme" \\`;

/** One cURL call with the standard headers. `body` is sent as JSON in single quotes. */
function curl(path: string, body?: unknown, method?: string): string {
  const m = method ? ` -X ${method}` : "";
  const head = `curl -s -w '\\n'${m} "$STORE_HTTP_URL${path}" \\\n${HEADERS}`;
  if (body === undefined) return head.replace(/ \\$/, "");
  return `${head}\n  -H "content-type: application/json" \\\n  -d '${JSON.stringify(body)}'`;
}
const cmd = (name: string, ...args: unknown[]) => curl("/cmd", { cmd: name, args });
const all = (...calls: string[]) => calls.join("\n\n");
const tenant = (sample: string, id: string) => sample.replace('"x-tenant-id: acme"', `"x-tenant-id: ${id}"`);

const ex = (e: Omit<StoreExample, "kind">): StoreExample => ({ kind: "example", ...e });
const p = (text: string): DocBlock => ({ kind: "p", text });
const h2 = (id: string, text: string): StoreHeading => ({ kind: "h2", id, text });

const CATCH = `} catch (err) {
  if (!(err instanceof ErixStoreError)) throw err;
  console.log(err.status, err.code, err.message);
}`;

const quickstart: StorePage = {
  id: "quickstart",
  group: "Start",
  title: "Quickstart",
  summary: "From a key to your first SET and GET.",
  body: [
    p(
      "erix-store is ECODrIx's fast data service: keys and values, hashes, lists, sets, a cache, job queues and pub/sub. Your server calls it over HTTP or with the TypeScript client `@ecodrix/erix-store`. A queued job is safe on disk once `add` returns. Keys and cache entries are saved every few minutes, so keep them for fast state you can rebuild, not as your only copy.",
    ),
    h2("get-a-key", "1. Get a key from your admin"),
    p(
      "Keys come only from your ECODrIx admin, who creates them in the admin panel. There is no sign-up. Your admin gives you a **connection URL**, one line like `REDIS_URL`: `erix://<namespace>:<key>@<host>`. The namespace is your `x-tenant-id` (these pages use `acme`); the key starts with `erix_st_`. Your admin sees it once, so put it straight into your secret manager.",
    ),
    h2("set-env", "2. Put it in your server's environment"),
    p(
      "Only on the server. Never in browser code, a mobile app or a `NEXT_PUBLIC_*` variable: anyone who opens the page could read the key (the client refuses to run in a browser).",
    ),
    {
      kind: "code",
      label: ".env",
      lang: "text",
      code: "ERIX_STORE_URL=erix://acme:erix_st_xxx@<store host from your admin>",
    },
    p(
      'TLS is always on. A key locked to one namespace may leave the namespace out (`erix://erix_st_xxx@<host>`); the client then uses the WebSocket. **Two values instead:** cURL and older clients take the https URL and the key separately. The cURL samples on these pages read them from `STORE_HTTP_URL` and `STORE_KEY`; in TypeScript, `createStore({ url: "https://<host>", apiKey, tenant: "acme" })` works as before.',
    ),
    {
      kind: "code",
      label: "Two values (cURL)",
      lang: "text",
      code: "STORE_HTTP_URL=https://<store host from your admin>\nSTORE_KEY=erix_st_xxx",
    },
    h2("first-call", "3. Make your first call"),
    p(
      `For TypeScript, install the client (version ${STORE_MIN_VERSION} or later), save the sample as \`first-call.mts\` and run \`node first-call.mts\` (Node 23.6 or later) or \`npx tsx first-call.mts\`. For cURL, export the two values in your shell first.`,
    ),
    { kind: "code", label: "Install", lang: "text", code: `npm install ${STORE_PACKAGE}@^${STORE_MIN_VERSION}` },
    ex({
      id: "first-call",
      title: "Set a key, then read it back",
      full: true,
      ts: `${STORE_CLIENT}

await store.kv.set("greeting", "hello");
console.log(await store.kv.get("greeting"));

await store.close();`,
      curl: all(cmd("SET", "greeting", "hello"), cmd("GET", "greeting")),
    }),
    p(
      "Every TypeScript sample on the next pages starts from this `store` client. Next: [Keys and tenants](/store/auth), then [Limits and errors](/store/errors).",
    ),
  ],
};

const auth: StorePage = {
  id: "auth",
  group: "Start",
  title: "Keys and tenants",
  summary: "The two headers, what x-tenant-id does and how locked keys work.",
  body: [
    {
      kind: "table",
      head: ["Header", "Rules"],
      rows: [
        [
          "`x-erix-key`",
          "Required on every request. On a WebSocket, sent once when it opens. A key in the query string is refused.",
        ],
        [
          "`x-tenant-id`",
          "Required. Letters, digits, `_` and `-`, 1 to 128 characters. Anything else is a 400: no dots, no spaces.",
        ],
      ],
    },
    h2("namespaces", "x-tenant-id is your namespace"),
    p(
      "Your key belongs to one project. Inside it, `x-tenant-id` picks a namespace: every key, cache entry, channel and queue lives in one. Two namespaces never see each other's data, and another project's key never reaches yours, even with the same `x-tenant-id`. One key can serve many namespaces, for example one per customer. In TypeScript, `store.tenant(id)` gives a view on another namespace over the same connection.",
    ),
    ex({
      id: "auth-namespaces",
      title: "The same key name in two namespaces",
      ts: `const globex = store.tenant("globex");

await store.kv.set("plan", "pro");
console.log(await store.kv.get("plan"));
console.log(await globex.kv.get("plan"));`,
      curl: all(cmd("SET", "plan", "pro"), cmd("GET", "plan"), tenant(cmd("GET", "plan"), "globex")),
    }),
    h2("locked-keys", "Locked keys"),
    p(
      "Your admin can lock a key to one `x-tenant-id`. A locked key works only there; any other value gets 403. Use one when a service should touch only one namespace, such as one customer's integration. A queue worker with an unlocked key takes jobs from every namespace of your project; a locked key's worker takes only its own.",
    ),
    ex({
      id: "auth-locked",
      title: "A key locked to acme, used for globex",
      key: "locked",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

console.log(await store.kv.set("plan", "pro"));
try {
  await store.tenant("globex").kv.get("plan");
${CATCH}`,
      curl: all(cmd("SET", "plan", "pro"), tenant(cmd("GET", "plan"), "globex")),
    }),
    h2("keep-keys-safe", "Keep keys safe"),
    {
      kind: "list",
      items: [
        "Keep keys in server-side environment variables or a secret manager. Browsers talk to your server, and your server talks to the store.",
        "Never log a key or put one in a URL.",
        "If a key leaks, ask your admin to revoke or rotate it. Either takes effect at once, open connections included. Rotating gives you a new key and stops the old one.",
      ],
    },
  ],
};

const errors: StorePage = {
  id: "errors",
  group: "Start",
  title: "Limits and errors",
  summary: "What 401, 403, 413 and 429 mean, and what to do.",
  body: [
    p(
      "An error body is `{ code, message, status }`; key errors also carry `reason`. In TypeScript every call rejects with `ErixStoreError`, which has the same `code`, `status` and `message`.",
    ),
    {
      kind: "table",
      head: ["Status", "Code", "When", "What to do"],
      rows: [
        [
          "400",
          "`BAD_REQUEST`",
          "Missing or invalid `x-tenant-id`, an unknown command, bad arguments.",
          "Fix the request. Retrying won't help.",
        ],
        ["401", "`UNAUTHORIZED`", "The key is unknown, revoked or expired.", "Ask your admin for a new key."],
        [
          "403",
          "`FORBIDDEN`",
          "Your project is suspended, or a locked key used another `x-tenant-id` (over the WebSocket the message reads `this key is bound to another tenant`).",
          "Suspended: talk to your admin. Locked: use the key's own `x-tenant-id`.",
        ],
        [
          "404",
          "`NOT_FOUND`",
          "A job that doesn't exist, or a job lease you no longer hold.",
          "Stop working on that job.",
        ],
        [
          "409",
          "`CONFLICT`",
          "Wrong type, for example a list command on a string key.",
          "Use another key name, or delete the key first.",
        ],
        [
          "413",
          "`TOO_LARGE`",
          "A value is bigger than your project's value size limit.",
          "Split it, or keep the file elsewhere and store a pointer.",
        ],
        [
          "429",
          "`QUOTA_EXCEEDED`",
          "Over the requests-per-minute limit, or your project is out of storage or keys.",
          "Rate: back off and retry after the minute. Storage or keys: delete or expire keys (deletes always work), or ask your admin to raise the limit.",
        ],
        [
          "503",
          "`BUSY`",
          "The store is briefly overloaded.",
          "Retry with backoff. A job added with a `dedupeKey` is safe to add again.",
        ],
      ],
    },
    h2("limits", "Your project's limits"),
    p(
      "Your admin sets four limits per project. They count all of the project's keys and namespaces together. The defaults are 3,000 requests a minute, 1,00,000 keys, 256 MB of storage and 512 KB per value.",
    ),
    {
      kind: "table",
      head: ["Limit", "What it counts"],
      rows: [
        [
          "Requests per minute",
          "Every HTTP request and every WebSocket message, in a one-minute window that starts with the first request.",
        ],
        ["Value size", "Each string in a request: a value, a hash field, a list item, a job's data."],
        [
          "Storage",
          "Memory used by your keys, hashes, lists and sets. Writes that would grow past it get 429; deletes always work.",
        ],
        ["Keys", "How many keys you hold. Creating one more gets 429; changing a key that exists still works."],
      ],
    },
    ex({
      id: "errors-revoked",
      title: "401: a revoked key",
      key: "revoked",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

try {
  await store.kv.get("greeting");
${CATCH}`,
      curl: cmd("GET", "greeting"),
    }),
    ex({
      id: "errors-suspended",
      title: "403: a suspended project",
      key: "paused",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

try {
  await store.kv.get("greeting");
${CATCH}`,
      curl: cmd("GET", "greeting"),
    }),
    ex({
      id: "errors-too-large",
      title: "413: a value over the limit",
      text: "In this example the project's value size limit is 1 KB.",
      key: "small",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

try {
  await store.kv.set("note", "x".repeat(2_000));
${CATCH}`,
      curl: `BIG=$(head -c 2000 /dev/zero | tr '\\0' x)
curl -s -w '\\n' "$STORE_HTTP_URL/cmd" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d "{\\"cmd\\":\\"SET\\",\\"args\\":[\\"note\\",\\"$BIG\\"]}"`,
    }),
    ex({
      id: "errors-rate",
      title: "429: over the requests-per-minute limit",
      text: "In this example the project may make 20 requests a minute. Of 25 calls in a row, the last 5 are refused.",
      key: "rate",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

const counts: Record<string, number> = {};
for (let i = 0; i < 25; i++) {
  try {
    await store.kv.get("greeting");
    counts.ok = (counts.ok ?? 0) + 1;
  } catch (err) {
    if (!(err instanceof ErixStoreError)) throw err;
    counts[err.code] = (counts[err.code] ?? 0) + 1;
  }
}
console.log(counts);`,
      curl: `for i in $(seq 1 24); do
  curl -s -o /dev/null -w '%{http_code}\\n' "$STORE_HTTP_URL/cmd" \\
    -H "x-erix-key: $STORE_KEY" \\
    -H "x-tenant-id: acme" \\
    -H "content-type: application/json" \\
    -d '{"cmd":"GET","args":["greeting"]}'
done | sort | uniq -c

${cmd("GET", "greeting")}`,
    }),
    ex({
      id: "errors-keys",
      title: "429: out of keys",
      text: "In this example the project may hold 2 keys. Overwriting a key that exists still works.",
      key: "small",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

await store.kv.set("k1", 1);
await store.kv.set("k2", 2);
try {
  await store.kv.set("k3", 3);
${CATCH}
console.log(await store.kv.set("k1", 10));`,
      curl: all(cmd("SET", "k1", 1), cmd("SET", "k2", 2), cmd("SET", "k3", 3), cmd("SET", "k1", 10)),
    }),
  ],
};

const kv: StorePage = {
  id: "kv",
  group: "Data",
  title: "Keys and values",
  summary: "SET, GET, TTLs, set-if-missing, counters, many at once and SCAN.",
  body: [
    p(
      "Every data command goes to `POST /cmd` as `{ cmd, args }`, and the response body is the result itself. Over HTTP a value is a string (numbers are stored as text). The TypeScript client stores values as JSON text for you, so objects come back as objects; a plain string written over HTTP comes back to the client as that string.",
    ),
    ex({
      id: "kv-basics",
      title: "Set, get and delete",
      ts: `await store.kv.set("user:42", { name: "Asha", plan: "pro" });
console.log(await store.kv.get("user:42"));
console.log(await store.kv.del("user:42"));
console.log(await store.kv.get("user:42"));`,
      curl: all(
        cmd("SET", "user:42", JSON.stringify({ name: "Asha", plan: "pro" })),
        cmd("GET", "user:42"),
        cmd("DEL", "user:42"),
        cmd("GET", "user:42"),
      ),
    }),
    ex({
      id: "kv-ttl",
      title: "Expire a key after a time",
      text: "Times are in milliseconds. `PTTL` gives the time left: `-1` means no expiry and `-2` a missing key.",
      ts: `await store.kv.set("otp:42", "913204", { ttlMs: 300_000 });
console.log(await store.kv.ttl("otp:42"));
console.log(await store.kv.ttl("missing"));`,
      curl: all(cmd("SET", "otp:42", "913204", { px: 300000 }), cmd("PTTL", "otp:42"), cmd("PTTL", "missing")),
      mask: [/\b(29\d{4}|300000)\b/g],
    }),
    ex({
      id: "kv-nx",
      title: "Set only if missing",
      text: "With `nx` the write happens only when the key doesn't exist (`xx`: only when it does). Good for once-only work.",
      ts: `console.log(await store.kv.set("once:invoice-881", 1, { nx: true, ttlMs: 86_400_000 }));
console.log(await store.kv.set("once:invoice-881", 1, { nx: true, ttlMs: 86_400_000 }));`,
      curl: all(
        cmd("SET", "once:invoice-881", 1, { nx: true, px: 86400000 }),
        cmd("SET", "once:invoice-881", 1, { nx: true, px: 86400000 }),
      ),
    }),
    ex({
      id: "kv-counter",
      title: "Counters",
      text: "A TTL on `INCRBY` is set only when the counter is created.",
      ts: `console.log(await store.kv.incr("visits:today", { by: 1, ttlMs: 86_400_000 }));
console.log(await store.kv.incr("visits:today", { by: 5 }));`,
      curl: all(cmd("INCRBY", "visits:today", 1, { px: 86400000 }), cmd("INCRBY", "visits:today", 5)),
    }),
    ex({
      id: "kv-many",
      title: "Many keys at once",
      ts: `await store.kv.mset({ a: 1, b: 2 });
console.log(await store.kv.mget(["a", "b", "c"]));`,
      curl: all(cmd("MSET", { a: 1, b: 2 }), cmd("MGET", "a", "b", "c")),
    }),
    ex({
      id: "kv-scan",
      title: "Find keys with SCAN",
      text: 'SCAN walks your namespace in pages. Call it again with the returned cursor until the cursor is `"0"`.',
      ts: `await store.kv.mset({ "user:1": "a", "user:2": "b", "order:9": "c" });
console.log(await store.kv.scan("0", { match: "user:*", count: 100 }));`,
      curl: all(
        cmd("MSET", { "user:1": "a", "user:2": "b", "order:9": "c" }),
        cmd("SCAN", "0", { match: "user:*", count: 100 }),
      ),
    }),
  ],
};

const hashes: StorePage = {
  id: "hashes",
  group: "Data",
  title: "Hashes",
  summary: "Fields under one key: HSET, HGET, HINCRBY, HGETALL.",
  body: [
    p(
      "A hash keeps named fields under one key, like a small record. The TypeScript client stores field values as JSON; HTTP stores what you send.",
    ),
    ex({
      id: "hash-basics",
      title: "A contact record",
      ts: `console.log(await store.hash.set("contact:42", { name: "Asha", score: 10 }));
console.log(await store.hash.get("contact:42", "name"));
console.log(await store.hash.incr("contact:42", "score", 5));
console.log(await store.hash.getAll("contact:42"));`,
      curl: all(
        cmd("HSET", "contact:42", "name", "Asha", "score", 10),
        cmd("HGET", "contact:42", "name"),
        cmd("HINCRBY", "contact:42", "score", 5),
        cmd("HGETALL", "contact:42"),
      ),
    }),
  ],
};

const lists: StorePage = {
  id: "lists",
  group: "Data",
  title: "Lists",
  summary: "Ordered items: RPUSH, LPOP, LRANGE, LLEN.",
  body: [
    p("A list keeps items in order. Push to either end, pop from either end, read a range. `-1` means the last item."),
    ex({
      id: "list-basics",
      title: "Recent activity",
      ts: `console.log(await store.list.rpush("recent", "signed-up", "paid", "shipped"));
console.log(await store.list.lpop("recent"));
console.log(await store.list.range("recent", 0, -1));
console.log(await store.list.len("recent"));`,
      curl: all(
        cmd("RPUSH", "recent", "signed-up", "paid", "shipped"),
        cmd("LPOP", "recent"),
        cmd("LRANGE", "recent", 0, -1),
        cmd("LLEN", "recent"),
      ),
    }),
  ],
};

const sets: StorePage = {
  id: "sets",
  group: "Data",
  title: "Sets",
  summary: "Unique members: SADD, SISMEMBER, SMEMBERS, SREM, SINTER.",
  body: [
    p(
      "A set holds unique strings. `SINTER`, `SUNION` and `SDIFF` compare sets in the same namespace; in TypeScript, call them with `store.cmd`.",
    ),
    ex({
      id: "set-basics",
      title: "Tags on a contact",
      ts: `console.log(await store.sets.add("tags:42", "vip", "lead", "vip"));
console.log(await store.sets.has("tags:42", "vip"));
console.log(await store.sets.remove("tags:42", "lead"));
console.log(await store.sets.members("tags:42"));
await store.sets.add("tags:43", "vip", "partner");
console.log(await store.cmd("SINTER", "tags:42", "tags:43"));`,
      curl: all(
        cmd("SADD", "tags:42", "vip", "lead", "vip"),
        cmd("SISMEMBER", "tags:42", "vip"),
        cmd("SREM", "tags:42", "lead"),
        cmd("SMEMBERS", "tags:42"),
        cmd("SADD", "tags:43", "vip", "partner"),
        cmd("SINTER", "tags:42", "tags:43"),
      ),
    }),
  ],
};

const sortedSets: StorePage = {
  id: "sorted-sets",
  group: "Data",
  title: "Sorted sets",
  summary: "Members ordered by score: ZADD, ZRANGE, ZRANGEBYSCORE, ZSCORE.",
  body: [
    p('A sorted set orders unique members by a number, lowest first. Good for leaderboards and "due next" lists.'),
    ex({
      id: "zset-basics",
      title: "A leaderboard",
      ts: `await store.zset.add("leaderboard", 120, "team-a");
await store.zset.add("leaderboard", 95, "team-b");
await store.zset.add("leaderboard", 180, "team-c");
console.log(await store.zset.range("leaderboard", 0, -1));
console.log(await store.zset.rangeByScore("leaderboard", 100, 200));
console.log(await store.zset.score("leaderboard", "team-a"));`,
      curl: all(
        cmd("ZADD", "leaderboard", 120, "team-a", 95, "team-b", 180, "team-c"),
        cmd("ZRANGE", "leaderboard", 0, -1),
        cmd("ZRANGEBYSCORE", "leaderboard", 100, 200),
        cmd("ZSCORE", "leaderboard", "team-a"),
      ),
    }),
  ],
};

const batch: StorePage = {
  id: "batch",
  group: "Data",
  title: "Batches",
  summary: "Several commands in one round trip, run in order with nothing in between.",
  body: [
    p(
      "`POST /cmd/batch` runs its commands in order, and no other caller's command runs in between. It is not all-or-nothing: a failed command reports its own error and the commands after it still run. Over HTTP you get one result per command. In TypeScript, `batch` resolves with the values, or rejects with the first failed command's error.",
    ),
    ex({
      id: "batch-basics",
      title: "Set, count and expire together",
      ts: `const results = await store.batch((b) => {
  b.set("a", 1);
  b.incr("n");
  b.get("a");
  b.cmd("PEXPIRE", "n", 60_000);
});
console.log(results);`,
      curl: curl("/cmd/batch", {
        cmds: [
          { cmd: "SET", args: ["a", 1] },
          { cmd: "INCRBY", args: ["n", 1] },
          { cmd: "GET", args: ["a"] },
          { cmd: "PEXPIRE", args: ["n", 60000] },
        ],
      }),
    }),
    ex({
      id: "batch-failure",
      title: "One command fails, the rest still run",
      ts: `import { ErixStoreError } from "@ecodrix/erix-store";

await store.kv.set("name", "Asha");
try {
  await store.batch((b) => {
    b.cmd("LPUSH", "name", "x");
    b.set("after", "ran");
  });
} catch (err) {
  if (!(err instanceof ErixStoreError)) throw err;
  console.log(err.code, err.message);
}
console.log(await store.kv.get("after"));`,
      curl: all(
        cmd("SET", "name", "Asha"),
        curl("/cmd/batch", {
          cmds: [
            { cmd: "LPUSH", args: ["name", "x"] },
            { cmd: "SET", args: ["after", "ran"] },
          ],
        }),
      ),
    }),
  ],
};

const cache: StorePage = {
  id: "cache",
  group: "Services",
  title: "Cache",
  summary: "Values with a TTL and tags; invalidate by tag or pattern.",
  body: [
    p(
      "The cache keeps values for a time (`ttlMs`) and lets you drop many at once by tag or key pattern. Use it for things you can rebuild: rendered reports, API responses, lookups. It has its own routes under `/cache`.",
    ),
    ex({
      id: "cache-basics",
      title: "Set and get",
      ts: `await store.cache.set("report:7", { total: 42 }, { ttlMs: 60_000, tags: ["org:7"] });
console.log(await store.cache.get("report:7"));
console.log(await store.cache.get("report:8"));`,
      curl: all(
        curl("/cache/report:7", { value: { total: 42 }, ttlMs: 60000, tags: ["org:7"] }, "PUT"),
        curl("/cache/report:7"),
        curl("/cache/report:8"),
      ),
    }),
    ex({
      id: "cache-invalidate",
      title: "Drop everything with a tag",
      ts: `await store.cache.set("report:7", { total: 42 }, { ttlMs: 60_000, tags: ["org:7"] });
await store.cache.set("summary:7", { open: 3 }, { ttlMs: 60_000, tags: ["org:7"] });
await store.cache.invalidate({ tags: ["org:7"] });
console.log(await store.cache.get("report:7"), await store.cache.get("summary:7"));`,
      curl: all(
        curl("/cache/report:7", { value: { total: 42 }, ttlMs: 60000, tags: ["org:7"] }, "PUT"),
        curl("/cache/summary:7", { value: { open: 3 }, ttlMs: 60000, tags: ["org:7"] }, "PUT"),
        curl("/cache/invalidate", { tags: ["org:7"] }),
        curl("/cache/report:7"),
      ),
    }),
  ],
};

const queues: StorePage = {
  id: "queues",
  group: "Services",
  title: "Queues and jobs",
  summary: "Durable jobs with priorities, delays, retries and de-duplication.",
  body: [
    p(
      "A job is safe once `add` returns. Workers claim jobs, work on them and report back. A failed job is retried with backoff (3 tries by default), then moved to the dead-letter queue. Higher `priority` runs first; `delayMs` runs it later.",
    ),
    {
      kind: "list",
      items: [
        "**De-duplication:** a second `add` with the same `dedupeKey` returns the first job instead of adding another. It also makes `add` safe to retry after a network error.",
        "**Leases:** a claimed job belongs to its worker while the worker sends a heartbeat at least every 30 s. After 60 s without one the job goes back to the queue. The TypeScript client does this for you.",
        "**Fairness:** at most 50 jobs run at the same time per `x-tenant-id`, so one busy namespace can't hold up the rest.",
      ],
    },
    ex({
      id: "queue-add",
      title: "Add a job",
      ts: `const welcome = store.queue<{ to: string }>("welcome-emails");

console.log(await welcome.add({ to: "user@example.com" }, { dedupeKey: "welcome-42" }));
console.log(await welcome.add({ to: "user@example.com" }, { dedupeKey: "welcome-42" }));`,
      curl: all(
        curl("/queues/welcome-emails/jobs", { data: { to: "user@example.com" }, dedupeKey: "welcome-42" }),
        curl("/queues/welcome-emails/jobs", { data: { to: "user@example.com" }, dedupeKey: "welcome-42" }),
      ),
    }),
    ex({
      id: "queue-work",
      title: "Claim a job and complete it",
      text: "In TypeScript, `process` runs the claim, heartbeat and complete loop for you: return a value to complete the job, throw to fail it. Over HTTP you make the calls yourself.",
      ts: `const emails = store.queue<{ to: string }>("emails");

const worker = emails.process(async (job) => {
  console.log("sending to", job.data.to);
  return { sent: true };
});

const { id } = await emails.add({ to: "user@example.com" });
let job = await emails.get(id);
while (job?.status !== "completed") {
  await new Promise((r) => setTimeout(r, 100));
  job = await emails.get(id);
}
console.log(job.status, job.attempts);
await worker.close();`,
      curl: `# Add a job.
curl -s -o /dev/null "$STORE_HTTP_URL/queues/emails/jobs" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d '{"data":{"to":"user@example.com"}}'

# Claim it (waits up to 5 s for one), then complete the job you were given.
CLAIM=$(curl -s "$STORE_HTTP_URL/queues/emails/claim" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d '{"max":1,"waitMs":5000,"workerId":"worker-1"}')
echo "$CLAIM"
ID=$(jq -r '.jobs[0].id' <<<"$CLAIM")

${curl("/jobs/$ID/complete", { result: { sent: true } })}

${curl("/jobs/$ID")}`,
    }),
  ],
};

const pubsub: StorePage = {
  id: "pubsub",
  group: "Services",
  title: "Pub/sub",
  summary: "Send a message to every listener on a channel, right now.",
  body: [
    p(
      "A message goes to whoever is listening on the channel at that moment, and is not stored. For work that must not be lost, add a job to a queue instead. In TypeScript, subscriptions run over the WebSocket and come back after a reconnect. Over HTTP, listen with a server-sent event stream at `GET /pubsub/stream?channels=`.",
    ),
    {
      kind: "note",
      title: 'Subscribe with transport: "ws".',
      text: 'With the default `"auto"`, a `subscribe` made before the WebSocket has opened only starts listening once it opens, and a message published in that gap is missed. `"ws"` waits for the connection, so the subscription is live when `subscribe` returns.',
    },
    ex({
      id: "pubsub-basics",
      title: "Listen and publish",
      full: true,
      ts: `${STORE_CLIENT_WS}

const off = await store.pubsub.subscribe("orders", (message, channel) => {
  console.log(channel, message);
});
const receivers = await store.pubsub.publish("orders", { id: 881, status: "paid" });
await new Promise((r) => setTimeout(r, 200));
console.log("receivers:", receivers);

await off();
await store.close();`,
      curl: `# Listen for 3 seconds in the background, then publish one message.
curl -sN --max-time 3 "$STORE_HTTP_URL/pubsub/stream?channels=orders" \\
  -H "x-erix-key: $STORE_KEY" \\
  -H "x-tenant-id: acme" &
sleep 1
SENT=$(curl -s "$STORE_HTTP_URL/pubsub/publish" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d '{"channel":"orders","message":{"id":881,"status":"paid"}}')
wait
echo "$SENT"`,
    }),
  ],
};

const websocket: StorePage = {
  id: "websocket",
  group: "Services",
  title: "WebSocket",
  summary: "One connection per process: how the client uses it and what it sends.",
  body: [
    p(
      'The TypeScript client opens one WebSocket per process the first time you use it and sends every call over it (`transport: "auto"`). While it is not connected, calls go over HTTP. Set `transport: "http"` to never open one, or `"ws"` to always wait for it. Call `store.close()` when your process shuts down.',
    ),
    {
      kind: "list",
      items: [
        "**Auth:** `x-erix-key` and `x-tenant-id` headers on the opening request only. Browsers can't set these headers, one more reason the WebSocket is for servers.",
        '**Frames:** msgpack. A call is `{ id, op, args, tenant? }`; the answer is `{ id, ok, result }` or `{ id, ok: false, error: { code, message, status } }`. Pub/sub messages arrive as `{ push: "message", channel, message }`.',
        "**Limits:** 1 MB per frame. The store pings every 15 s and closes a connection that misses two pongs.",
        "**Key changes:** if the key is revoked or the project is suspended, the store closes the socket. The client reconnects and gets the same error.",
      ],
    },
    ex({
      id: "ws-basics",
      title: "Open a connection",
      text: "The cURL sample only checks the opening handshake: 101 means the store accepted the key. Use the TypeScript client, or any WebSocket client that speaks msgpack, for real traffic.",
      full: true,
      ts: `import { createStore } from "@ecodrix/erix-store";

const store = createStore({
  url: process.env.ERIX_STORE_URL!,
  transport: "ws",
});

console.log(await store.cmd("PING"));
await store.close();`,
      curl: `curl -si --http1.1 --max-time 2 "$STORE_HTTP_URL/" \\
  -H "x-erix-key: $STORE_KEY" \\
  -H "x-tenant-id: acme" \\
  -H "Connection: Upgrade" \\
  -H "Upgrade: websocket" \\
  -H "Sec-WebSocket-Version: 13" \\
  -H "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==" | head -1`,
    }),
  ],
};

const recipeCache: StorePage = {
  id: "recipe-cache",
  group: "Recipes",
  title: "Cache a slow call",
  summary: "Load once, serve from the cache, drop it when the data changes.",
  body: [
    p(
      "`getOrSet` returns the cached value, or runs your loader and caches the result. Calls for the same key in one process share one load, and if the store is unreachable your loader still runs. Tag entries by owner, so one `invalidate` clears them when the data changes.",
    ),
    ex({
      id: "recipe-cache",
      title: "A report cached for a minute",
      ts: `let loads = 0;
async function loadReport() {
  loads++; // stands in for a slow query
  return { total: 42 };
}
const options = { ttlMs: 60_000, tags: ["org:7"] };

await store.cache.getOrSet("report:7", loadReport, options);
await store.cache.getOrSet("report:7", loadReport, options);
console.log("loads:", loads);

// The report changed: drop everything tagged org:7.
await store.cache.invalidate({ tags: ["org:7"] });
await store.cache.getOrSet("report:7", loadReport, options);
console.log("loads:", loads);`,
      curl: all(
        curl("/cache/report:7"),
        curl("/cache/report:7", { value: { total: 42 }, ttlMs: 60000, tags: ["org:7"] }, "PUT"),
        curl("/cache/report:7"),
        curl("/cache/invalidate", { tags: ["org:7"] }),
        curl("/cache/report:7"),
      ),
    }),
  ],
};

const recipeWorker: StorePage = {
  id: "recipe-worker",
  group: "Recipes",
  title: "Run a job worker",
  summary: "A worker process with concurrency, no retries for bad input and a clean shutdown.",
  body: [
    p(
      "Run workers as their own process. `process` keeps one long-poll claim open, sized to its free slots, and sends the heartbeats. Throw an error with `retry: false` when retrying can't help. On shutdown, `close()` stops claiming and waits up to 30 s for running jobs.",
    ),
    ex({
      id: "recipe-worker",
      title: "An invoice worker",
      full: true,
      ts: `import { createStore } from "@ecodrix/erix-store";

const store = createStore({
  url: process.env.ERIX_STORE_URL!,
});
const invoices = store.queue<{ orderId: number }>("invoices");

const worker = invoices.process(
  async (job) => {
    if (!Number.isInteger(job.data.orderId)) {
      // Bad input never gets better: skip the retries.
      throw Object.assign(new Error("orderId must be a whole number"), { retry: false });
    }
    console.log("invoice for order", job.data.orderId);
    return { ok: true };
  },
  { concurrency: 4 },
);

process.once("SIGTERM", async () => {
  await worker.close();
  await store.close();
  process.exit(0);
});

// Demo only: add three jobs, wait until they are done, then stop.
const ids: string[] = [];
for (const orderId of [881, 882, 883]) ids.push((await invoices.add({ orderId })).id);
for (const id of ids) {
  while ((await invoices.get(id))?.status !== "completed") await new Promise((r) => setTimeout(r, 100));
}
await worker.close();
await store.close();`,
      curl: `# Your app adds a job.
curl -s -o /dev/null "$STORE_HTTP_URL/queues/invoices/jobs" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d '{"data":{"orderId":881}}'

# One turn of the worker loop: wait up to 20 s for a job, do the work, report back.
# For jobs that run longer than 30 s, POST /jobs/heartbeat {"ids":[...]} meanwhile.
JOB=$(curl -s "$STORE_HTTP_URL/queues/invoices/claim" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d '{"max":1,"waitMs":20000,"workerId":"worker-1"}' | jq -c '.jobs[0]')
ID=$(jq -r .id <<<"$JOB")
echo "invoice for order $(jq -r .data.orderId <<<"$JOB")"
${curl("/jobs/$ID/complete", { result: { ok: true } })}`,
    }),
  ],
};

const recipeFanout: StorePage = {
  id: "recipe-fanout",
  group: "Recipes",
  title: "Clear a local cache on every server",
  summary: "Keep an in-process cache on each server and clear it everywhere with one message.",
  body: [
    p(
      "Each app server keeps hot settings in memory and subscribes to a channel at boot. Whichever server saves a change publishes on the channel, and every server drops its copy. A server that was offline misses the message, so give the local copy a short lifetime too.",
    ),
    ex({
      id: "recipe-fanout",
      title: "Settings that rarely change",
      full: true,
      ts: `${STORE_CLIENT_WS}
const local = new Map<string, unknown>([["settings:7", { theme: "dark" }]]);

// At boot, on every server:
await store.pubsub.subscribe("settings-changed", (message) => {
  const { orgId } = message as { orgId: number };
  local.delete(\`settings:\${orgId}\`);
  console.log("dropped the local copy for org", orgId);
});

// On the server that saved the change:
await store.pubsub.publish("settings-changed", { orgId: 7 });
await new Promise((r) => setTimeout(r, 200));
console.log("still cached:", local.has("settings:7"));

await store.close();`,
      curl: `# Every server listens...
curl -sN --max-time 3 "$STORE_HTTP_URL/pubsub/stream?channels=settings-changed" \\
  -H "x-erix-key: $STORE_KEY" \\
  -H "x-tenant-id: acme" &
sleep 1
# ...and the one that saved the change publishes.
curl -s -o /dev/null "$STORE_HTTP_URL/pubsub/publish" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d '{"channel":"settings-changed","message":{"orgId":7}}'
wait`,
    }),
  ],
};

const recipeLock: StorePage = {
  id: "recipe-lock",
  group: "Recipes",
  title: "Run something once across servers",
  summary: "A lock with an owner token, so a nightly task runs on one server only.",
  body: [
    p(
      "A lock is a key set only if missing, with a TTL and a random owner token. Only the holder can extend or release it, so a slow server can't free a lock another server now holds. `lock.with` holds the lock while your function runs, extends it every third of the TTL and releases it after.",
    ),
    ex({
      id: "recipe-lock",
      title: "A nightly report",
      ts: `const a = await store.lock.acquire("lock:nightly-report", { ttlMs: 30_000 });
const b = await store.lock.acquire("lock:nightly-report", { ttlMs: 30_000 });
console.log("server A has the lock:", a !== null);
console.log("server B has the lock:", b !== null);
if (a) await store.lock.release(a);

// Most code wants this form:
await store.lock.with(
  "lock:nightly-report",
  async () => console.log("building the report"),
  { ttlMs: 30_000 },
);`,
      curl: `TOKEN=$(openssl rand -hex 16)

# Server A takes the lock with its own token.
curl -s -w '\\n' "$STORE_HTTP_URL/cmd" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d "{\\"cmd\\":\\"SET\\",\\"args\\":[\\"lock:nightly-report\\",\\"$TOKEN\\",{\\"nx\\":true,\\"px\\":30000}]}"

# Server B tries and gets null.
${cmd("SET", "lock:nightly-report", "another-token", { nx: true, px: 30000 })}

# Server A releases it, only if it still holds it.
curl -s -w '\\n' "$STORE_HTTP_URL/cmd" \\
${HEADERS}
  -H "content-type: application/json" \\
  -d "{\\"cmd\\":\\"DELIFEQ\\",\\"args\\":[\\"lock:nightly-report\\",\\"$TOKEN\\"]}"`,
    }),
  ],
};

export const STORE_PAGES: StorePage[] = [
  quickstart,
  auth,
  errors,
  kv,
  hashes,
  lists,
  sets,
  sortedSets,
  batch,
  cache,
  queues,
  pubsub,
  websocket,
  recipeCache,
  recipeWorker,
  recipeFanout,
  recipeLock,
];

export const STORE_EXAMPLES = STORE_PAGES.flatMap((pg) =>
  pg.body.filter((b): b is StoreExample => b.kind === "example"),
);

const plain = (s: string) => s.replace(/\*\*|`/g, "");

/** Search entries for the docs top bar. */
export const STORE_SEARCH = STORE_PAGES.flatMap((pg) => [
  { href: `/store/${pg.id}`, title: pg.title, kind: "erix-store", hint: plain(pg.summary) },
  ...pg.body.flatMap((b) =>
    b.kind === "example" || b.kind === "h2"
      ? [
          {
            href: `/store/${pg.id}#${b.id}`,
            title: b.kind === "example" ? b.title : b.text,
            kind: "erix-store",
            hint: pg.title,
          },
        ]
      : [],
  ),
]);
