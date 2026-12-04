import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Controleert de echte gebouwde site. De build draait vooraf via tests/globalSetup.ts.
const dist = new URL('../dist/', import.meta.url).pathname;
const page = (path: string) => readFileSync(join(dist, path), 'utf8');

const pages = {
  home: 'index.html',
  whatWeDo: 'what-we-do/index.html',
  ourWork: 'our-work/index.html',
  mosjCase: 'our-work/mosj-atelier/index.html',
  whoWeAre: 'who-we-are/index.html',
  contact: 'contact/index.html',
  thanks: 'contact/thanks/index.html',
  privacy: 'privacy/index.html',
  terms: 'terms/index.html',
  notFound: '404.html',
};

function allFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? allFiles(full) : [full];
  });
}

describe('alle pagina’s', () => {
  it.each(Object.entries(pages))('%s bestaat en heeft titel, omschrijving en Engelse taal', (_, path) => {
    const html = page(path);
    expect(html).toMatch(/<html lang="en"[\s>]/);
    expect(html).toMatch(/<title>[^<]*Ongoing Media[^<]*<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]{20,}">/);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });

  it.each(Object.entries(pages))('%s heeft social share-gegevens en favicons', (_, path) => {
    const html = page(path);
    expect(html).toContain('<meta property="og:image" content="https://ongoingmedia.nl/share-image-2.jpg">');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">');
    expect(html).toContain('href="/favicon.svg"');
    expect(html).toContain('href="/apple-touch-icon.png"');
    expect(html).toContain('href="/site.webmanifest"');
  });

  it.each(Object.entries(pages))('%s laadt één gedeeld stylesheet', (_, path) => {
    expect(page(path).match(/<link rel="stylesheet" href="\/_astro\//g)).toHaveLength(1);
  });

  it.each(Object.entries(pages))('%s laadt Helvetica via Adobe Fonts', (_, path) => {
    expect(page(path)).toContain('<link rel="stylesheet" href="https://use.typekit.net/rxa1hlv.css">');
  });

  it('heeft geen inline scripts of stijlen (nodig voor de beveiligingsregels)', () => {
    for (const path of Object.values(pages)) {
      const html = page(path);
      expect(html, path).not.toMatch(/<script(?![^>]*\b(?:src=|type="application\/ld\+json"))[^>]*>/);
      expect(html, path).not.toMatch(/<style[\s>]/);
      expect(html, path).not.toMatch(/\sstyle="/);
    }
  });
});

describe('homepage', () => {
  const html = page(pages.home);

  it('heeft als titel "Ongoing Media | social media & creator marketing agency in Amsterdam" (sitenaam naast het icoontje blijft "Ongoing Media")', () => {
    expect(html).toContain('<title>Ongoing Media | social media &amp; creator marketing agency in Amsterdam</title>');
    expect(html).toContain('<meta property="og:title" content="Ongoing Media | social media &amp; creator marketing agency in Amsterdam">');
  });

  it('vertelt Google de sitenaam "Ongoing Media"', () => {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
    expect(data['@graph']).toContainEqual({ '@type': 'WebSite', name: 'Ongoing Media', url: 'https://ongoingmedia.nl/' });
    // Zelfde adres als de canonical van de homepage.
    expect(html).toContain('<link rel="canonical" href="https://ongoingmedia.nl/">');
  });

  it('vertelt Google dat Ongoing Media een marketingbureau in Amsterdam is, met expertise', () => {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
    const org = data['@graph'].find((item: { '@id'?: string }) => item['@id'] === 'https://ongoingmedia.nl/#organization');
    expect(org['@type']).toEqual(['Organization', 'ProfessionalService']);
    expect(org.address.addressLocality).toBe('Amsterdam');
    expect(org.knowsAbout).toContain('Influencer marketing');
  });

  it('noemt ongoingmedia.nl als officieel adres', () => {
    expect(html).toContain('<link rel="canonical" href="https://ongoingmedia.nl/">');
  });

  it('footer: groen logo en de tekst over merken, influencers en content', () => {
    const footer = html.slice(html.indexOf('<footer'), html.indexOf('</footer>'));
    expect(footer).toContain('src="/brand/logo-green.svg"');
    expect(footer).toContain('We connect brands, influencers and social content through strategy and culture.');
    expect(footer).not.toContain('we turn behavior into strategy');
  });

  it('beschrijft Ongoing Media als social media & creator marketing agency (zoekmachines en deelplaatje)', () => {
    expect(html).toContain('content="Ongoing Media is an Amsterdam-based social media &amp; creator marketing agency.');
    expect(html).toContain('<meta property="og:image:alt" content="Ongoing Media: social media &amp; creator marketing agency">');
    expect(html).not.toContain('We turn behavior into strategy');
  });

  it('toont "social & creator agency" en de drie pijlers', () => {
    // Twee regels: "social &" en daaronder "creator agency".
    expect(html).toMatch(/<h1[^>]*>\s*<span[^>]*>social &amp;<\/span>\s*<span[^>]*>creator agency<\/span>\s*<\/h1>/);
    for (const word of ['strategy', 'campaigns', 'data']) expect(html).toContain(`>${word}`);
  });

  it('gebruikt de officiële logo’s met webveilige namen', () => {
    expect(html).toContain('src="/brand/logo-green.svg"');
    expect(html).not.toContain('src="/brand/logo-white.svg"');
    // De menubalk is op elke pagina plum met het groene logo.
    for (const path of Object.values(pages)) expect(page(path), path).toMatch(/<header class="site-header element" data-tone="plum"/);
    expect(page(pages.whatWeDo)).not.toContain('src="/brand/logo-black.svg"');
  });

  it('toont foto’s als responsive WebP', () => {
    expect(html).toMatch(/<source[^>]+type="image\/webp"/);
    expect(html).toMatch(/srcset="[^"]+ 640w/);
    expect(html).toContain('loading="lazy"');
  });

  it('heeft onder de kop de tekst over content in de feed', () => {
    const top = html.slice(html.indexOf('<h1'), html.indexOf('id="intro-heading"'));
    // Twee regels: afbreken na de komma.
    expect(top).toMatch(/We deliver content that earns its place in the feed,<br[^>]*>and its way into the conversation offline\./);
  });

  it('toont "hi, we are" + logo met knipperend streepje in een beige blok, zonder foto’s', () => {
    const start = html.indexOf('id="intro-heading"');
    const intro = html.slice(html.lastIndexOf('<section', start), html.indexOf('</section>', start));
    expect(intro).toContain('data-tone="cream"');
    expect(intro).toContain('hi, we are');
    expect(intro).toMatch(/<svg[^>]+aria-label="Ongoing Media"/);
    expect(intro).toContain('<rect class="cursor cursor-blink"');
    expect(intro).toContain('We connect brands, influencers and social content through strategy and culture.');
    expect(intro).not.toContain('<picture');
  });

  it('band "partner in" met kleine woorden (PR als uitzondering) en een "read more"-knop', () => {
    for (const word of ['strategy', 'creators', 'PR', 'events', 'social content', 'data']) {
      expect(html).toMatch(new RegExp(`class="word"[^>]*>${word}<`));
    }
    expect(html).toMatch(/>read more</);
  });

  it('heeft geen "influencer marketing agency · amsterdam" boven de kop', () => {
    expect(html).not.toContain('influencer marketing agency · amsterdam');
  });

  it('noemt geen creators of talentmanagement', () => {
    expect(html.toLowerCase()).not.toContain('talent');
    expect(html).not.toContain('[og_]');
  });
});

describe('contactformulier', () => {
  const html = page(pages.contact);

  it('is ingesteld voor Netlify Forms', () => {
    expect(html).toMatch(/<form[^>]+name="contact"[^>]+method="POST"[^>]+action="\/contact\/thanks\/"[^>]+data-netlify="true"/);
    expect(html).toMatch(/<input type="hidden" name="form-name" value="contact"[\s>]/);
  });

  it('heeft spam-bescherming met een verborgen honeypot-veld', () => {
    expect(html).toContain('netlify-honeypot="company-website"');
    expect(html).toMatch(/<input name="company-website" tabindex="-1"/);
  });

  it('vraagt naam, e-mail en bericht verplicht', () => {
    expect(html).toMatch(/name="name"[^>]+required/);
    expect(html).toMatch(/name="email" type="email"[^>]+required/);
    expect(html).toMatch(/name="message"[^>]+required/);
  });

  it('toont info@ongoingmedia.nl', () => {
    expect(html).toContain('href="mailto:info@ongoingmedia.nl"');
  });
});

describe('zoekmachines', () => {
  it('bedankpagina en 404 staan op noindex, zonder (niet-bestaand) officieel adres', () => {
    for (const path of [pages.thanks, pages.notFound]) {
      expect(page(path)).toContain('<meta name="robots" content="noindex">');
      expect(page(path)).not.toContain('rel="canonical"');
      expect(page(path)).not.toContain('property="og:url"');
    }
  });

  it.each(Object.entries(pages).filter(([name]) => !['thanks', 'notFound'].includes(name)))(
    '%s heeft een officieel adres op ongoingmedia.nl',
    (_, path) => {
      expect(page(path)).toMatch(/<link rel="canonical" href="https:\/\/ongoingmedia\.nl\/[^"]*">/);
    },
  );

  it('gewone pagina’s staan niet op noindex', () => {
    expect(page(pages.home)).not.toContain('noindex');
  });

  it('heeft een robots.txt met sitemap', () => {
    expect(page('robots.txt')).toContain('Sitemap: https://ongoingmedia.nl/sitemap.xml');
    expect(page('sitemap.xml')).toContain('<loc>https://ongoingmedia.nl/</loc>');
  });
});

describe('menu en footer', () => {
  it.each(Object.entries(pages))('%s: menu met home, footer met socials en het juiste adres', (_, path) => {
    const html = page(path);
    expect(html).toMatch(/<a href="\/"[^>]*>home<\/a>/);
    expect(html).toContain('href="https://www.instagram.com/ongoing.nl/"');
    expect(html).toContain('href="https://www.tiktok.com/@ongoingmedia.nl"');
    expect(html).toContain('href="https://www.linkedin.com/company/ongoing-media/"');
    expect(html).toMatch(/class="label"[^>]*>socials</);
    expect(html).toContain('Herengracht 501');
    expect(html).toContain('1017 BV Amsterdam');
    expect(html).not.toContain('Keizersgracht');
  });

  it('linkt in het menu naar our work', () => {
    for (const path of Object.values(pages)) expect(page(path), path).toContain('href="/our-work/"');
  });
});

describe('our work', () => {
  it('toont de cases als kaarten die naar de eigen case-pagina linken (zoomen in bij aanwijzen)', () => {
    const html = page(pages.ourWork);
    expect(html).toMatch(/<a href="\/our-work\/mosj-atelier\/" class="element case-card[^"]*hover-zoom/);
    expect(html).toContain('MOSJ Atelier');
  });

  it('overzicht: "our work" in één regel bold, met de introductie "Don’t just take our word for it"', () => {
    const html = page(pages.ourWork);
    const h1 = html.match(/<h1[\s\S]*?<\/h1>/)![0];
    expect(h1).toContain('our work');
    expect(h1).not.toContain('class="italic');
    expect(html).toContain('Don’t just take our word for it.');
  });

  it('overzicht: bovenaan naast de tekst de creator-video (16:9) van Vimeo, niet uit de eigen site', () => {
    const hero = page(pages.ourWork).match(/<section[\s\S]*?<\/section>/)![0];
    expect(hero).toMatch(/class="vimeo-loop ratio-wide/);
    expect(hero).toContain('https://player.vimeo.com/video/1252729509?');
  });

  it('case-pagina vertelt het hele verhaal met resultaten', () => {
    const html = page(pages.mosjCase);
    for (const heading of ['about-heading', 'challenge-heading', 'results-heading', 'content-heading', 'beyond-heading']) {
      expect(html).toContain(`id="${heading}"`);
    }
    expect(html).toMatch(/data-to="3.4"[^>]*>\s*3.4\s*<\/span>M/);
    expect(html).toMatch(/data-to="8000"[^>]*>\s*8000\s*<\/span>\+/);
    expect(html).toContain('engagement');
    expect(html).not.toContain('CPM');
    expect(html).toContain('href="/our-work/"');
  });

  it('case-pagina speelt de casevideo in het videoblok vanzelf, stil en zonder bezoekers te volgen', () => {
    const html = page(pages.mosjCase);
    const approach = html.slice(html.indexOf('id="content-heading"'), html.indexOf('id="beyond-heading"'));
    const src = approach.match(/<iframe[^>]+src="([^"]+)"/)?.[1].replaceAll('&amp;', '&');
    expect(src).toBeDefined();
    const url = new URL(src!);
    expect(url.hostname).toBe('player.vimeo.com');
    for (const key of ['autoplay', 'muted', 'loop', 'dnt']) expect(url.searchParams.get(key), key).toBe('1');
    expect(approach).toMatch(/<iframe[^>]+loading="lazy"/);
  });

  it('case-pagina is rustig: alleen beige en plum, en plum-blokken (behalve de kop) zonder groen accent', () => {
    const html = page(pages.mosjCase);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const tones = [...main.matchAll(/data-tone="([\w-]+)"/g)].map((match) => match[1]);
    expect(tones.every((tone) => tone === 'plum' || tone === 'cream')).toBe(true);
    const plum = main.match(/<[^>]+data-tone="plum"[^>]*>/g)!.filter((tag) => !tag.includes('case-hero'));
    expect(plum.length).toBeGreaterThan(0);
    for (const tag of plum) expect(tag).toContain('quiet-accent');
  });

  it('case-pagina: alle koppen helemaal in Helvetica bold (geen schuin tweede deel), "our work" rechtsboven in de kop', () => {
    const html = page(pages.mosjCase);
    for (const heading of ['about-heading', 'challenge-heading', 'results-heading', 'content-heading', 'beyond-heading']) {
      const h2 = html.match(new RegExp(`<h2 id="${heading}"[\\s\\S]*?</h2>`))![0];
      expect(h2, heading).not.toContain('class="italic');
    }
    expect(html).toContain('class="eyebrow corner"');
  });

  it('case-pagina: "about the brand" is één uitgevulde alinea (kleine lettertjes), de video een eigen blok naast de tekst', () => {
    const html = page(pages.mosjCase);
    const about = html.slice(html.indexOf('id="about-heading"'), html.indexOf('id="challenge-heading"'));
    expect(about).toContain('fine-print');
    expect(about.match(/<p[\s>]/g)).toHaveLength(1);
    const content = html.slice(html.indexOf('id="content-heading"') - 400, html.indexOf('id="beyond-heading"'));
    expect(content).toContain('class="element-row content-row');
    expect(content).toMatch(/class="vimeo-loop ratio-story element main-video/);
  });

  it('case-pagina: volgorde kop, about, challenge, results, content (met de aanpak), beyond; geen our approach meer', () => {
    const html = page(pages.mosjCase);
    const order = ['about-heading', 'challenge-heading', 'results-heading', 'content-heading', 'beyond-heading'].map((id) => html.indexOf(`id="${id}"`));
    expect(order).toEqual([...order].sort((x, y) => x - y));
    expect(html).not.toContain('approach-heading');
    const content = html.slice(html.indexOf('id="content-heading"'), html.indexOf('id="beyond-heading"'));
    expect(content).toContain('true fans of the brand');
    expect(content).not.toMatch(/>\s*community\s*</);
  });

  it('case-pagina: groene koppen in de plum blokken, beeldmerk bij the content', () => {
    const html = page(pages.mosjCase);
    for (const heading of ['challenge-heading', 'content-heading']) {
      expect(html).toMatch(new RegExp(`<h2 id="${heading}"[^>]*class="[^"]*green-heading`));
    }
    const content = html.slice(html.indexOf('id="content-heading"'), html.indexOf('id="beyond-heading"'));
    expect(content).toMatch(/<svg class="brandmark content-mark/);
  });

  it('case-pagina eindigt met beyond in beige en de groene balk naar alle cases of contact (geen let’s talk)', () => {
    const html = page(pages.mosjCase);
    const beyond = html.slice(html.lastIndexOf('<section', html.indexOf('id="beyond-heading"')), html.indexOf('id="beyond-heading"'));
    expect(beyond).toContain('data-tone="cream"');
    expect(html).not.toContain('id="cta-heading"');
    const bar = html.slice(html.indexOf('class="element link-bar"'), html.indexOf('</main>'));
    expect(bar).toMatch(/<a class="text"[^>]*href="\/our-work\/"[^>]*>\s*watch all of our other cases/);
    expect(bar).toMatch(/<a class="link-label"[^>]*href="\/contact\/"[^>]*>\s*or get in touch/);
  });

  it('case-pagina: de resultaten staan als eindgetal in de tekst voor schermlezers (het optellen is alleen beeld)', () => {
    const html = page(pages.mosjCase);
    for (const text of ['10', '3.4M', '8000+']) expect(html).toMatch(new RegExp(`<span class="visually-hidden"[^>]*>${text.replace('+', '\\+')}</span>`));
  });

  it('privacyverklaring noemt Vimeo (video’s op de case-pagina’s)', () => {
    expect(page('privacy/index.html')).toContain('Vimeo');
  });

  it('case-pagina: hoofden nooit afgesneden (challenge-foto van boven; streetstyle-foto’s met eigen focuspunt)', () => {
    const html = page(pages.mosjCase);
    const challenge = html.slice(html.indexOf('class="element photo-card'), html.indexOf('id="challenge-heading"'));
    expect(challenge).toMatch(/<picture[^>]*class="photo-frame fit-cover focus-upper/);
    const street = html.slice(html.indexOf('class="street"'), html.indexOf('class="element link-bar"'));
    expect(street.match(/focus-low/g)).toHaveLength(4);
    expect(street.match(/focus-top/g)).toHaveLength(1);
  });

  it('case-pagina vertelt Google dat de case werk van Ongoing Media is (CreativeWork)', () => {
    const html = page(pages.mosjCase);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
    const work = data['@graph'].find((item: { '@type': unknown }) => item['@type'] === 'CreativeWork');
    expect(work.name).toBe('MOSJ Atelier: scarves & mittens');
    expect(work.url).toBe('https://ongoingmedia.nl/our-work/mosj-atelier/');
    expect(work.image).toMatch(/^https:\/\/ongoingmedia\.nl\/_astro\/.+\.jpg$/);
  });

  it('case-pagina heeft bovenaan een los blok met achtergrondfoto en geen video', () => {
    const html = page(pages.mosjCase);
    const hero = html.slice(html.indexOf('<main'), html.indexOf('id="about-heading"'));
    expect(hero).toMatch(/class="element case-hero plum-haze[^"]*" data-tone="plum"/);
    expect(hero).toContain('class="photo-backdrop"');
    expect(hero).not.toContain('<iframe');
  });

  it('staat met cases in de sitemap', () => {
    const xml = page('sitemap.xml');
    expect(xml).toContain('<loc>https://ongoingmedia.nl/our-work/</loc>');
    expect(xml).toContain('<loc>https://ongoingmedia.nl/our-work/mosj-atelier/</loc>');
  });
});

describe('what we do', () => {
  const html = page(pages.whatWeDo);

  it('our way of working: de vier blokjes vullen samen het hele beige vlak (even hoge rijen, geen lege ruimte)', () => {
    const css = allFiles(join(dist, '_astro'))
      .filter((file) => file.endsWith('.css'))
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    expect(css).toMatch(/\.steps\[[^\]]+\]\{[^}]*grid-auto-rows:1fr/);
    expect(css).not.toMatch(/\.way-steps\[[^\]]+\]\{[^}]*align-content:center/);
  });

  it('toont strategy, campaigns en data als draaiende cirkel, met alle teksten en diensten', () => {
    const circle = html.slice(html.indexOf('data-pillar-circle'), html.indexOf('id="channels-heading"'));
    for (const title of ['strategy', 'campaigns', 'data']) expect(circle).toMatch(new RegExp(`<button[^>]+class="label[^"]*"[^>]*>\\s*${title}\\s*<`));
    for (const text of ['consumer &amp; platform insights', 'people can’t scroll past', 'measure to learn', 'Live dashboards']) {
      expect(circle).toContain(text);
    }
    // Alleen het eerste punt staat vooraan; de woorden op de cirkel zijn knoppen om te wisselen.
    expect(circle.match(/class="text is-active"/g)).toHaveLength(1);
    expect(circle.match(/aria-pressed="true"/g)).toHaveLength(1);
  });

  it('begint met "we are your partner in" en de cirkel in één blok, zonder foto of band', () => {
    const first = html.slice(html.indexOf('<main'), html.indexOf('id="channels-heading"'));
    expect(first).not.toContain('class="eyebrow"');
    expect(first).toMatch(/<h1[^>]*>[\s\S]*we are your[\s\S]*partner in/);
    expect(first).toContain('A seamless collaboration under one roof');
    expect(first).toContain('data-pillar-circle');
    expect(first).not.toContain('<picture');
    expect(first).not.toContain('class="on-repeat"');
  });

  it('heeft geen witte achtergrond maar crème', () => {
    expect(html).not.toContain('data-tone="white"');
    expect(html).toContain('data-tone="cream"');
  });

  it('heeft niet meer de dashboard-zin en de sectie "unfortunately"', () => {
    expect(html).not.toContain('we build live dashboards');
    expect(html).not.toContain('unfortunately');
  });
});

describe('who we are-pagina', () => {
  const html = page(pages.whoWeAre);

  it('begint met hetzelfde "hi, we are ongoing"-blok als home (beige, logo met knipperend streepje)', () => {
    const h1 = html.match(/<h1[\s\S]*?<\/h1>/)![0];
    expect(h1).toContain('hi, we are');
    expect(h1).toMatch(/<svg[^>]+role="img"[^>]+aria-label="Ongoing Media"/);
    expect(h1).toContain('<rect class="cursor cursor-blink"');
    const first = html.slice(html.lastIndexOf('<section', html.indexOf('<h1')), html.indexOf('</section>', html.indexOf('<h1')));
    expect(first).toContain('data-tone="cream"');
    expect(first).toContain('We connect brands, influencers and social content through strategy and culture.');
  });

  it('toont links de TikTok-teller (23-35M+) op de kopfoto en rechts in plum de vraag met het verhaal', () => {
    const row = html.slice(html.indexOf('class="element-row"'), html.indexOf('id="story-heading"'));
    expect(row).toMatch(/data-to="23"[^>]*>\s*23\s*<[\s\S]*class="range-dash"[^>]*>-<[\s\S]*data-to="35"[^>]*>\s*35\s*<\/span>\s*M\+/);
    expect(row).toContain('videos are posted on TikTok, every single day.');
    expect(row).toContain('data-tone="plum"');
    expect(row).toContain('how do you make your content the one that stands out?');
    expect(row).toContain('photo-backdrop');
    expect(row).toContain('strategies that drive results.');
    expect(row).not.toContain('Our name reflects');
  });

  it('heeft als titel "Who we are"', () => {
    expect(html).toContain('<title>Who we are — Ongoing Media</title>');
  });

  it('het oprichtersverhaal is plum met de groene kop "we bridge the media…", zonder "two worlds" of de slotalinea', () => {
    const story = html.slice(html.lastIndexOf('<section', html.indexOf('id="story-heading"')), html.indexOf('</main>'));
    expect(html).not.toContain('id="cta-heading"');
    expect(story).toContain('data-tone="plum"');
    expect(story).toMatch(/<h2[^>]*id="story-heading"[^>]*>\s*<span[^>]*>“we bridge the media of today<\/span> <span[^>]*>with the media of tomorrow”<\/span>\s*<\/h2>/);
    expect(story).toMatch(/fluent in what moves\s+people even before it becomes a trend report\./);
    expect(html).not.toContain('two worlds');
    expect(html).not.toContain('That combination is what');
  });

  it('vertelt het verhaal van de oprichters', () => {
    for (const name of ['Chantal Janzen', 'Marco Geeratz', 'Michelle de Vroed', '&amp;C']) expect(html).toContain(name);
    expect(html).not.toContain('Geerats');
  });

  it('nodigt uit om langs te komen op Herengracht 501, vóór "built out of two worlds"', () => {
    const visit = html.slice(html.indexOf('id="visit-heading"'), html.indexOf('id="story-heading"'));
    expect(html.indexOf('id="visit-heading"')).toBeLessThan(html.indexOf('id="story-heading"'));
    expect(visit).toMatch(/herengracht(&nbsp;|\u00a0)501, amsterdam/);
    expect(visit).toContain('Feel free to drop by for a');
    expect(visit).toMatch(/<img[^>]+alt="Canal houses on the Herengracht/);
    expect(visit).toContain('href="https://www.google.com/maps/search/?api=1&amp;query=Herengracht+501+Amsterdam"');
  });

  it('heeft (voorlopig) geen blok "we move beyond the feed"', () => {
    expect(html).not.toContain('beyond the feed');
  });
});

describe("let's talk", () => {
  it.each(Object.entries(pages).filter(([name]) => ['home'].includes(name)))(
    '%s: "We’d love to hear about it." begint op een nieuwe regel',
    (_, path) => {
      expect(page(path)).toMatch(/just an idea\?<br[^>]*>We’d love to hear about it\./);
    },
  );

  it('what we do: in plaats van let’s talk een smalle groene balk naar our work', () => {
    const html = page(pages.whatWeDo);
    expect(html).not.toContain('id="cta-heading"');
    expect(html).toMatch(/<a class="element link-bar"[^>]*href="\/our-work\/"|<a href="\/our-work\/" class="element link-bar"/);
    expect(html).toContain('see our work');
  });

  it('contact: "Send us a message" begint op een nieuwe regel', () => {
    expect(page(pages.contact)).toMatch(/just an idea\?<br[^>]*>Send us a message/);
  });
});

describe('who we are', () => {
  it.each(Object.entries(pages))('%s: menu en footer zeggen "who we are" in plaats van "about"', (_, path) => {
    const html = page(path);
    expect(html.match(/<a href="\/who-we-are\/"[^>]*>who we are<\/a>/g)).toHaveLength(2);
    expect(html).not.toMatch(/>\s*(?:more )?about(?: us)?\s*</i);
  });
});

describe('footer', () => {
  const html = page(pages.home);

  it('toont de kopjes in kleine letters (geen hoofdletters via de opmaak)', () => {
    const css = allFiles(join(dist, '_astro'))
      .filter((file) => file.endsWith('.css'))
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    const labelRule = css.match(/\.label\[data-astro-cid-[^\]]+\]\{[^}]*\}/)![0];
    expect(labelRule).not.toContain('uppercase');
  });

  it('heeft kopjes say hi, address en socials (en geen "visit")', () => {
    for (const label of ['say hi', 'address', 'socials']) expect(html).toMatch(new RegExp(`class="label"[^>]*>${label}<`));
    expect(html).not.toMatch(/class="label"[^>]*>visit</);
  });

  it('linkt naar privacy en terms & conditions', () => {
    expect(html).toMatch(/<a href="\/privacy\/"[^>]*>privacy<\/a>/);
    expect(html).toMatch(/<a href="\/terms\/"[^>]*>terms &amp; conditions<\/a>/);
  });
});

describe('terms & conditions', () => {
  const html = page(pages.terms);

  it('bevat alle hoofdstukken van de algemene voorwaarden', () => {
    for (const chapter of ['A. General Provisions', 'B. Chapter Talent', 'C. Chapter Media', 'D. Chapter Hosting', 'E. Chapter Software Development'])
      expect(html).toContain(chapter);
    expect(html).toContain('Article 15. Applicable law and competent court');
    expect(html).toContain('non-sublicensable right to use the Software.');
  });
});

describe('privacy', () => {
  it('noemt Adobe Fonts en de social-media-alinea niet meer', () => {
    const html = page(pages.privacy);
    expect(html).not.toContain('Adobe Fonts');
    expect(html).not.toContain('Social media</h2>');
  });
});

describe('contact', () => {
  it('heeft geen foto en toont de socials met hun logo', () => {
    const html = page(pages.contact);
    const details = html.slice(html.indexOf('aria-label="Contact details"'), html.indexOf('</aside>'));
    expect(details).not.toContain('<picture');
    expect(details).toMatch(/class="label"[^>]*>socials</);
    // Alleen iconen (geen gebruikersnamen); de link zelf heeft een naam voor schermlezers.
    for (const network of ['Instagram', 'TikTok', 'LinkedIn']) expect(details).toContain(`aria-label="Ongoing Media on ${network}"`);
    expect(details.match(/<svg/g)).toHaveLength(3);
    expect(details).not.toContain('@ongoing.nl');
  });

  it('toont het formulier bovenaan, vóór de contactgegevens', () => {
    const html = page(pages.contact);
    expect(html.indexOf('<form')).toBeGreaterThan(0);
    expect(html.indexOf('<form')).toBeLessThan(html.indexOf('aria-label="Contact details"'));
  });
});

describe('bestanden', () => {
  const files = allFiles(dist);

  it('bevat geen videobestanden of het deck', () => {
    expect(files.filter((file) => /\.(mp4|mov|webm|m4v|avi|mkv|pdf)$/i.test(file))).toEqual([]);
  });

  it('heeft een manifest met naam en huisstijlkleur', () => {
    const manifest = JSON.parse(page('site.webmanifest'));
    expect(manifest.name).toBe('Ongoing Media');
    expect(manifest.theme_color).toBe('#41192a');
  });

  it('heeft alle favicon-formaten', () => {
    for (const file of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'share-image-2.jpg']) {
      expect(existsSync(join(dist, file)), file).toBe(true);
    }
  });

  it('houdt de gebruikte foto’s klein (max 200 kB per bestand)', () => {
    const html = files.filter((file) => file.endsWith('.html')).map((file) => readFileSync(file, 'utf8')).join('\n');
    const used = [...new Set(html.match(/\/_astro\/[^\s"',]+\.(?:webp|jpg)/g))];
    expect(used.length).toBeGreaterThan(0);
    for (const src of used) expect(statSync(join(dist, src)).size, src).toBeLessThan(200 * 1024);
  });
});

describe('animaties', () => {
  const css = allFiles(join(dist, '_astro'))
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');

  it('gebruikt animaties op de pagina’s', () => {
    const home = page(pages.home);
    for (const motion of ['intro', 'reveal', 'sequence', 'zoom']) expect(home).toContain(`data-motion="${motion}"`);
    expect(page(pages.whatWeDo)).toContain('data-motion="stagger"');
    expect(page(pages.whoWeAre)).toContain('data-motion="reveal"');
  });

  it('respecteert "minder beweging" en browsers zonder scroll-animaties', () => {
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*no-preference\)/);
    expect(css).toMatch(/@supports\s*\(animation-timeline:\s*view\(\)\)/);
  });

  it('zet de scroll-tijdlijn nooit in de "animation"-verkorting (die browsers niet begrijpen)', () => {
    expect(css).toMatch(/animation-timeline:\s*view\(\)\s*[;}]/);
    // De pijlers swipen op een breed scherm na elkaar omhoog, gekoppeld aan de hele rij.
    expect(css).toMatch(/view-timeline-name:\s*--sequence/);
    expect(css).toMatch(/animation-timeline:\s*--sequence\s*[;}]/);
    expect(css).not.toMatch(/animation:[^;}]*(?:view|scroll)\(/);
  });
});
