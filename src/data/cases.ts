import type { ImageMetadata } from 'astro';

import blueScarfBag from '../assets/images/cases/mosj-atelier/blue-scarf-bag.jpg';
import blueMittensCloseup from '../assets/images/cases/mosj-atelier/blue-mittens-closeup.jpg';
import blueScarfStanding from '../assets/images/cases/mosj-atelier/blue-scarf-standing.jpg';
import faceGreenSunglasses from '../assets/images/cases/mosj-atelier/face-green-sunglasses.jpg';
import faceRedScarf from '../assets/images/cases/mosj-atelier/face-red-scarf.jpg';
import facePinkScarf from '../assets/images/cases/mosj-atelier/face-pink-scarf.jpg';
import pinkScarfLamppost from '../assets/images/cases/mosj-atelier/pink-scarf-lamppost.jpg';
import redScarfDoorway from '../assets/images/cases/mosj-atelier/red-scarf-doorway.jpg';
import pinkScarfSoho from '../assets/images/cases/mosj-atelier/pink-scarf-soho.jpg';
import blueScarfCrossing from '../assets/images/cases/mosj-atelier/blue-scarf-crossing.jpg';
import brownMittensStreet from '../assets/images/cases/mosj-atelier/brown-mittens-street.jpg';
import pinkScarfSuedeJacket from '../assets/images/cases/mosj-atelier/pink-scarf-suede-jacket.jpg';

export interface CasePhoto {
  src: ImageMetadata;
  alt: string;
}

/** Eén blok uit "our approach": korte titel, tekst en een foto. */
export interface CaseStep {
  title: string;
  text: string;
  photo: CasePhoto;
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

// Elke case volgt hetzelfde verhaal: het merk, de uitdaging, onze aanpak, de resultaten en wat daarna komt.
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
  /** Drie blokken naast elkaar. */
  approach: readonly CaseStep[];
  /** Korte inleiding boven het grote blok met video's. */
  contentIntro: string;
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
    approach: [
      {
        title: 'community',
        text: 'We chose true fans of the brand: creators who had already posted about MOSJ Atelier organically, without a fee.',
        photo: { src: faceRedScarf, alt: 'Portrait of a model wearing a red and mint striped scarf' },
      },
      {
        title: 'boosting',
        text: 'We amplified the creator content with a small budget. Never overkill, but just enough to make sure every content piece got the attention it deserved.',
        photo: { src: faceGreenSunglasses, alt: 'Close-up of a model in orange sunglasses holding green striped mittens to her face' },
      },
      {
        title: 'learning',
        text: 'This was the first creator campaign MOSJ Atelier ever did. The results were not the only objective: it was also about creating a foundation to build on.',
        photo: { src: facePinkScarf, alt: 'Portrait of a model in a shaggy coat with a pink and navy striped scarf' },
      },
    ],
    contentIntro: 'After the campaign, we held a recap session to look at the results, KPIs and learnings. Each campaign sets the ground rules for the next one.',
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
    challengePhoto: { src: blueScarfStanding, alt: 'A model in an oversized pinstripe shirt with a blue and brown striped scarf and mittens' },
    streetPhotos: [
      { src: pinkScarfLamppost, alt: 'A creator in a pink coat and pink striped scarf leaning against an Amsterdam lamppost' },
      { src: redScarfDoorway, alt: 'A creator in a brown jacket with a red striped scarf in front of an Amsterdam canal house' },
      { src: blueScarfCrossing, alt: 'A creator in New York with a blue scarf and MOSJ bag on a crosswalk' },
      { src: pinkScarfSoho, alt: 'A creator in New York with a pink scarf and a striped MOSJ bag' },
      { src: brownMittensStreet, alt: 'A creator in a leather jacket pulling on brown and blue striped mittens in New York' },
      { src: pinkScarfSuedeJacket, alt: 'A creator in a suede jacket with a pink and navy striped scarf and mittens' },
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
