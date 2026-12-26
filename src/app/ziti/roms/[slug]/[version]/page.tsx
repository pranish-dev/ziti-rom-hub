import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleaseDetail } from "@/components/release-detail";
import { getAllReleases, getRelease } from "@/lib/content";
import { releaseHref } from "@/lib/format";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllReleases()
    .filter((release) => release.section === "roms")
    .map((release) => ({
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
  const release = getRelease(slug, version);
  if (!release) return {};
  const title = `${release.rom.name} ${release.version} for the ${release.rom.device} (${release.rom.codename})`;
  const description =
    release.bodyExcerpt.slice(0, 155) ||
    `${release.version} of ${release.rom.name} for the ${release.rom.device}, based on ${release.android}.`;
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

export default async function ReleasePage({
  params,
}: {
  params: Promise<{ slug: string; version: string }>;
}) {
  const { slug, version } = await params;
  const release = getRelease(slug, version);
  if (!release) notFound();

  return <ReleaseDetail release={release} />;
}
