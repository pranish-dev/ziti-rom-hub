import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MarkdownBody } from "@/components/markdown-body";
import { MetaList, MetaRow, SectionHead } from "@/components/section-head";
import { ScreenshotGallery } from "@/components/screenshot-gallery";
import { WarningBox } from "@/components/warning-box";
import {
  getAllRecoveryReleases,
  getRecoveryRelease,
} from "@/lib/content";
import {
  downloadHostLabel,
  formatReleaseDate,
  recoveryHref,
  recoveryReleaseHref,
} from "@/lib/format";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const releases = getAllRecoveryReleases();
  if (releases.length === 0) {
    // `output: "export"` cannot build a dynamic route with zero params —
    // export a placeholder that renders 404 via notFound() until real
    // recovery release content exists.
    return [
      { slug: "ziti-no-recoveries-yet", version: "ziti-no-releases-yet" },
    ];
  }
  return releases.map((release) => ({
    slug: release.recoverySlug,
    version: release.versionDir,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; version: string }>;
}): Promise<Metadata> {
  const { slug, version } = await params;
  const release = getRecoveryRelease(slug, version);
  if (!release) return {};
  const title = `${release.recovery.name} ${release.version} recovery — Ziti ROM Hub`;
  const description =
    release.bodyExcerpt.slice(0, 155) ||
    `${release.recovery.name} ${release.version} custom recovery for the ${site.device} (${site.codename}).`;
  const path = recoveryReleaseHref(slug, version);
  const image = release.banner
    ? {
        url: release.banner,
        width: release.bannerWidth,
        height: release.bannerHeight,
        alt: `${release.recovery.name} ${release.version} banner`,
      }
    : null;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: buildOpenGraph({
      title,
      description,
      path,
      type: "article",
      image,
      publishedTime: release.releaseDate,
    }),
    twitter: buildTwitter({ title, description, image }),
  };
}

export default async function RecoveryReleasePage({
  params,
}: {
  params: Promise<{ slug: string; version: string }>;
}) {
  const { slug, version } = await params;
  const release = getRecoveryRelease(slug, version);
  if (!release) notFound();

  const recovery = release.recovery;
  const otherReleases = recovery.releases
    .filter((candidate) => candidate.versionDir !== release.versionDir)
    .slice(0, 5);
  const primaryHost = release.downloads.primary
    ? downloadHostLabel(release.downloads.primary)
    : null;

  const facts: Array<{ label: string; value: string; wide?: boolean }> = [
    {
      label: "Released",
      value: formatReleaseDate(release.releaseDate),
      wide: true,
    },
    { label: "Android", value: release.android },
    { label: "Maintainer", value: recovery.maintainer, wide: true },
  ];

  return (
    <div className="container-page pb-16 pt-10 sm:pt-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Recoveries", href: "/recoveries" },
          { label: recovery.name, href: recoveryHref(recovery) },
          { label: release.version },
        ]}
      />

      <header>
        <p className="eyebrow-accent">
          Recovery Release · {recovery.name}
        </p>
        <h1 className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {recovery.name}{" "}
          <span className="font-mono tracking-tight text-accent">
            {release.version}
          </span>
        </h1>
        <p className="mt-2 text-[14px] text-muted">
          For the {site.device}{" "}
          <span className="font-mono text-[13px] text-faint">({site.codename})</span>
        </p>
      </header>

      {release.banner && (
        <div className="mt-8 border border-line bg-surface">
          <Image
            src={release.banner}
            alt={`${recovery.name} ${release.version} recovery banner`}
            width={release.bannerWidth ?? 1600}
            height={release.bannerHeight ?? 900}
            priority
            sizes="(max-width: 1152px) 100vw, 1104px"
            className="h-auto w-full"
          />
        </div>
      )}

      {/* Key facts strip */}
      <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-background px-3.5 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              {fact.label}
            </dt>
            <dd
              className={`mt-1 text-[13.5px] leading-snug text-fg ${
                fact.wide ? "" : "font-mono"
              }`}
            >
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {release.warnings.length > 0 && (
        <div className="mt-8">
          <WarningBox items={release.warnings} />
        </div>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-16">
        <div className="min-w-0 space-y-14">
          {/* Downloads */}
          {(release.downloads.primary ||
            release.downloads.mirror ||
            release.downloads.changelog) && (
            <section aria-labelledby="downloads-heading">
              <SectionHead label="Downloads" />
              <div
                id="downloads-heading"
                className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3"
              >
                {release.downloads.primary && primaryHost && (
                  <a
                    href={release.downloads.primary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary min-w-[220px]"
                  >
                    Download from {primaryHost} ↗
                  </a>
                )}
                {release.downloads.mirror && (
                  <a
                    href={release.downloads.mirror}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Mirror ({downloadHostLabel(release.downloads.mirror)}) ↗
                  </a>
                )}
                {release.downloads.changelog && (
                  <a
                    href={release.downloads.changelog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Changelog ↗
                  </a>
                )}
              </div>
              <p className="mt-3.5 text-[12.5px] leading-relaxed text-faint">
                Recovery images are not hosted in this repository — links lead to
                the maintainer&apos;s original hosting
                {primaryHost ? ` (${primaryHost})` : ""}. Verify checksums before
                flashing.
              </p>
            </section>
          )}

          {/* Requirements */}
          {(release.requirements.firmware || release.requirements.arb) && (
            <section aria-labelledby="requirements-heading">
              <SectionHead label="Requirements" />
              <dl
                id="requirements-heading"
                className="panel divide-y divide-line-soft px-4 py-1"
              >
                {release.requirements.firmware && (
                  <div className="py-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                      Required firmware
                    </dt>
                    <dd className="mt-1.5 text-[14px] leading-relaxed text-fg">
                      {release.requirements.firmware}
                    </dd>
                  </div>
                )}
                {release.requirements.arb && (
                  <div className="py-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                      Anti-rollback (ARB)
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] leading-relaxed">
                      <span className="border border-accent/50 bg-accent/10 px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        ARB notice
                      </span>
                      <span className="text-fg">
                        {release.requirements.arb}
                      </span>
                    </dd>
                  </div>
                )}
              </dl>
            </section>
          )}

          {/* Features */}
          {release.features.length > 0 && (
            <section aria-labelledby="features-heading">
              <SectionHead label="Features" />
              <ul
                id="features-heading"
                className="grid gap-x-8 gap-y-2 sm:grid-cols-2"
              >
                {release.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-[14px] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[3px] shrink-0 font-mono text-accent"
                    >
                      –
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Screenshots */}
          {release.screenshots.length > 0 && (
            <section aria-labelledby="screenshots-heading">
              <SectionHead
                label={`Screenshots (${release.screenshots.length})`}
              />
              <ScreenshotGallery
                images={release.screenshots}
                altBase={`${recovery.name} ${release.version}`}
              />
            </section>
          )}

          {/* Changelog / installation notes */}
          <section aria-label="Release notes and installation">
            <SectionHead label="Release notes & installation" />
            <MarkdownBody
              html={release.bodyHtml}
              className="md max-w-3xl [&_h2:first-child]:!mt-0"
            />
          </section>

          {/* Credits */}
          {release.credits.length > 0 && (
            <section aria-labelledby="credits-heading">
              <SectionHead label="Credits" />
              <ul id="credits-heading" className="space-y-1.5">
                {release.credits.map((credit) => (
                  <li
                    key={credit}
                    className="flex gap-2.5 font-mono text-[13px] text-muted"
                  >
                    <span aria-hidden="true" className="text-faint">
                      ·
                    </span>
                    {credit}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-10 lg:border-l lg:border-line lg:pl-10">
          <section aria-label="Release details">
            <MetaList>
              <MetaRow label="Version">
                <span className="font-mono">{release.version}</span>
              </MetaRow>
              <MetaRow label="Released">
                {formatReleaseDate(release.releaseDate)}
              </MetaRow>
              <MetaRow label="Android">{release.android}</MetaRow>
              <MetaRow label="Maintainer">{recovery.maintainer}</MetaRow>
              {release.requirements.firmware && (
                <MetaRow label="Firmware">
                  {release.requirements.firmware}
                </MetaRow>
              )}
            </MetaList>
          </section>

          {otherReleases.length > 0 && (
            <section aria-labelledby="other-releases">
              <SectionHead label="Other releases" />
              <ul id="other-releases" className="-mt-2">
                {otherReleases.map((other) => (
                  <li key={other.versionDir}>
                    <Link
                      href={recoveryReleaseHref(
                        other.recoverySlug,
                        other.versionDir
                      )}
                      className="group -mx-1 flex items-baseline justify-between gap-3 border-b border-line-soft px-1 py-2.5 transition-colors last:border-b-0 hover:bg-surface"
                    >
                      <span className="font-mono text-[13.5px] font-medium text-fg transition-colors group-hover:text-accent">
                        {other.version}
                      </span>
                      <time
                        dateTime={other.releaseDate}
                        className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-faint"
                      >
                        {formatReleaseDate(other.releaseDate)}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={recoveryHref(recovery)}
                className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
              >
                All {recovery.name} releases →
              </Link>
            </section>
          )}

          {(release.source || release.changelog || recovery.source) && (
            <section aria-labelledby="source-links">
              <SectionHead label="Links" />
              <ul id="source-links" className="-mt-2">
                {(release.source ?? recovery.source) && (
                  <li>
                    <a
                      href={release.source ?? recovery.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 border-b border-line-soft py-2.5 text-[13.5px] text-muted transition-colors last:border-b-0 hover:text-accent"
                    >
                      <span className="truncate">Source code</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-faint group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                )}
                {release.changelog && (
                  <li>
                    <a
                      href={release.changelog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 border-b border-line-soft py-2.5 text-[13.5px] text-muted transition-colors last:border-b-0 hover:text-accent"
                    >
                      <span className="truncate">Changelog</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-faint group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </section>
          )}

          <section
            aria-labelledby="side-safety"
            className="panel border-l-2 border-l-accent px-4 py-4"
          >
            <h2 id="side-safety" className="eyebrow !text-muted">
              Warnings
            </h2>
            <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
              Recovery mistakes can leave the device unable to boot. Read the
              warnings before flashing.
            </p>
            <Link
              href="/warnings"
              className="mt-3 inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Warnings →
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
