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
    cache: "force-cache",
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

// Never throws — the page must render even if the API is down at build time.
export async function getContributions(
  username: string
): Promise<ContributionData | null> {
  try {
    return await fetchContributions(username);
  } catch (err) {
    console.error("Failed to load GitHub contributions:", err);
    return null;
  }
}
