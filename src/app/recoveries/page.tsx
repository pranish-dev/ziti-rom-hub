import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArchiveRow } from "@/components/release-row";
import { getAllRecoveries } from "@/lib/content";
import { recoveryHref } from "@/lib/format";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

const DESCRIPTION =
  "Custom recoveries for the OnePlus Nord CE 3 5G (ziti) — TWRP, OrangeFox and other recovery builds with downloads and flashing notes.";

export const metadata: Metadata = {
  title: "Custom Recoveries",
  description: DESCRIPTION,
  alternates: { canonical: "/recoveries" },
  openGraph: buildOpenGraph({
    title: "Custom Recoveries",
    description: DESCRIPTION,
    path: "/recoveries",
  }),
  twitter: buildTwitter({
    title: "Custom Recoveries",
    description: DESCRIPTION,
  }),
};

export default function RecoveriesIndexPage() {
  const recoveries = getAllRecoveries();

  return (
    <div className="container-page pb-16 pt-10 sm:pt-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Recoveries" }]}
      />

      <header>
        <p className="eyebrow-accent">OnePlus Nord CE 3 5G · ziti</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Custom Recoveries
        </h1>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted">
          Custom recovery builds for ziti. Check each release page for firmware
          requirements, download links and flashing notes before installing.
        </p>
      </header>

      <ul className="mt-10 border-t border-line">
        {recoveries.map((recovery) => (
          <li key={recovery.slug} className="border-b border-line">
            <ArchiveRow
              name={recovery.name}
              href={recoveryHref(recovery)}
              description={recovery.description}
              androidBase={recovery.latest?.android ?? recovery.android ?? "—"}
              latestVersion={recovery.latest?.version}
              releaseCount={recovery.releaseCount}
            />
          </li>
        ))}
        {recoveries.length === 0 && (
          <li className="border-b border-line py-10 text-center text-[14px] text-faint">
            No custom recoveries published yet.
          </li>
        )}
      </ul>
    </div>
  );
}
