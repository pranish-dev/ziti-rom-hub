import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RomsBrowser, type RomsListItem } from "@/components/roms-browser";
import { getAllPortedRoms } from "@/lib/content";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

const DESCRIPTION =
  "Ported custom ROMs for the OnePlus Nord CE 3 5G (ziti) — ROMs ported from other devices, with latest builds and download links.";

export const metadata: Metadata = {
  title: "Ported ROMs",
  description: DESCRIPTION,
  alternates: { canonical: "/ziti/ported-roms" },
  openGraph: buildOpenGraph({
    title: "Ported ROMs",
    description: DESCRIPTION,
    path: "/ziti/ported-roms",
  }),
  twitter: buildTwitter({
    title: "Ported ROMs",
    description: DESCRIPTION,
  }),
};

export default function PortedRomsIndexPage() {
  const roms = [...getAllPortedRoms()].sort((a, b) => {
    if (!a.latest) return 1;
    if (!b.latest) return -1;
    return b.latest.releaseDate.localeCompare(a.latest.releaseDate);
  });

  // Lean serializable items — the client-side browser must not receive
  // release bodies/screenshots in the RSC payload.
  const items: RomsListItem[] = roms.map((rom) => ({
    name: rom.name,
    slug: rom.slug,
    support: rom.support,
    androidBase: rom.androidBase,
    maintainer: rom.maintainer,
    description: rom.description,
    portedFrom: rom.portedFrom,
    latestVersion: rom.latest?.version,
    latestDate: rom.latest?.releaseDate,
    releaseCount: rom.releaseCount,
  }));

  return (
    <div className="container-page pb-16 pt-10 sm:pt-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Ported ROMs" }]}
      />

      <header>
        <p className="eyebrow-accent">OnePlus Nord CE 3 5G · ziti</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Ported ROMs
        </h1>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted">
          Custom ROMs ported to ziti from other devices. Check each release
          page for porting notes, firmware requirements and known issues.
        </p>
      </header>

      <RomsBrowser
        roms={items}
        basePath="/ziti/ported-roms"
        showStatusFilter={false}
        showStatusBadge={false}
        emptyMessage="No ported ROMs published yet."
      />
    </div>
  );
}
