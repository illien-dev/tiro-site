/**
 * The latest Tiro release, read once per build from the GitHub API.
 * When the request fails (rate limit, no network), the pinned release below is used and the
 * build goes on with a warning. Bump FALLBACK when a release ships, so a failed lookup is not stale.
 */
const API = 'https://api.github.com/repos/illien-dev/tiro/releases/latest';
const RELEASES = 'https://github.com/illien-dev/tiro/releases';

export interface Release {
  /** Without the leading v, e.g. 0.6.2. */
  version: string;
  win: string;
  mac: string;
  /** The neutral link every download button shows before the OS is known. */
  latest: string;
}

function pinned(version: string): Release {
  return {
    version,
    win: `${RELEASES}/download/v${version}/Tiro-${version}-setup.exe`,
    mac: `${RELEASES}/download/v${version}/Tiro-${version}-macos.zip`,
    latest: `${RELEASES}/latest`,
  };
}

const FALLBACK = pinned('0.6.2');

interface ApiRelease {
  tag_name?: string;
  assets?: { name?: string; browser_download_url?: string }[];
}

async function fetchRelease(): Promise<Release> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'tiro-site-build',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(API, { headers, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as ApiRelease;
    const tag = data.tag_name ?? '';
    const find = (suffix: string) => data.assets?.find((a) => a.name?.endsWith(suffix))?.browser_download_url;
    const win = find('-setup.exe');
    const mac = find('-macos.zip');
    if (!tag || !win || !mac) throw new Error(`release ${tag || '(no tag)'} lacks a -setup.exe or -macos.zip asset`);
    return { version: tag.replace(/^v/, ''), win, mac, latest: FALLBACK.latest };
  } catch (err) {
    console.warn(`[release] could not read the latest release (${(err as Error).message}); using pinned v${FALLBACK.version}`);
    return FALLBACK;
  }
}

let cached: Promise<Release> | undefined;

/** One request per build, shared by every page. */
export function getRelease(): Promise<Release> {
  return (cached ??= fetchRelease());
}
