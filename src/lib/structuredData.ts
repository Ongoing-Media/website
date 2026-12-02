import { absoluteUrl } from './url';

// Gegevens voor Google (schema.org), zodat zoekmachines begrijpen wie we zijn en wat we gemaakt hebben.

/** Vaste naam (@id) van Ongoing Media in de gegevens, zodat andere onderdelen ernaar kunnen verwijzen. */
export function organizationId(site: URL): string {
  return `${absoluteUrl('/', site)}#organization`;
}

export interface CaseForSearch {
  client: string;
  title: string;
  summary: string;
  url: string;
  image: string;
}

/** Een case als "CreativeWork": werk van Ongoing Media voor een merk. */
export function caseStructuredData(item: CaseForSearch, site: URL): Record<string, unknown> {
  return {
    '@type': 'CreativeWork',
    name: `${item.client}: ${item.title}`,
    description: item.summary,
    url: item.url,
    image: item.image,
    creator: { '@id': organizationId(site) },
    about: { '@type': 'Brand', name: item.client },
  };
}
