import Link from "next/link";
import type { Metadata } from "next";
import { ArchiveRow } from "@/components/release-row";
import { ReleaseTimeline } from "@/components/release-timeline";
import { LATEST_RELEASES_LIMIT, type TimelineItem } from "@/lib/timeline";
import { SectionHead } from "@/components/section-head";
import {
  getAllGuides,
  getAllKernelReleases,
  getAllPortedRoms,
  getAllRecoveries,
  getAllRecoveryReleases,
  getAllReleases,
  getAllRoms,
  getHubStats,
} from "@/lib/content";
import {
  formatReleaseDate,
  kernelReleaseHref,
  recoveryHref,
  recoveryReleaseHref,
  releaseHref,
} from "@/lib/format";
import { site } from "@/lib/site";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: buildOpenGraph({
    title: `${site.name} — Custom ROMs for the ${site.device}`,
    description: site.tagline,
    path: "/",
  }),
  twitter: buildTwitter({
    title: `${site.name} — Custom ROMs for the ${site.device}`,
    description: site.tagline,
  }),
};

export default function HomePage() {
  const roms = [...getAllRoms()].sort((a, b) => {
    if (!a.latest) return 1;
    if (!b.latest) return -1;
    return b.latest.releaseDate.localeCompare(a.latest.releaseDate);
  });
  const portedRoms = [...getAllPortedRoms()].sort((a, b) => {
    if (!a.latest) return 1;
    if (!b.latest) return -1;
    return b.latest.releaseDate.localeCompare(a.latest.releaseDate);
  });
  const recoveries = [...getAllRecoveries()].sort((a, b) => {
    if (!a.latest) return 1;
    if (!b.latest) return -1;
    return b.latest.releaseDate.localeCompare(a.latest.releaseDate);
  });
  const guides = getAllGuides();
  const stats = getHubStats();

  // Global timeline: every ROM release AND kernel release, combined and
  // sorted newest first (ISO dates sort chronologically), trimmed to the
  // preview limit.
  const timelineItems: TimelineItem[] = [
    ...getAllReleases().map((release) => ({
      name: release.rom.name,
      version: release.version,
      href: releaseHref(release.romSlug, release.versionDir, release.section),
      dateISO: release.releaseDate,
      dateLabel: formatReleaseDate(release.releaseDate),
      meta: [
        release.section === "ported-roms" ? "Ported" : null,
        release.android,
        release.section === "ported-roms" ? null : release.qpr,
        release.section === "ported-roms"
          ? null
          : release.buildType.length > 0
            ? release.buildType.join(" / ")
            : null,
        release.section === "ported-roms"
          ? null
          : release.rom.support === "official"
            ? "Official"
            : "Unofficial",
      ]
        .filter(Boolean)
        .join(" • "),
      isLatest: release.versionDir === release.rom.latest?.versionDir,
    })),
    ...getAllKernelReleases().map((release) => ({
      name: release.kernel.name,
      version: release.version,
      href: kernelReleaseHref(release.kernelSlug, release.versionDir),
      dateISO: release.releaseDate,
      dateLabel: formatReleaseDate(release.releaseDate),
      meta: [
        release.android,
        release.linux ? `Linux ${release.linux}` : null,
        release.kernelSu,
      ]
        .filter(Boolean)
        .join(" • "),
      isLatest: release.versionDir === release.kernel.latest?.versionDir,
    })),
    ...getAllRecoveryReleases().map((release) => ({
      name: release.recovery.name,
      version: release.version,
      href: recoveryReleaseHref(
        release.recoverySlug,
        release.versionDir
      ),
      dateISO: release.releaseDate,
      dateLabel: formatReleaseDate(release.releaseDate),
      meta: ["Custom recovery", release.android]
        .filter(Boolean)
        .join(" • "),
      isLatest: release.versionDir === release.recovery.latest?.versionDir,
    })),
  ]
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO))
    .slice(0, LATEST_RELEASES_LIMIT);

  return (
    <>
      {/* Masthead */}
      <section className="border-b border-line">
        <div className="container-page pb-8 pt-10 sm:pb-10 sm:pt-14">
          <p className="eyebrow-accent">
            OnePlus Nord CE 3 5G · Codename ziti
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Ziti ROM Hub
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            Custom ROM releases, custom recoveries, kernels, flashing guides
            and device information for the OnePlus Nord CE 3 5G. Read the
            warnings before flashing anything.
          </p>

          {/* Archive statistics — each links into the archive */}
          <nav
            aria-label="Archive statistics"
            className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-5"
          >
            {[
              { label: "ROMs", value: stats.romCount, href: "/ziti/roms" },
              {
                label: "Ported ROMs",
                value: stats.portedRomCount,
                href: "/ziti/ported-roms",
              },
              { label: "Releases", value: stats.releaseCount, href: "/releases" },
              { label: "Kernels", value: stats.kernelCount, href: "/kernels" },
              {
                label: "Recoveries",
                value: stats.recoveryCount,
                href: "/recoveries",
              },
              {
                label: "Official ROMs",
                value: roms.filter((rom) => rom.support === "official").length,
                href: "/ziti/roms?status=official",
              },
              {
                label: "Unofficial ROMs",
                value: roms.filter((rom) => rom.support === "unofficial").length,
                href: "/ziti/roms?status=unofficial",
              },
              {
                label: "Ported Releases",
                value: stats.portedReleaseCount,
                href: "/releases",
              },
              {
                label: "Recovery Releases",
                value: stats.recoveryReleaseCount,
                href: "/recoveries",
              },
              { label: "Codename", value: site.codename },
            ].map((stat) =>
              stat.href ? (
                <Link
                  key={stat.label}
                  href={stat.href}
                  className="group block bg-background px-4 py-3.5 transition-colors hover:bg-surface"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    {stat.label}
                  </span>
                  <span className="mt-1 block font-mono text-xl font-semibold text-fg transition-colors group-hover:text-accent">
                    {stat.value}
                  </span>
                </Link>
              ) : (
                <div
                  key={stat.label}
                  className="bg-background px-4 py-3.5"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    {stat.label}
                  </span>
                  <span className="mt-1 block font-mono text-xl font-semibold text-fg">
                    {stat.value}
                  </span>
                </div>
              )
            )}
          </nav>
        </div>
      </section>

      {/* Warnings strip */}
      <section aria-labelledby="safety-strip" className="container-page pt-10">
        <div className="flex flex-col gap-4 border border-line border-l-2 border-l-accent bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-3.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent"
            >
              <path
                d="M12 3 2.5 20h19L12 3Zm0 6v5m0 3.2v.3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div>
              <h2
                id="safety-strip"
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent"
              >
                Warnings
              </h2>
              <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-fg/85">
                Read this if you update you device to 1301+ and wanna flash
                custom rom.
              </p>
            </div>
          </div>
          <Link href="/warnings" className="btn-outline-accent shrink-0">
            Read warnings
          </Link>
        </div>
      </section>

      {/* Body */}
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:py-16">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="custom-roms">
            <SectionHead
              label="Custom ROMs"
              href="/ziti/roms"
              linkLabel="All ROMs"
            />
            <div>
              {roms.map((rom) => (
                <ArchiveRow
                  key={rom.slug}
                  name={rom.name}
                  href={`/ziti/roms/${rom.slug}`}
                  description={rom.description}
                  androidBase={rom.androidBase}
                  support={rom.support}
                  latestVersion={rom.latest?.version}
                  releaseCount={rom.releaseCount}
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="ported-roms">
            <SectionHead
              label="Ported ROMs"
              href="/ziti/ported-roms"
              linkLabel="All ported ROMs"
            />
            {portedRoms.length > 0 ? (
              <div>
                {portedRoms.map((rom) => (
                  <ArchiveRow
                    key={rom.slug}
                    name={rom.name}
                    href={`/ziti/ported-roms/${rom.slug}`}
                    description={
                      rom.portedFrom
                        ? `Ported from ${rom.portedFrom} — ${rom.description}`
                        : rom.description
                    }
                    androidBase={rom.androidBase}
                    latestVersion={rom.latest?.version}
                    releaseCount={rom.releaseCount}
                  />
                ))}
              </div>
            ) : (
              <p className="border-b border-line py-6 text-[13.5px] text-muted">
                No ported ROMs published yet.{" "}
                <Link
                  href="/ziti/ported-roms"
                  className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                >
                  Visit the ported section →
                </Link>
              </p>
            )}
          </section>

          <section aria-labelledby="custom-recoveries">
            <SectionHead
              label="Custom Recoveries"
              href="/recoveries"
              linkLabel="All recoveries"
            />
            {recoveries.length > 0 ? (
              <div>
                {recoveries.map((recovery) => (
                  <ArchiveRow
                    key={recovery.slug}
                    name={recovery.name}
                    href={recoveryHref(recovery)}
                    description={recovery.description}
                    androidBase={
                      recovery.latest?.android ?? recovery.android ?? "—"
                    }
                    latestVersion={recovery.latest?.version}
                    releaseCount={recovery.releaseCount}
                  />
                ))}
              </div>
            ) : (
              <p className="border-b border-line py-6 text-[13.5px] text-muted">
                No custom recoveries published yet.{" "}
                <Link
                  href="/recoveries"
                  className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                >
                  Visit the recoveries section →
                </Link>
              </p>
            )}
          </section>

          <section aria-label="Release timeline">
            <SectionHead
              label="Release Timeline"
              href="/releases"
              linkLabel="All releases"
            />
            <p className="-mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
              Latest releases across the ziti ROM ecosystem.
            </p>
            <div className="mt-6">
              <ReleaseTimeline items={timelineItems} />
            </div>
            <Link
              href="/releases"
              className="mt-7 inline-block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
            >
              View all releases <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-12 lg:border-l lg:border-line lg:pl-10">
          <section aria-labelledby="home-guides">
            <SectionHead label="Guides" />
            <ul className="space-y-3">
              {guides.map((guide, index) => (
                <li key={guide.slug}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="group flex gap-3.5"
                  >
                    <span className="pt-0.5 font-mono text-[11px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-[14px] font-medium text-fg transition-colors group-hover:text-accent">
                        {guide.title}
                      </span>
                      {guide.description && (
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-faint">
                          {guide.description}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="home-device" className="panel px-4 py-4">
            <h2 id="home-device" className="eyebrow !text-muted">
              Device
            </h2>
            <dl className="mt-3.5 space-y-2.5 text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="text-faint">Device</dt>
                <dd className="text-right text-muted">Nord CE 3 5G</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-faint">Codename</dt>
                <dd className="font-mono text-[12px] text-muted">ziti</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-faint">Chipset</dt>
                <dd className="text-right text-muted">Snapdragon 782G</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-faint">Shipped Android</dt>
                <dd className="text-right text-muted">13 (OxygenOS 13)</dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </>
  );
}

export const dynamic = "force-static";
