import { describe, expect, it } from 'vitest';
import { channels, pillars, processSteps } from '../src/data/services';
import { caseRoute, indexableRoutes, mainNav, routes } from '../src/config/routes';
import { cases, findCase, nextCase, type CaseStudy } from '../src/data/cases';

describe('diensten', () => {
  it('zijn de drie pijlers strategy, campaigns en data (geen talentmanagement)', () => {
    expect(pillars.map((pillar) => pillar.title)).toEqual(['strategy', 'campaigns', 'data']);
    const allText = JSON.stringify(pillars).toLowerCase();
    expect(allText).not.toContain('talent');
    expect(allText).not.toContain('media division');
  });

  it('heeft de juiste ondertitels bij de pijlers', () => {
    expect(pillars.map((pillar) => pillar.aside)).toEqual([
      'consumer & platform insights',
      'people can’t scroll past',
      'measure to learn',
    ]);
  });

  it('heeft earned, owned en paid en vier stappen werkwijze', () => {
    expect(channels.map((channel) => channel.title)).toEqual(['earned', 'owned', 'paid']);
    expect(processSteps).toHaveLength(4);
  });
});

describe('routes', () => {
  it('het menu begint met home en heeft our work', () => {
    expect(mainNav.map((item) => item.label)).toEqual(['home', 'what we do', 'our work', 'who we are', 'contact']);
    expect(mainNav[0].href).toBe('/');
  });

  it('alle menu-items verwijzen naar bestaande pagina’s', () => {
    const known = Object.values(routes);
    for (const item of mainNav) expect(known).toContain(item.href);
  });

  it('de bedankpagina hoort niet in zoekmachines', () => {
    expect(indexableRoutes).not.toContain(routes.contactThanks);
  });
});

describe('cases', () => {
  it('hebben elk een uniek, webveilig adres onder /our-work/', () => {
    const slugs = cases.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(caseRoute('mosj-atelier')).toBe('/our-work/mosj-atelier/');
  });

  it('hebben het volledige verhaal en foto’s met omschrijving', () => {
    for (const item of cases) {
      for (const part of [item.about, item.challenge, item.beyond]) expect(part.length).toBeGreaterThan(0);
      expect(item.content.length).toBeGreaterThan(0);
      expect(item.results).toHaveLength(4);
      const photos = [item.cover, item.challengePhoto, ...item.streetPhotos];
      for (const photo of photos) expect(photo.alt.length).toBeGreaterThan(10);
    }
  });

  it('MOSJ Atelier: USP-zin met komma’s in plaats van gedachtestreepjes', () => {
    const challenge = findCase('mosj-atelier')!.challenge.join(' ');
    expect(challenge).toContain('think super-soft, non-itchy scarves that keep you warm');
    expect(challenge).not.toContain('–');
  });

  it('foto’s met een focuspunt gebruiken alleen bekende waarden (top, upper, middle, low)', () => {
    for (const item of cases) {
      for (const photo of [item.cover, item.challengePhoto, ...item.streetPhotos]) {
        if (photo.focus) expect(['top', 'upper', 'middle', 'low']).toContain(photo.focus);
      }
    }
  });

  it('bevatten geen Lorem ipsum-opvultekst', () => {
    expect(JSON.stringify(cases).toLowerCase()).not.toMatch(/lorem|ipsum|dolor sit/);
  });

  it('MOSJ Atelier: bij the content de teksten van community, boosting en learning (zonder kopjes)', () => {
    const content = findCase('mosj-atelier')!.content;
    expect(content).toHaveLength(3);
    expect(content[0]).toContain('true fans of the brand');
    expect(content[1]).toContain('small budget');
    expect(content[2]).toContain('first creator campaign');
  });

  it('MOSJ Atelier heeft de juiste resultaten', () => {
    expect(findCase('mosj-atelier')?.results).toEqual([
      { value: 10, label: 'creators' },
      { value: 10, label: 'videos' },
      { value: 3.4, decimals: 1, suffix: 'M', label: 'views' },
      { value: 8000, suffix: '+', label: 'engagement' },
    ]);
  });

  it('vindt de volgende case (en geen volgende als er maar één is)', () => {
    const a = { slug: 'a' } as CaseStudy;
    const b = { slug: 'b' } as CaseStudy;
    expect(nextCase('a', [a, b])).toBe(b);
    expect(nextCase('b', [a, b])).toBe(a);
    expect(nextCase('a', [a])).toBeUndefined();
    expect(nextCase('x', [a, b])).toBeUndefined();
    expect(findCase('x')).toBeUndefined();
  });
});
