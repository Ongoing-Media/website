import { describe, expect, it } from 'vitest';
import { caseStructuredData, organizationId } from '../src/lib/structuredData';

const site = new URL('https://ongoingmedia.nl');

describe('structuredData', () => {
  it('geeft Ongoing Media een vaste naam (@id) op de homepage', () => {
    expect(organizationId(site)).toBe('https://ongoingmedia.nl/#organization');
  });

  it('beschrijft een case als werk van Ongoing Media voor het merk', () => {
    const data = caseStructuredData(
      { client: 'MOSJ Atelier', title: 'scarves & mittens', summary: 'Een case.', url: 'https://ongoingmedia.nl/our-work/mosj-atelier/', image: 'https://ongoingmedia.nl/a.jpg' },
      site,
    );
    expect(data).toMatchObject({
      '@type': 'CreativeWork',
      name: 'MOSJ Atelier: scarves & mittens',
      creator: { '@id': 'https://ongoingmedia.nl/#organization' },
      about: { '@type': 'Brand', name: 'MOSJ Atelier' },
    });
  });
});
