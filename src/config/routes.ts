// Eén plek voor alle adressen binnen de site, zodat links nooit uit elkaar lopen.
export const routes = {
  home: '/',
  whatWeDo: '/what-we-do/',
  ourWork: '/our-work/',
  whoWeAre: '/who-we-are/',
  contact: '/contact/',
  contactThanks: '/contact/thanks/',
  privacy: '/privacy/',
  terms: '/terms/',
} as const;

/** Adres van één case, bijv. /our-work/mosj-atelier/. */
export function caseRoute(slug: string): string {
  return `${routes.ourWork}${slug}/`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: readonly NavItem[] = [
  { label: 'home', href: routes.home },
  { label: 'what we do', href: routes.whatWeDo },
  { label: 'our work', href: routes.ourWork },
  { label: 'who we are', href: routes.whoWeAre },
  { label: 'contact', href: routes.contact },
];

// Pagina's die in zoekmachines mogen verschijnen (de bedankpagina hoort daar niet bij).
export const indexableRoutes: readonly string[] = [
  routes.home,
  routes.whatWeDo,
  routes.ourWork,
  routes.whoWeAre,
  routes.contact,
  routes.privacy,
  routes.terms,
];
