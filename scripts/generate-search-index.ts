/**
 * Generates the client-side search index as a static JSON file.
 *
 * Replaces the former /api/search route: with `output: "export"` a route
 * file is emitted without an extension, which Cloudflare Pages would serve
 * with the wrong content type. Writing public/search-index.json instead
 * guarantees correct headers on any static host.
 *
 * Run directly:  npm run generate-search-index
 * (also runs automatically before `npm run build`)
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";

import {
  getAllGuides,
  getAllKernelReleases,
  getAllKernels,
  getAllPortedRoms,
  getAllRecoveries,
  getAllRecoveryReleases,
  getAllRoms,
  getAllReleases,
} from "../src/lib/content";
import {
  formatReleaseDate,
  kernelHref,
  kernelReleaseHref,
  recoveryHref,
  recoveryReleaseHref,
  releaseHref,
  romHref,
} from "../src/lib/format";
import type { SearchEntry } from "../src/lib/search";

function toTerms(parts: Array<string | undefined>): string {
  return parts
    .filter((part): part is string => Boolean(part))
    .join(" ")
    .toLowerCase()
    .replace(/\s+/g, " ");
}

async function main() {
  const entries: SearchEntry[] = [];

  for (const rom of [...getAllRoms(), ...getAllPortedRoms()]) {
    const isPorted = rom.section === "ported-roms";
    entries.push({
      kind: "ROM",
      title: rom.name,
      subtitle: `${isPorted ? "Ported" : rom.support === "official" ? "Official" : "Unofficial"} · ${rom.device} · ${rom.androidBase} · ${rom.maintainer}`,
      url: romHref(rom),
      terms: toTerms([
        rom.name,
        rom.slug,
        rom.codename,
        rom.device,
        rom.maintainer,
        rom.androidBase,
        rom.support,
        isPorted ? "ported port" : "standard",
        rom.portedFrom,
        rom.description,
      ]),
    });
  }

  for (const release of getAllReleases()) {
    const isPorted = release.section === "ported-roms";
    entries.push({
      kind: "Release",
      title: `${release.rom.name} ${release.version}`,
      subtitle: `${isPorted ? "Ported · " : ""}${release.android}${!isPorted && release.qpr ? ` · ${release.qpr}` : ""} · ${formatReleaseDate(release.releaseDate)}`,
      url: releaseHref(release.romSlug, release.versionDir, release.section),
      terms: toTerms([
        release.rom.name,
        release.rom.codename,
        release.rom.support,
        isPorted ? "ported port" : "standard",
        release.rom.portedFrom,
        release.version,
        release.android,
        isPorted ? undefined : release.qpr,
        ...(isPorted ? [] : release.buildType),
        release.maintainer ?? release.rom.maintainer,
        release.releaseDate,
        release.bodyExcerpt,
      ]),
    });
  }

  for (const guide of getAllGuides()) {
    entries.push({
      kind: "Guide",
      title: guide.title,
      subtitle: "Guide · OnePlus Nord CE 3 5G (ziti)",
      url: `/guides/${guide.slug}`,
      terms: toTerms([guide.title, guide.slug, guide.description]),
    });
  }

  for (const kernel of getAllKernels()) {
    entries.push({
      kind: "Kernel",
      title: kernel.name,
      subtitle: `${kernel.android ?? "Android"} · ${kernel.maintainer}`,
      url: kernelHref(kernel),
      terms: toTerms([
        kernel.name,
        kernel.slug,
        kernel.maintainer,
        kernel.android,
        kernel.linux,
        kernel.description,
        ...kernel.features,
      ]),
    });
  }

  for (const release of getAllKernelReleases()) {
    entries.push({
      kind: "Kernel Release",
      title: `${release.kernel.name} ${release.version}`,
      subtitle: `${release.android}${
        release.linux ? ` · Linux ${release.linux}` : ""
      } · ${formatReleaseDate(release.releaseDate)}`,
      url: kernelReleaseHref(release.kernelSlug, release.versionDir),
      terms: toTerms([
        release.kernel.name,
        release.kernel.slug,
        release.version,
        release.android,
        release.linux,
        release.kernelSu,
        release.susfs,
        ...release.supportedROMs,
        ...release.supportedOOS,
        release.releaseDate,
        release.bodyExcerpt,
      ]),
    });
  }

  for (const recovery of getAllRecoveries()) {
    entries.push({
      kind: "Recovery",
      title: recovery.name,
      subtitle: `${recovery.android ?? "Android"} · Custom recovery · ${recovery.maintainer}`,
      url: recoveryHref(recovery),
      terms: toTerms([
        recovery.name,
        recovery.slug,
        recovery.maintainer,
        recovery.android,
        recovery.description,
        ...recovery.features,
      ]),
    });
  }

  for (const release of getAllRecoveryReleases()) {
    entries.push({
      kind: "Recovery Release",
      title: `${release.recovery.name} ${release.version}`,
      subtitle: `${release.android} · ${formatReleaseDate(release.releaseDate)}`,
      url: recoveryReleaseHref(release.recoverySlug, release.versionDir),
      terms: toTerms([
        release.recovery.name,
        release.recovery.slug,
        release.version,
        release.android,
        release.requirements.firmware,
        ...release.features,
        release.releaseDate,
        release.bodyExcerpt,
      ]),
    });
  }

  const destination = path.join(process.cwd(), "public", "search-index.json");
  await writeFile(destination, JSON.stringify(entries), "utf8");
  console.log(
    `[search-index] ${entries.length} entries written to public/search-index.json`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});