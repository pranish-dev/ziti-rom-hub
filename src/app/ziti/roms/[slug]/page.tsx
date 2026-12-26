import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RomDetail } from "@/components/rom-detail";
import { getAllRoms, getRom } from "@/lib/content";
import { romSectionHref } from "@/lib/format";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllRoms().map((rom) => ({ slug: rom.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rom = getRom(slug);
  if (!rom) return {};
  const title = `${rom.name} for the ${rom.device} (${rom.codename})`;
  const description = [
    `${rom.name} releases and downloads for the ${rom.device} (${rom.codename}).`,
    rom.latest
      ? `Latest: ${rom.latest.version} · ${rom.androidBase}.`
      : `Based on ${rom.androidBase}.`,
  ].join(" ");
  // Prefer the latest release banner as the share image; fall back to og.png.
  const image = rom.latest?.banner
    ? {
        url: rom.latest.banner,
        width: rom.latest.bannerWidth,
        height: rom.latest.bannerHeight,
        alt: `${rom.name} ${rom.latest.version} banner`,
      }
    : null;
  const path = `${romSectionHref(rom.section)}/${rom.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: buildOpenGraph({
      title,
      description,
      path,
      image,
    }),
    twitter: buildTwitter({ title, description, image }),
  };
}

export default async function RomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rom = getRom(slug);
  if (!rom) notFound();

  return <RomDetail rom={rom} />;
}
