import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RomDetail } from "@/components/rom-detail";
import { getAllPortedRoms, getPortedRom } from "@/lib/content";
import { romSectionHref } from "@/lib/format";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  const roms = getAllPortedRoms();
  if (roms.length === 0) {
    // `output: "export"` cannot build a dynamic route with zero params —
    // export a placeholder that renders 404 via notFound() until real
    // ported ROM content exists.
    return [{ slug: "no-ported-roms-yet" }];
  }
  return roms.map((rom) => ({ slug: rom.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rom = getPortedRom(slug);
  if (!rom) return {};
  const title = `${rom.name} (Ported) for the ${rom.device} (${rom.codename})`;
  const description = [
    `Ported ${rom.name} releases and downloads for the ${rom.device} (${rom.codename}).`,
    rom.portedFrom ? `Ported from ${rom.portedFrom}.` : undefined,
    rom.latest
      ? `Latest: ${rom.latest.version} · ${rom.androidBase}.`
      : `Based on ${rom.androidBase}.`,
  ]
    .filter(Boolean)
    .join(" ");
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

export default async function PortedRomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rom = getPortedRom(slug);
  if (!rom) notFound();

  return <RomDetail rom={rom} />;
}
