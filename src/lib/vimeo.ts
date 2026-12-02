// Video's staan op Vimeo en worden alleen ingesloten, nooit in de repo of op Netlify gezet.
export interface VimeoVideo {
  id: string;
  /** Privé-sleutel van een "unlisted" video (het stukje na het ID in de deel-link). */
  hash?: string;
}

const PATTERNS = [
  /^(\d+)$/,
  /^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)(?:\/([a-z0-9]+))?\/?(?:[?#].*)?$/i,
  /^https?:\/\/player\.vimeo\.com\/video\/(\d+)\/?(?:\?(?:.*&)?h=([a-z0-9]+).*)?(?:[?#].*)?$/i,
];

/** Accepteert een Vimeo-ID of een gewone Vimeo-link (ook "unlisted" links met privé-sleutel). */
export function parseVimeo(input: string): VimeoVideo | null {
  const value = input.trim();
  for (const pattern of PATTERNS) {
    const match = value.match(pattern);
    if (match) {
      const [, id, hash] = match;
      return hash ? { id, hash } : { id };
    }
  }
  return null;
}

/**
 * Speler-link voor een video die vanzelf, zonder geluid en zonder knoppen steeds opnieuw speelt
 * (Vimeo "background"-modus). `dnt=1` zorgt dat Vimeo bezoekers niet volgt.
 */
export function buildVimeoLoopUrl(video: VimeoVideo): string {
  const url = new URL(`https://player.vimeo.com/video/${video.id}`);
  if (video.hash) url.searchParams.set('h', video.hash);
  url.searchParams.set('dnt', '1');
  url.searchParams.set('background', '1');
  // Ook zonder "background" (dat vraagt een betaald Vimeo-account) speelt de video dan vanzelf en stil.
  for (const key of ['autoplay', 'muted', 'loop']) url.searchParams.set(key, '1');
  url.searchParams.set('autopause', '0');
  return url.href;
}
