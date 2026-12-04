import type { ImageMetadata } from 'astro';
import type { PhotoFocus } from '../lib/photoFocus';

import blueScarfBag from '../assets/images/cases/mosj-atelier/blue-scarf-bag.jpg';
import blueMittensCloseup from '../assets/images/cases/mosj-atelier/blue-mittens-closeup.jpg';
import blueScarfStanding from '../assets/images/cases/mosj-atelier/blue-scarf-standing.jpg';
import pinkScarfLamppost from '../assets/images/cases/mosj-atelier/pink-scarf-lamppost.jpg';
import redScarfDoorway from '../assets/images/cases/mosj-atelier/red-scarf-doorway.jpg';
import pinkScarfSoho from '../assets/images/cases/mosj-atelier/pink-scarf-soho.jpg';
import blueScarfCrossing from '../assets/images/cases/mosj-atelier/blue-scarf-crossing.jpg';
import brownMittensStreet from '../assets/images/cases/mosj-atelier/brown-mittens-street.jpg';
import pinkScarfSuedeJacket from '../assets/images/cases/mosj-atelier/pink-scarf-suede-jacket.jpg';

export interface CasePhoto {
  src: ImageMetadata;
  alt: string;
  /** Welk deel in beeld blijft als de foto wordt bijgesneden (standaard het midden). Nooit hoofden afsnijden. */
  focus?: PhotoFocus;
}

/** Resultaat dat optelt als je ernaartoe scrolt, bijv. 3.4 + "M" = "3.4M". */
export interface CaseStat {
  value: number;
  /** Cijfers achter de punt (bijv. 1 voor 3.4). */
  decimals?: number;
  /** Achter het getal, bijv. "M" of "+". */
  suffix?: string;
  label: string;
}

// Elke case volgt hetzelfde verhaal: het merk, de uitdaging, de resultaten, de content (aanpak + video's) en wat daarna komt.
export interface CaseStudy {
  slug: string;
  client: string;
  /** Wat er gelanceerd of gedaan is, bijv. "scarves & mittens". */
  title: string;
  /** Eén zin voor het overzicht, zoekmachines en social shares. */
  summary: string;
  /** Foto op de kaart in het overzicht. */
  cover: CasePhoto;
  /** Foto achter de kop bovenaan de case (met een donkere waas erover). */
  heroBackground: ImageMetadata;
  about: readonly string[];
  challenge: readonly string[];
  /** Tekst naast de video('s) in "the content": hoe we het hebben aangepakt. */
  content: readonly string[];
  results: readonly CaseStat[];
  beyond: readonly string[];
  /** Vimeo-link van de casevideo; speelt vanzelf als eerste in het grote videoblok. Video's nooit in de repo. */
  caseVideo?: string;
  /** Vimeo-links van losse creator-video's; spelen vanzelf in het grote videoblok. */
  creatorVideos: readonly string[];
  /** Foto links naast het tekstblok van "the challenge". */
  challengePhoto: CasePhoto;
  /** Streetstyle-foto's van creators, als raster onder "beyond the campaign". */
  streetPhotos: readonly CasePhoto[];
}

export const cases: readonly CaseStudy[] = [
  {
    slug: 'mosj-atelier',
    client: 'MOSJ Atelier',
    title: 'scarves & mittens',
    summary:
      'How we brought MOSJ Atelier’s colourful new scarves and mittens into the colder months, with 10 creators and 3.4M views.',
    heroBackground: blueMittensCloseup,
    cover: { src: blueScarfBag, alt: 'A model in a long brown coat wearing a blue and brown striped MOSJ scarf, mittens and bag' },
    about: [
      'Meet MOSJ Atelier, founded by Mayumi and Josje with a simple idea: bringing more colour, ease and joy into everyday life.',
      'What started as a bag brand has grown into a lifestyle accessories label, known for its playful stripes, colourful designs and everyday essentials that stand out. Designed to be worn, loved and noticed.',
      'With the launch of their newest collection of scarves and mittens, MOSJ Atelier was ready to bring its signature colours into the colder months. We partnered with the brand to lead its influencer and PR partnerships and maximise the impact of its campaigns.',
    ],
    challenge: [
      'MOSJ Atelier is defined by the people who wear it. Its colourful striped bags have become a recognisable sight on the streets, and on social media girls naturally share their MOSJ looks and favourite bags.',
      'But one thing was missing: control over the message. As these were organic mentions rather than paid collaborations, MOSJ Atelier had little influence over how its story was told.',
      'The launch of the scarves and mittens was the chance to change that and bring the product story to life. From the key USPs, think super-soft, non-itchy scarves that keep you warm without compromising on style, to how a pop of colour brings joy to the colder, darker days ahead.',
      'The goal? Content that not only looked good, but made people understand why these pieces deserved a place in their winter wardrobe.',
    ],
    content: [
      'We chose true fans of the brand: creators who had already posted about MOSJ Atelier organically, without a fee.',
      'We amplified the creator content with a small budget. Never overkill, but just enough to make sure every content piece got the attention it deserved.',
      'This was the first creator campaign MOSJ Atelier ever did. The results were not the only objective: it was also about creating a foundation to build on.',
    ],
    results: [
      { value: 10, label: 'creators' },
      { value: 10, label: 'videos' },
      { value: 3.4, decimals: 1, suffix: 'M', label: 'views' },
      { value: 8000, suffix: '+', label: 'engagement' },
    ],
    beyond: [
      'At Ongoing Media, we believe the best partnerships don’t end when a campaign does.',
      'That’s why we look beyond the immediate results. After wrapping up the campaign, we provided MOSJ Atelier with strategic recommendations for the next steps: which creators could be a great fit for long-term ambassadorships and how to build on the campaign’s momentum with future activations.',
    ],
    caseVideo: 'https://vimeo.com/1251379724',
    creatorVideos: [],
    challengePhoto: { src: blueScarfStanding, focus: 'upper', alt: 'A model in an oversized pinstripe shirt with a blue and brown striped scarf and mittens' },
    streetPhotos: [
      { src: pinkScarfLamppost, focus: 'low', alt: 'A creator in a pink coat and pink striped scarf leaning against an Amsterdam lamppost' },
      { src: redScarfDoorway, focus: 'low', alt: 'A creator in a brown jacket with a red striped scarf in front of an Amsterdam canal house' },
      { src: blueScarfCrossing, alt: 'A creator in New York with a blue scarf and MOSJ bag on a crosswalk' },
      { src: pinkScarfSoho, focus: 'low', alt: 'A creator in New York with a pink scarf and a striped MOSJ bag' },
      { src: brownMittensStreet, focus: 'low', alt: 'A creator in a leather jacket pulling on brown and blue striped mittens in New York' },
      { src: pinkScarfSuedeJacket, focus: 'top', alt: 'A creator in a suede jacket with a pink and navy striped scarf and mittens' },
    ],
  },
];

export function findCase(slug: string, list: readonly CaseStudy[] = cases): CaseStudy | undefined {
  return list.find((item) => item.slug === slug);
}

/** De volgende case in de lijst (na de laatste weer de eerste). Geen volgende als er maar één case is. */
export function nextCase(slug: string, list: readonly CaseStudy[] = cases): CaseStudy | undefined {
  const index = list.findIndex((item) => item.slug === slug);
  if (index === -1 || list.length < 2) return undefined;
  return list[(index + 1) % list.length];
}

/** Video bovenaan het overzicht "our work" (een muur van creator-video's, liggend 16:9). Staat op Vimeo, nooit in de repo. */
export const ourWorkVideo = 'https://vimeo.com/1252729509';
