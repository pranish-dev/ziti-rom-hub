import type { MetadataRoute } from "next";
import {
  getAllGuides,
  getAllPortedRoms,
  getAllKernelReleases,
  getAllKernels,
  getAllRecoveries,
  getAllRecoveryReleases,
  getAllRoms,
  getAllReleases,
} from "@/lib/content";
import {
  kernelHref,
  kernelReleaseHref,
  recoveryHref,
  recoveryReleaseHref,
  releaseHref,
  romHref,
} from "@/lib/format";
import { site } from "@/lib/site";

// Required for `output: "export"` — emits a static sitemap.xml at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/ziti/roms",
    "/ziti/ported-roms",
    "/kernels",
    "/recoveries",
    "/releases",
    "/guides",
    "/warnings",
    "/about",
    "/search",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const roms: MetadataRoute.Sitemap = getAllRoms().map((rom) => ({
    url: `${site.url}${romHref(rom)}`,
    lastModified: rom.latest ? new Date(`${rom.latest.releaseDate}T00:00:00Z`) : now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const portedRoms: MetadataRoute.Sitemap = getAllPortedRoms().map((rom) => ({
    url: `${site.url}${romHref(rom)}`,
    lastModified: rom.latest
      ? new Date(`${rom.latest.releaseDate}T00:00:00Z`)
      : now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const releases: MetadataRoute.Sitemap = getAllReleases().map((release) => ({
    url: `${site.url}${releaseHref(
      release.romSlug,
      release.versionDir,
      release.section
    )}`,
    lastModified: new Date(`${release.releaseDate}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const kernels: MetadataRoute.Sitemap = getAllKernels().map((kernel) => ({
    url: `${site.url}${kernelHref(kernel)}`,
    lastModified: kernel.latest
      ? new Date(`${kernel.latest.releaseDate}T00:00:00Z`)
      : now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const kernelReleases: MetadataRoute.Sitemap = getAllKernelReleases().map(
    (release) => ({
      url: `${site.url}${kernelReleaseHref(release.kernelSlug, release.versionDir)}`,
      lastModified: new Date(`${release.releaseDate}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  const recoveries: MetadataRoute.Sitemap = getAllRecoveries().map(
    (recovery) => ({
      url: `${site.url}${recoveryHref(recovery)}`,
      lastModified: recovery.latest
        ? new Date(`${recovery.latest.releaseDate}T00:00:00Z`)
        : now,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const recoveryReleases: MetadataRoute.Sitemap = getAllRecoveryReleases().map(
    (release) => ({
      url: `${site.url}${recoveryReleaseHref(
        release.recoverySlug,
        release.versionDir
      )}`,
      lastModified: new Date(`${release.releaseDate}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  const guides: MetadataRoute.Sitemap = getAllGuides().map((guide) => ({
    url: `${site.url}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...roms,
    ...portedRoms,
    ...releases,
    ...kernels,
    ...kernelReleases,
    ...recoveries,
    ...recoveryReleases,
    ...guides,
  ];
}
