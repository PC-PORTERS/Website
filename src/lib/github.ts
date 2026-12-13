import { cacheLife } from "next/cache";
import { SITE_LINKS } from "@/data/siteContent";

export interface LatestReleaseInfo {
  tagName: string;
  isPrerelease: boolean;
  htmlUrl: string;
}

const FALLBACK_RELEASE: LatestReleaseInfo = {
  tagName: "v2.0.0b",
  isPrerelease: true,
  htmlUrl: SITE_LINKS.releases,
};

/**
 * Fetches the newest GitHub release (including pre-releases) and caches it
 * for up to an hour via Next.js Cache Components (`use cache`).
 */
export async function getLatestRelease(): Promise<LatestReleaseInfo> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(
      "https://api.github.com/repos/PC-PORTERS/SplatPC-Splatoon-Native-PC-Port/releases?per_page=1",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "SplatPortWebsite",
        },
        signal: AbortSignal.timeout(4000),
      },
    );

    if (!res.ok) return FALLBACK_RELEASE;

    const releases = (await res.json()) as Array<{
      tag_name?: string;
      prerelease?: boolean;
      html_url?: string;
    }>;

    const newest = releases[0];
    if (!newest?.tag_name) return FALLBACK_RELEASE;

    return {
      tagName: newest.tag_name,
      isPrerelease: Boolean(newest.prerelease),
      htmlUrl: newest.html_url || FALLBACK_RELEASE.htmlUrl,
    };
  } catch {
    return FALLBACK_RELEASE;
  }
}
