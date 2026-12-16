import Link from "next/link";
import { notFound } from "next/navigation";
import { StoreSection } from "@/components/docs/StoreSection";
import { Icon } from "@/components/icons";
import { STORE_PAGES } from "@/lib/docs/store";
import { helpMetadata } from "@/lib/help/meta";

type Params = Promise<{ section: string }>;

export function generateStaticParams() {
  return STORE_PAGES.map((p) => ({ section: p.id }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const id = (await params).section;
  const p = STORE_PAGES.find((x) => x.id === id);
  if (!p) return {};
  return helpMetadata({
    title: `${p.title} | erix-store docs`,
    description: `erix-store: ${p.summary}`,
    path: `/store/${p.id}`,
    site: "erix-store docs",
  });
}

const pager =
  "flex flex-1 flex-col gap-1 rounded-[12px] border border-border-soft bg-surface p-4 transition-colors hover:border-accent-border";

/** One erix-store docs page, with the previous and next page underneath. */
export default async function StorePageRoute({ params }: { params: Params }) {
  const id = (await params).section;
  const i = STORE_PAGES.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const prev = STORE_PAGES[i - 1];
  const next = STORE_PAGES[i + 1];
  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-10 px-gutter py-6 lg:py-10">
      <StoreSection page={STORE_PAGES[i]} />
      <nav aria-label="More pages" className="flex flex-col gap-3 border-t border-border-soft pt-6 sm:flex-row">
        {prev ? (
          <Link href={`/store/${prev.id}`} className={pager}>
            <span className="flex items-center gap-1 text-[13px] text-subtle">
              <Icon name="arrow-left" size={14} variant="line" /> Previous
            </span>
            <span className="font-semibold text-foreground">{prev.title}</span>
          </Link>
        ) : (
          <span className="hidden flex-1 sm:block" />
        )}
        {next && (
          <Link href={`/store/${next.id}`} className={`${pager} sm:items-end sm:text-right`}>
            <span className="flex items-center gap-1 text-[13px] text-subtle">
              Next <Icon name="arrow-right" size={14} variant="line" />
            </span>
            <span className="font-semibold text-foreground">{next.title}</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
