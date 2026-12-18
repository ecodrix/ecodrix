import { Anchor, Block } from "@/components/docs/ApiSection";
import { CodeSample } from "@/components/docs/CodeSample";
import { Rich } from "@/components/docs/Rich";
import { type StoreExample, type StoreItem, type StorePage, storeOutput } from "@/lib/docs/store";

/* One erix-store docs page: prose, headings and samples in reading order. Each sample is a
   TypeScript / cURL pair followed by the real output of the same language (lib/docs/store.ts). */

function Example({ ex }: { ex: StoreExample }) {
  const out = storeOutput(ex.id);
  return (
    <section aria-labelledby={ex.id} className="group flex min-w-0 flex-col gap-3">
      <h2 id={ex.id} className="scroll-mt-20 font-display text-[19px] font-bold tracking-[-0.01em] text-foreground">
        {ex.title}
        <Anchor id={ex.id} label={ex.title} />
      </h2>
      {ex.text && (
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          <Rich text={ex.text} />
        </p>
      )}
      <CodeSample
        sample={{
          label: ex.title,
          tabs: [
            { lang: "ts", label: "TypeScript", code: ex.ts },
            { lang: "curl", label: "cURL", code: ex.curl },
          ],
        }}
      />
      <CodeSample
        tone="output"
        sample={{
          label: `${ex.title}: output`,
          tabs: [
            { lang: "ts", label: "Output", code: out.ts },
            { lang: "curl", label: "Response", code: out.curl },
          ],
        }}
      />
    </section>
  );
}

function Item({ item }: { item: StoreItem }) {
  switch (item.kind) {
    case "example":
      return <Example ex={item} />;
    case "code":
      return (
        <CodeSample sample={{ label: item.label, tabs: [{ lang: item.lang, label: item.label, code: item.code }] }} />
      );
    case "h2":
      return (
        <h2
          id={item.id}
          className="group scroll-mt-20 pt-2 font-display text-[22px] font-bold tracking-[-0.01em] text-foreground"
        >
          {item.text}
          <Anchor id={item.id} label={item.text} />
        </h2>
      );
    default:
      return <Block block={item} />;
  }
}

/** A store docs page under /store/<id>. */
export function StoreSection({ page }: { page: StorePage }) {
  return (
    <article aria-labelledby={`${page.id}-title`} className="flex min-w-0 flex-col gap-6">
      <div className="group">
        <p className="text-[13px] font-semibold text-accent">erix-store · {page.group}</p>
        <h1 id={`${page.id}-title`} className="mt-1 font-display text-[clamp(28px,3.2vw,38px)] tracking-[-0.025em]">
          {page.title}
          <Anchor id={`${page.id}-title`} label={page.title} />
        </h1>
      </div>
      {page.body.map((item, i) => (
        <Item key={"id" in item ? item.id : `${page.id}-${i}`} item={item} />
      ))}
    </article>
  );
}
