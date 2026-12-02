const SEPARATOR = ' — ';
const HOME_SEPARATOR = ' | ';

// Paginanaam eerst: zo zien bezoekers in zoekresultaten en tabbladen meteen waar ze zijn.
// Zonder paginanaam (de homepage): de sitenaam, eventueel gevolgd door wat we doen (de zoekwoorden).
// De naam naast het icoontje in Google blijft altijd de sitenaam (die komt uit de "WebSite"-gegevens).
export function buildPageTitle(siteName: string, pageTitle?: string, homeSubtitle?: string): string {
  const trimmed = pageTitle?.trim();
  if (trimmed) return `${trimmed}${SEPARATOR}${siteName}`;
  const subtitle = homeSubtitle?.trim();
  return subtitle ? `${siteName}${HOME_SEPARATOR}${subtitle}` : siteName;
}
