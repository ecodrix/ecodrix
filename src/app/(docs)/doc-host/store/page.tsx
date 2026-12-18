import Link from "next/link";
import { DocLead } from "@/components/docs/DocLead";
import { Icon } from "@/components/icons";
import { STORE_EXAMPLES, STORE_MIN_VERSION, STORE_PACKAGE, STORE_PAGES } from "@/lib/docs/store";
import { helpMetadata } from "@/lib/help/meta";

/* doc.ecodrix.com/store: the erix-store developer docs home. One page per topic
   (/store/<id>); content and samples live in lib/docs/store.ts (public facts only). */

export const metadata = helpMetadata({
  title: "erix-store docs",
  description:
    "Call erix-store from your project: keys and values, hashes, lists, sets, cache, job queues and pub/sub over HTTP or the TypeScript client.",
  path: "/store",
  site: "erix-store docs",
});

const GROUPS = [...new Set(STORE_PAGES.map((p) => p.group))].map((group) => ({
  group,
  pages: STORE_PAGES.filter((p) => p.group === group),
}));

/** Who does what before the first call. A real sequence, so it is numbered. */
const STEPS = [
  { who: "Your admin", what: "creates a store tenant for your project in the ECODrIx admin panel." },
  { who: "Your admin", what: "creates a key and sends it to you. It is shown once." },
  { who: "You", what: "put the key and the store URL in your server's environment." },
  { who: "Your server", what: "calls the store over HTTP or with the TypeScript client." },
];

export default function StoreHome() {
  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-10 px-gutter py-6 lg:py-10">
      <DocLead
        eyebrow="Developers · erix-store"
        title="Call erix-store from your project"
        text="Fast keys and values, a cache, durable job queues and pub/sub for ECODrIx projects. Every sample on these pages was run against a real store, and the output shown is what it printed."
        facts={[
          { value: String(STORE_EXAMPLES.length * 2), label: "samples, each run before publishing" },
          { value: "2", label: "ways to call: HTTP or TypeScript" },
          { value: "2", label: "headers: key and namespace" },
          { value: STORE_MIN_VERSION, label: "minimum client version" },
        ]}
      />

      <section aria-labelledby="access" className="flex flex-col gap-4">
        <h2 id="access" className="font-display text-[22px] font-bold tracking-[-0.01em] text-foreground">
          How you get access
        </h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.what} className="flex gap-3 rounded-[12px] border border-border-soft bg-surface p-4 lg:flex-col">
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-muted font-display text-[15px] font-bold text-accent"
              >
                {i + 1}
              </span>
              <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">{s.who}</strong> {s.what}
              </p>
            </li>
          ))}
        </ol>
        <p className="text-[14.5px] text-muted-foreground">
          There is no sign-up: keys come only from your admin.{" "}
          <Link href="/store/quickstart" className="font-semibold text-accent hover:underline">
            Start with the Quickstart
          </Link>
          .
        </p>
      </section>

      <dl className="flex flex-wrap gap-x-8 gap-y-3 text-[14px]">
        <div>
          <dt className="text-subtle">TypeScript client</dt>
          <dd>
            <a
              href={`https://www.npmjs.com/package/${STORE_PACKAGE}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] font-semibold text-accent hover:underline"
            >
              {STORE_PACKAGE}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-subtle">Headers</dt>
          <dd>
            <code className="font-mono text-[13px] font-semibold">x-erix-key</code>,{" "}
            <code className="font-mono text-[13px] font-semibold">x-tenant-id</code>
          </dd>
        </div>
      </dl>

      {GROUPS.map((g) => (
        <section key={g.group} aria-labelledby={`g-${g.group}`} className="flex flex-col gap-3">
          <h2 id={`g-${g.group}`} className="font-display text-[22px] font-bold tracking-[-0.01em] text-foreground">
            {g.group}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {g.pages.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/store/${p.id}`}
                  className="group flex h-full items-start gap-3 rounded-[12px] border border-border-soft bg-surface p-4 transition-colors hover:border-accent-border"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-semibold text-foreground group-hover:text-accent">{p.title}</span>
                    <span className="text-[13.5px] text-muted-foreground">{p.summary}</span>
                  </span>
                  <Icon name="chevron-right" size={16} variant="line" className="mt-1 shrink-0 text-subtle" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
