import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

type Crumb = { name: string; path: string };

/** Inner-page opener: corner meta, visible breadcrumb (+ BreadcrumbList schema), two-tone H1. */
export function PageHeader({
  crumbs,
  meta,
  title,
  accent,
  intro,
  children,
}: {
  crumbs: Crumb[];
  meta?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-ink pt-28 pb-16 md:pt-36 md:pb-24">
      <JsonLd data={breadcrumbSchema(all)} />
      <div aria-hidden="true" className="particles pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 right-[-20%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(43,179,168,0.13),transparent)]"
      />
      <div className="shell relative">
        <div className="meta flex items-center justify-between gap-6 text-mute">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              {all.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  {i < all.length - 1 ? (
                    <>
                      <Link href={c.path} className="transition-colors hover:text-paper">
                        {c.name}
                      </Link>
                      <span aria-hidden="true" className="text-dim">/</span>
                    </>
                  ) : (
                    <span aria-current="page" className="text-paper/80">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {meta && <span className="hidden sm:inline">{meta}</span>}
        </div>

        <h1 className="display rise mt-14 max-w-5xl text-[clamp(3rem,8.4vw,7.6rem)]">
          {title}
          {accent && <> <span className="mt-[0.08em] block text-[0.66em] leading-[0.95] text-teal-bright">{accent}</span></>}
        </h1>
        {intro && (
          <div className="rise mt-8 max-w-2xl text-[18px] leading-relaxed text-mute" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
            {intro}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
