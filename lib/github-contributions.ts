const API_BASE = "https://github-contributions-api.jogruber.de/v4";

export type ApiDay = { date: string; count: number; level: number };

export type ContributionData = {
  total: { lastYear: number };
  contributions: ApiDay[];
};

export async function fetchContributions(
  username: string
): Promise<ContributionData> {
  const res = await fetch(`${API_BASE}/${username}?y=last`, {
    // Builds may reuse a cached copy; browsers must revalidate, or a visitor
    // keeps seeing whatever their browser cached first.
    cache: typeof window === "undefined" ? "force-cache" : "no-cache",
    // The build must not wait on this third-party API: on Vercel it has hung
    // until the 60 s page-generation limit. On timeout the page ships without
    // the data and the heatmap fetches it in the browser instead.
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`GitHub contributions request failed: ${res.status}`);
  }
  return (await res.json()) as ContributionData;
}

// Adds several accounts' calendars day by day, then re-derives the 0–4 shade
// levels from the combined counts (quartiles of the non-zero days, as GitHub
// does), since each account's own levels are relative to its own busiest day.
export function mergeContributions(list: ContributionData[]): ContributionData {
  const byDate = new Map<string, number>();
  for (const data of list) {
    for (const day of data.contributions) {
      byDate.set(day.date, (byDate.get(day.date) ?? 0) + day.count);
    }
  }
  const days = [...byDate.entries()].sort(([a], [b]) => a.localeCompare(b));
  const nonZero = days.map(([, c]) => c).filter((c) => c > 0).sort((a, b) => a - b);
  const q = (p: number) => nonZero[Math.min(nonZero.length - 1, Math.floor(p * nonZero.length))] ?? 0;
  const [q1, q2, q3] = [q(0.25), q(0.5), q(0.75)];
  const level = (c: number) => (c === 0 ? 0 : c <= q1 ? 1 : c <= q2 ? 2 : c <= q3 ? 3 : 4);
  return {
    total: { lastYear: list.reduce((sum, d) => sum + d.total.lastYear, 0) },
    contributions: days.map(([date, count]) => ({ date, count, level: level(count) })),
  };
}

// One combined calendar for several accounts. An account that fails to load
// is left out rather than failing the whole heatmap.
export async function fetchMergedContributions(
  usernames: string[]
): Promise<ContributionData> {
  const results = await Promise.allSettled(usernames.map(fetchContributions));
  const ok = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  if (!ok.length) throw new Error("GitHub contributions: no account could be loaded");
  return mergeContributions(ok);
}

// Never throws — the page must render even if the API is down at build time.
export async function getContributions(
  usernames: string[]
): Promise<ContributionData | null> {
  try {
    return await fetchMergedContributions(usernames);
  } catch (err) {
    console.error("Failed to load GitHub contributions:", err);
    return null;
  }
}
