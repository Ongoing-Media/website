import { describe, expect, it } from 'vitest';
import { buildVimeoLoopUrl, parseVimeo } from '../src/lib/vimeo';

describe('parseVimeo', () => {
  it.each([
    ['76979871', { id: '76979871' }],
    ['https://vimeo.com/76979871', { id: '76979871' }],
    ['https://www.vimeo.com/76979871/', { id: '76979871' }],
    ['https://vimeo.com/76979871?share=copy', { id: '76979871' }],
    ['https://vimeo.com/76979871/abc123def', { id: '76979871', hash: 'abc123def' }],
    ['https://player.vimeo.com/video/76979871', { id: '76979871' }],
    ['https://player.vimeo.com/video/76979871?h=abc123&badge=0', { id: '76979871', hash: 'abc123' }],
    ['https://player.vimeo.com/video/76979871?badge=0', { id: '76979871' }],
    ['  76979871  ', { id: '76979871' }],
  ])('herkent %s', (input, expected) => {
    expect(parseVimeo(input)).toEqual(expected);
  });

  it.each(['', 'https://youtube.com/watch?v=abc', 'https://vimeo.com/channels/staffpicks', 'video.mp4'])(
    'weigert %s',
    (input) => {
      expect(parseVimeo(input)).toBeNull();
    },
  );
});

describe('buildVimeoLoopUrl', () => {
  it('speelt vanzelf, stil en steeds opnieuw, zonder knoppen, en volgt bezoekers niet', () => {
    const url = new URL(buildVimeoLoopUrl({ id: '1' }));
    expect(url.origin + url.pathname).toBe('https://player.vimeo.com/video/1');
    for (const key of ['background', 'autoplay', 'muted', 'loop', 'dnt']) expect(url.searchParams.get(key), key).toBe('1');
    expect(url.searchParams.get('autopause')).toBe('0');
    expect(url.searchParams.has('h')).toBe(false);
  });

  it('neemt de privé-sleutel van een unlisted video mee', () => {
    expect(new URL(buildVimeoLoopUrl({ id: '1', hash: 'abc' })).searchParams.get('h')).toBe('abc');
  });
});
