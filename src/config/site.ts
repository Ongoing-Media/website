export const site = {
  name: 'Ongoing Media',
  language: 'en',
  locale: 'en_US',
  url: 'https://ongoingmedia.nl',
  tagline: 'social media & creator marketing agency',
  /** Korte tekst onder het logo in de footer. */
  footerText:
    'We connect brands, influencers and social content through strategy and culture. Going beyond one-off campaigns, to create cohesive brand stories.',
  description:
    'Ongoing Media is an Amsterdam-based social media & creator marketing agency. We connect brands, influencers and social content through strategy and culture.',
  email: 'info@ongoingmedia.nl',
  /** Waar we goed in zijn (voor Google: "knowsAbout"). */
  expertise: [
    'Influencer marketing',
    'Creator marketing',
    'Social media strategy',
    'Social media campaigns',
    'Content creation',
    'PR',
    'Events',
    'Data & reporting',
  ],
  address: {
    street: 'Herengracht 501',
    postalCode: '1017 BV',
    city: 'Amsterdam',
    country: 'The Netherlands',
    countryCode: 'NL',
    /** Routebeschrijving (Google Maps). */
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Herengracht+501+Amsterdam',
  },
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@ongoing.nl', url: 'https://www.instagram.com/ongoing.nl/' },
    { id: 'tiktok', label: 'TikTok', handle: '@ongoingmedia.nl', url: 'https://www.tiktok.com/@ongoingmedia.nl' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Ongoing Media', url: 'https://www.linkedin.com/company/ongoing-media/' },
  ],
  // Nieuwe bestandsnaam bij een nieuw plaatje, zodat LinkedIn/WhatsApp niet de oude versie uit hun cache tonen.
  shareImage: { path: '/share-image-2.jpg', width: 1200, height: 630 },
  themeColor: '#41192a',
  // Adobe Fonts-kit met Helvetica LT Pro (de licentie loopt via Adobe; de link mag publiek zijn).
  fontStylesheet: 'https://use.typekit.net/rxa1hlv.css',
} as const;
