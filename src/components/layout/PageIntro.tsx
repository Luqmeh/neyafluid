import type { ReactNode } from "react";
import Link from "next/link";

type Crumb = { href?: string; label: string };

export function PageIntro({
  kicker,
  title,
  lead,
  crumbs,
  actions,
}: {
  kicker: string;
  title: string;
  lead: string;
  crumbs: Crumb[];
  actions?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="page-gutter">
        <nav aria-label="Fil d'Ariane" className="crumb">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">›</span> : null}
              {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </span>
          ))}
        </nav>
        <p className="section-kicker mt-5 text-[#f0a830]">{kicker}</p>
        <h1>{title}</h1>
        <p>{lead}</p>
        {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  );
}
