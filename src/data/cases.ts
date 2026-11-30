import type { ImageMetadata } from 'astro';

import blueScarfBag from '../assets/images/cases/mosj-atelier/blue-scarf-bag.jpg';
import blueScarfStanding from '../assets/images/cases/mosj-atelier/blue-scarf-standing.jpg';
import blueMittensCloseup from '../assets/images/cases/mosj-atelier/blue-mittens-closeup.jpg';
import greenSunglasses from '../assets/images/cases/mosj-atelier/green-sunglasses.jpg';
import redScarfSquat from '../assets/images/cases/mosj-atelier/red-scarf-squat.jpg';
import greenScarfDancing from '../assets/images/cases/mosj-atelier/green-scarf-dancing.jpg';
import pinkScarfFurCoat from '../assets/images/cases/mosj-atelier/pink-scarf-fur-coat.jpg';
import redScarfLongCoat from '../assets/images/cases/mosj-atelier/red-scarf-long-coat.jpg';
import pinkScarfLamppost from '../assets/images/cases/mosj-atelier/pink-scarf-lamppost.jpg';
import redScarfDoorway from '../assets/images/cases/mosj-atelier/red-scarf-doorway.jpg';
import pinkScarfSoho from '../assets/images/cases/mosj-atelier/pink-scarf-soho.jpg';
import blueScarfCrossing from '../assets/images/cases/mosj-atelier/blue-scarf-crossing.jpg';
import brownMittensStreet from '../assets/images/cases/mosj-atelier/brown-mittens-street.jpg';
import pinkScarfSuedeJacket from '../assets/images/cases/mosj-atelier/pink-scarf-suede-jacket.jpg';
import purpleShirtWide from '../assets/images/cases/mosj-atelier/purple-shirt-wide.jpg';

export interface CasePhoto {
  src: ImageMetadata;
  alt: string;
}

export interface CaseStat {
  value: string;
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
  /** Foto op de kaart in het overzicht en bovenaan de case. */
  cover: CasePhoto;
  about: readonly string[];
  challenge: readonly string[];
  approach: readonly string[];
  results: readonly CaseStat[];
  beyond: readonly string[];
  /** Vimeo-link van de casevideo. Video's komen nooit in de repo of op Netlify. */
  caseVideo?: string;
  /** Vimeo-links van losse creator-video's. */
  creatorVideos: readonly string[];
  /** Foto's van de campagneshoot. */
  campaignPhotos: readonly CasePhoto[];
  /** Foto's van creators die de producten dragen. */
  creatorPhotos: readonly CasePhoto[];
  /** Brede foto bij "beyond the campaign". */
  closingPhoto?: CasePhoto;
}

export const cases: readonly CaseStudy[] = [
  {
    slug: 'mosj-atelier',
    client: 'MOSJ Atelier',
    title: 'scarves & mittens',
    summary:
      'How we brought MOSJ Atelier’s colourful new scarves and mittens into the colder months, with 10 creators and 3.4M views.',
    cover: { src: blueScarfBag, alt: 'A model in a long brown coat wearing a blue and brown striped MOSJ scarf, mittens and bag' },
    about: [
      'Meet MOSJ Atelier, founded by Mayumi and Josje with a simple idea: bringing more colour, ease and joy into everyday life.',
      'What started as a bag brand has grown into a lifestyle accessories label, known for its playful stripes, colourful designs and everyday essentials that stand out. Designed to be worn, loved and noticed.',
      'With the launch of their newest collection of scarves and mittens, MOSJ Atelier was ready to bring its signature colours into the colder months. We partnered with the brand to lead its influencer and PR partnerships and maximise the impact of its campaigns.',
    ],
    challenge: [
      'MOSJ Atelier is defined by the people who wear it. The brand has built a close-knit community, and its colourful striped bags have become a recognisable sight on the streets. On social media, the brand naturally generates plenty of earned media, with girls sharing their MOSJ looks and styling their favourite bags.',
      'But there was one thing missing: control over the message. As these were organic mentions rather than paid collaborations, MOSJ Atelier had little influence over how its products and brand story were communicated.',
      'With the launch of its scarves and mittens, we saw an opportunity to change that. For the first time, we wanted to go beyond simply showing off beautiful accessories and really bring the product story to life.',
      'From highlighting the key USPs – think super-soft, non-itchy scarves that keep you warm without compromising on style – to showing how a pop of colour can bring joy to the colder, darker days ahead.',
      'The goal? Create content that not only looked good, but made people understand why these pieces deserved a place in their winter wardrobe.',
    ],
    approach: [
      'We took the entire campaign off MOSJ Atelier’s hands, managing every step from start to finish.',
      'From developing the campaign strategy and selecting the right creators to briefing, contracting, paid advertising and reporting. We brought together a group of creators who genuinely aligned with the brand and could translate the collection into relatable, engaging content.',
      'By combining authentic creator storytelling with a clear campaign message, we made sure the collection got the attention it deserved.',
    ],
    results: [
      { value: '10', label: 'creators' },
      { value: '10', label: 'videos' },
      { value: '3.4M', label: 'views' },
      { value: '€0.58', label: 'CPM' },
    ],
    beyond: [
      'At Ongoing Media, we believe the best partnerships don’t end when a campaign does.',
      'That’s why we look beyond the immediate results. After wrapping up the campaign, we provided MOSJ Atelier with strategic recommendations for the next steps: which creators could be a great fit for long-term ambassadorships and how to build on the campaign’s momentum with future activations.',
    ],
    caseVideo: undefined,
    creatorVideos: [],
    campaignPhotos: [
      { src: blueScarfStanding, alt: 'A model in an oversized pinstripe shirt with a blue and brown striped scarf and mittens' },
      { src: greenSunglasses, alt: 'A model in orange sunglasses holding green striped mittens to her face' },
      { src: redScarfLongCoat, alt: 'A model in a long grey coat with a red and mint striped scarf and mittens' },
      { src: greenScarfDancing, alt: 'A model dancing in a bomber jacket with a green striped scarf and mittens' },
      { src: blueMittensCloseup, alt: 'Close-up of a model resting her face on blue and brown striped mittens' },
      { src: pinkScarfFurCoat, alt: 'A model in a shaggy coat with a pink and navy striped scarf, balancing on one leg' },
      { src: redScarfSquat, alt: 'A model crouching while wrapping a red and mint striped scarf around her hands' },
    ],
    creatorPhotos: [
      { src: pinkScarfLamppost, alt: 'A creator in a pink coat and pink striped scarf leaning against an Amsterdam lamppost' },
      { src: redScarfDoorway, alt: 'A creator in a brown jacket with a red striped scarf in front of an Amsterdam canal house' },
      { src: blueScarfCrossing, alt: 'A creator in New York with a blue scarf and MOSJ bag on a crosswalk' },
      { src: pinkScarfSoho, alt: 'A creator in New York with a pink scarf and a striped MOSJ bag' },
      { src: brownMittensStreet, alt: 'A creator in a leather jacket pulling on brown and blue striped mittens in New York' },
      { src: pinkScarfSuedeJacket, alt: 'A creator in a suede jacket with a pink and navy striped scarf and mittens' },
    ],
    closingPhoto: { src: purpleShirtWide, alt: 'A creator in a purple shirt with a brown and blue striped scarf against a brick wall' },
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
