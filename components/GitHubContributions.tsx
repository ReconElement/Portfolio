"use client";

import { useEffect, useMemo, useState } from "react";
import {
  fetchMergedContributions,
  type ApiDay,
  type ContributionData,
} from "@/lib/github-contributions";

const CELL_PITCH = 14;
const CELL_SIZE = 11;
const GRID_TOP = 20;
const FALLBACK_WEEKS = 53;
// A month label needs about this much room before the next one.
const MIN_LABEL_GAP = 3 * CELL_PITCH;
const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Level → fill class
const LEVEL_FILLS: Record<number, string> = {
  0: "fill-zinc-900/40",
  1: "fill-zinc-700/50",
  2: "fill-zinc-600/60",
  3: "fill-zinc-500/70",
  4: "fill-zinc-400/80",
};

type Cell = { x: number; y: number; level: number; count: number };
type MonthLabel = { label: string; x: number };

// Placeholder grid shown until real data is available — same footprint as a full year.
const PLACEHOLDER_CELLS = Array.from({ length: FALLBACK_WEEKS * 7 }, (_, i) => ({
  x: Math.floor(i / 7) * CELL_PITCH,
  y: GRID_TOP + (i % 7) * CELL_PITCH,
}));

// Lays real days out on the same Sunday-start weekly grid the SVG expects.
function buildGrid(days: ApiDay[]): { cells: Cell[]; months: MonthLabel[] } {
  if (days.length === 0) return { cells: [], months: [] };

  const firstDow = new Date(`${days[0].date}T00:00:00`).getDay();
  const cells: Cell[] = [];
  const months: MonthLabel[] = [];
  let lastMonth = -1;

  days.forEach((day, i) => {
    const slot = i + firstDow;
    const x = Math.floor(slot / 7) * CELL_PITCH;
    const y = GRID_TOP + (slot % 7) * CELL_PITCH;
    cells.push({ x, y, level: day.level, count: day.count });

    const month = new Date(`${day.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      // The year window starts mid-month, so its first month can span a
      // single column; drop that label rather than print two on top of
      // each other.
      const prev = months[months.length - 1];
      if (prev && x - prev.x < MIN_LABEL_GAP) months.pop();
      months.push({ label: MONTH_NAMES[month], x });
      lastMonth = month;
    }
  });

  return { cells, months };
}

export default function GitHubContributions({
  usernames,
  initialData,
}: {
  usernames: string[];
  initialData: ContributionData | null;
}) {
  const [data, setData] = useState<ContributionData | null>(initialData);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const key = usernames.join(",");

  // The build-time data can be days old: refresh it in the browser once. If
  // that fails, keep whatever the build had (or show the empty grid).
  useEffect(() => {
    let cancelled = false;
    fetchMergedContributions(key.split(","))
      .then((fresh) => {
        if (!cancelled) setData(fresh);
      })
      .catch((err) => {
        console.error("Failed to load GitHub contributions:", err);
        if (!cancelled) setFallbackFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  const { cells, months } = useMemo(
    () => (data ? buildGrid(data.contributions) : { cells: [], months: [] }),
    [data]
  );
  const loading = !data && !fallbackFailed;

  const width = cells.length
    ? Math.max(...cells.map((c) => c.x)) + CELL_SIZE
    : (FALLBACK_WEEKS - 1) * CELL_PITCH + CELL_SIZE;

  return (
    <div className="relative">
      <div className="flex w-max max-w-full flex-col gap-3" style={{ fontSize: 12 }}>
        <div className="max-w-full overflow-x-auto overflow-y-hidden contribution-scroll">
          <svg
            className="block overflow-visible"
            height="115"
            viewBox={`0 0 ${width} 115`}
            width={width}
          >
            {/* Month labels */}
            <g className="fill-zinc-500 text-[12px]">
              {months.map((m, i) => (
                <text key={`${m.label}-${i}`} x={m.x} dominantBaseline="hanging">
                  {m.label}
                </text>
              ))}
            </g>

            {/* Contribution cells */}
            {data ? (
              cells.map((cell, i) => (
                <rect
                  key={i}
                  className={`${LEVEL_FILLS[cell.level]} transition-all duration-200 hover:opacity-80 cursor-pointer`}
                  height="11"
                  rx="2"
                  ry="2"
                  width="11"
                  x={cell.x}
                  y={cell.y}
                />
              ))
            ) : (
              <g className={loading ? "animate-pulse" : undefined}>
                {PLACEHOLDER_CELLS.map((cell, i) => (
                  <rect
                    key={i}
                    className={LEVEL_FILLS[0]}
                    height="11"
                    rx="2"
                    ry="2"
                    width="11"
                    x={cell.x}
                    y={cell.y}
                  />
                ))}
              </g>
            )}
          </svg>
        </div>

        {/* Bottom row: total + legend */}
        <div className="flex flex-wrap gap-2 items-center justify-between">
          <div className="text-zinc-500 text-xs">
            {data ? (
              <>
                <span className="font-medium text-zinc-300">
                  {data.total.lastYear}
                </span>{" "}
                contributions{" "}
                <span className="hidden md:inline-block">in the last year</span>
                {usernames.length > 1 && (
                  <span className="text-zinc-600"> · {usernames.length} accounts</span>
                )}
              </>
            ) : (
              <span className={loading ? "animate-pulse" : undefined}>
                — contributions{" "}
                <span className="hidden md:inline-block">in the last year</span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-1 text-zinc-500 text-xs">Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <svg key={level} height="11" width="11">
                <rect
                  className={LEVEL_FILLS[level]}
                  height="11"
                  rx="2"
                  ry="2"
                  width="11"
                />
              </svg>
            ))}
            <span className="ml-1 text-zinc-500 text-xs">More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
