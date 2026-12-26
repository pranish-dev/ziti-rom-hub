"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/status-badge";
import { formatReleaseDate } from "@/lib/format";

/** Lean serializable shape for the listing — no release bodies/payloads. */
export interface RomsListItem {
  name: string;
  slug: string;
  support: "official" | "unofficial";
  androidBase: string;
  maintainer: string;
  description: string;
  /** Source device/ROM note for ported entries. */
  portedFrom?: string;
  latestVersion?: string;
  latestDate?: string;
  releaseCount: number;
}

type StatusFilter = "official" | "unofficial";

function readStatusFilter(): StatusFilter | undefined {
  const value = new URLSearchParams(window.location.search).get("status");
  return value === "official" || value === "unofficial" ? value : undefined;
}

export function RomsBrowser({
  roms,
  basePath = "/ziti/roms",
  showStatusFilter = true,
  showStatusBadge = true,
  emptyMessage = "No ROMs published yet.",
}: {
  roms: RomsListItem[];
  basePath?: string;
  showStatusFilter?: boolean;
  showStatusBadge?: boolean;
  emptyMessage?: string;
}) {
  const [status, setStatus] = useState<StatusFilter | undefined>();
  const filters: Array<{
    label: string;
    href: string;
    value?: StatusFilter;
  }> = [
    { label: "All ROMs", href: basePath },
    { label: "Official", href: `${basePath}?status=official`, value: "official" },
    {
      label: "Unofficial",
      href: `${basePath}?status=unofficial`,
      value: "unofficial",
    },
  ];

  // Read the ?status= param on load (shareable/bookmarked URLs) and on
  // back/forward navigation.
  useEffect(() => {
    if (!showStatusFilter) return;
    const sync = () => setStatus(readStatusFilter());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [showStatusFilter]);

  const filtered =
    showStatusFilter && status
      ? roms.filter((rom) => rom.support === status)
      : roms;

  return (
    <>
      {/* Compact status filter */}
      {showStatusFilter && (
        <div
          role="group"
          aria-label="Filter ROMs by status"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {filters.map((filter) => {
            const isActive = status === filter.value;
            return (
              <Link
                key={filter.label}
                href={filter.href}
                onClick={() => setStatus(filter.value)}
                aria-pressed={isActive}
                className={`inline-flex items-center border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-line bg-raised text-muted hover:border-muted/60 hover:text-fg"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
          {status && (
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              {filtered.length} of {roms.length}{" "}
              {roms.length === 1 ? "ROM" : "ROMs"}
            </span>
          )}
        </div>
      )}

      <ul className="mt-10 border-t border-line">
        {filtered.map((rom) => (
          <li key={rom.slug} className="border-b border-line">
            <Link
              href={`${basePath}/${rom.slug}`}
              className="group grid gap-1.5 px-2 py-5 transition-colors hover:bg-surface sm:-mx-2 sm:grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto] sm:gap-6 sm:px-3"
            >
              <span>
                <span className="block text-[16px] font-semibold text-fg transition-colors group-hover:text-accent">
                  {rom.name}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                  {showStatusBadge && <StatusBadge support={rom.support} />}
                  <span>{rom.androidBase}</span>
                  <span>·</span>
                  {/* Plain text: the row is a link, and <a> cannot nest inside <a>.
                      The clickable Telegram link lives on the ROM detail page. */}
                  <span>Maintainer {rom.maintainer}</span>
                  {rom.portedFrom && (
                    <>
                      <span>·</span>
                      <span>Ported from {rom.portedFrom}</span>
                    </>
                  )}
                </span>
              </span>
              <span className="max-w-xl self-center text-[13px] leading-relaxed text-muted line-clamp-2">
                {rom.description}
              </span>
              <span className="self-center font-mono text-[11px] uppercase tracking-[0.14em] text-faint sm:text-right">
                Latest <span className="text-muted">{rom.latestVersion ?? "—"}</span>
                {rom.latestDate && (
                  <span className="mt-1 block">
                    {formatReleaseDate(rom.latestDate)}
                  </span>
                )}
                <span className="mt-1 block">
                  {rom.releaseCount}{" "}
                  {rom.releaseCount === 1 ? "release" : "releases"}
                </span>
              </span>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="border-b border-line py-10 text-center text-[14px] text-faint">
            {showStatusFilter && status
              ? `No ${status} ROMs available yet.`
              : emptyMessage}
          </li>
        )}
      </ul>
    </>
  );
}