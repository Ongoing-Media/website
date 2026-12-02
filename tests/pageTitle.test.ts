import { describe, expect, it } from 'vitest';
import { buildPageTitle } from '../src/lib/pageTitle';

describe('buildPageTitle', () => {
  it('zet de paginanaam vóór de sitenaam', () => {
    expect(buildPageTitle('Ongoing Media', 'Work')).toBe('Work — Ongoing Media');
  });

  it('geeft alleen de sitenaam zonder paginatitel', () => {
    expect(buildPageTitle('Ongoing Media')).toBe('Ongoing Media');
  });

  it('negeert een lege paginatitel', () => {
    expect(buildPageTitle('Ongoing Media', '   ')).toBe('Ongoing Media');
  });

  it('homepage: sitenaam eerst, daarna wat we doen', () => {
    expect(buildPageTitle('Ongoing Media', undefined, 'social media & creator marketing agency in Amsterdam')).toBe(
      'Ongoing Media | social media & creator marketing agency in Amsterdam',
    );
  });

  it('een paginatitel gaat altijd voor de homepage-ondertitel', () => {
    expect(buildPageTitle('Ongoing Media', 'Contact', 'iets')).toBe('Contact — Ongoing Media');
  });
});
