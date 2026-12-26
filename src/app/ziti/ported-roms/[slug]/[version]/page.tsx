import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleaseDetail } from "@/components/release-detail";
import { getAllReleases, getPortedRelease } from "@/lib/content";
import { releaseHref } from "@/lib/format";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  const releases = getAllReleases().filter(
    (release) => release.section === "ported-roms"
  );
  if (releases.length === 0) {
    // `output: "export"` cannot build a dynamic route with zero params —
    // export a placeholder that renders 404 via notFound() until real
    // ported ROM releases exist.
    return [{ slug: "no-ported-roms-yet", version: "no-releases-yet" }];
  }
  return releases.map((release) => ({
    slug: release.romSlug,
    version: release.versionDir,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; version: string }>;
}): Promise<Metadata> {
  const { slug, version } = await params;
  const release = getPortedRelease(slug, version);
  if (!release) return {};
  const title = `${release.rom.name} ${release.version} (Ported) for the ${release.rom.device} (${release.rom.codename})`;
  const description =
    release.bodyExcerpt.slice(0, 155) ||
    `Ported ${release.version} of ${release.rom.name} for the ${release.rom.device}, based on ${release.android}.`;
  const image = release.banner
    ? {
        url: release.banner,
        width: release.bannerWidth,
        height: release.bannerHeight,
        alt: `${release.rom.name} ${release.version} banner`,
      }
    : null;
  const path = releaseHref(slug, version, release.section);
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

export default async function PortedRomReleasePage({
  params,
}: {
  params: Promise<{ slug: string; version: string }>;
}) {
  const { slug, version } = await params;
  const release = getPortedRelease(slug, version);
  if (!release) notFound();

  return <ReleaseDetail release={release} />;
}
