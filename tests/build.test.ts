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
    expect(html).toMatch(/<title>[^<]*Ongoing Media<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]{20,}">/);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });

  it.each(Object.entries(pages))('%s heeft social share-gegevens en favicons', (_, path) => {
    const html = page(path);
    expect(html).toContain('<meta property="og:image" content="https://ongoingmedia.nl/share-image.jpg">');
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

  it('heeft als titel alleen "Ongoing Media"', () => {
    expect(html).toContain('<title>Ongoing Media</title>');
    expect(html).toContain('<meta property="og:title" content="Ongoing Media">');
  });

  it('vertelt Google de sitenaam "Ongoing Media"', () => {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
    expect(data['@graph']).toContainEqual({ '@type': 'WebSite', name: 'Ongoing Media', url: 'https://ongoingmedia.nl/' });
    // Zelfde adres als de canonical van de homepage.
    expect(html).toContain('<link rel="canonical" href="https://ongoingmedia.nl/">');
  });

  it('noemt ongoingmedia.nl als officieel adres', () => {
    expect(html).toContain('<link rel="canonical" href="https://ongoingmedia.nl/">');
  });

  it('toont de slogan en de drie pijlers', () => {
    expect(html).toContain('we turn behavior into strategy,');
    for (const word of ['strategy', 'campaigns', 'data']) expect(html).toContain(`>${word}`);
  });

  it('gebruikt de officiële logo’s met webveilige namen', () => {
    expect(html).toContain('src="/brand/logo-green.svg"');
    expect(html).toContain('src="/brand/logo-white.svg"');
    expect(page(pages.whatWeDo)).toContain('src="/brand/logo-black.svg"');
  });

  it('toont foto’s als responsive WebP', () => {
    expect(html).toMatch(/<source[^>]+type="image\/webp"/);
    expect(html).toMatch(/srcset="[^"]+ 360w/);
    expect(html).toContain('loading="lazy"');
  });

  it('toont bij "hi! we are" het logo met knipperend streepje', () => {
    const h2 = html.match(/<h2 id="about-heading"[\s\S]*?<\/h2>/)![0];
    expect(h2).toContain('hi! we are');
    expect(h2).toMatch(/<svg[^>]+aria-label="Ongoing Media"/);
    expect(h2).toContain('<rect class="cursor"');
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
  it('toont de cases als kaarten die naar de eigen case-pagina linken', () => {
    const html = page(pages.ourWork);
    expect(html).toContain('href="/our-work/mosj-atelier/"');
    expect(html).toContain('MOSJ Atelier');
  });

  it('case-pagina vertelt het hele verhaal met resultaten', () => {
    const html = page(pages.mosjCase);
    for (const heading of ['about-heading', 'challenge-heading', 'approach-heading', 'content-heading', 'results-heading', 'beyond-heading']) {
      expect(html).toContain(`id="${heading}"`);
    }
    expect(html).toContain('3.4M');
    expect(html).toContain('€0.58');
    expect(html).toContain('href="/our-work/"');
  });

  it('case-pagina speelt de casevideo in het videoblok vanzelf, stil en zonder bezoekers te volgen', () => {
    const html = page(pages.mosjCase);
    const approach = html.slice(html.indexOf('id="content-heading"'), html.indexOf('id="results-heading"'));
    const src = approach.match(/<iframe[^>]+src="([^"]+)"/)?.[1].replaceAll('&amp;', '&');
    expect(src).toBeDefined();
    const url = new URL(src!);
    expect(url.hostname).toBe('player.vimeo.com');
    for (const key of ['autoplay', 'muted', 'loop', 'dnt']) expect(url.searchParams.get(key), key).toBe('1');
    expect(approach).toMatch(/<iframe[^>]+loading="lazy"/);
  });

  it('case-pagina gebruikt buiten het kopblok alleen beige en bruin', () => {
    const html = page(pages.mosjCase);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const tones = [...main.matchAll(/data-tone="([\w-]+)"/g)].map((match) => match[1]);
    // Het kopblok mag de groene accenten van plum houden; de rest is beige of bruin.
    expect(tones.filter((tone) => tone === 'plum')).toHaveLength(1);
    expect(tones.filter((tone) => tone !== 'plum').every((tone) => tone === 'brown-plain' || tone === 'cream-plain')).toBe(true);
    expect(html).toMatch(/<header class="site-header" data-tone="brown-plain"/);
  });

  it('case-pagina heeft bovenaan een los blok met achtergrondfoto en geen video', () => {
    const html = page(pages.mosjCase);
    const hero = html.slice(html.indexOf('<main'), html.indexOf('id="about-heading"'));
    expect(hero).toMatch(/class="hero card tall[^"]*" data-tone="plum"/);
    expect(hero).toContain('class="background"');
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

  it('heeft geen "what we do" boven de kop, wel een foto ernaast', () => {
    const top = html.slice(html.indexOf('<main'), html.indexOf('</h1>'));
    expect(top).not.toContain('class="eyebrow"');
    expect(html.slice(html.indexOf('</h1>'), html.indexOf('class="on-repeat"'))).toContain('<picture');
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

  it('toont "hi! we are" met het logo, waarvan het streepje knippert', () => {
    const h1 = html.match(/<h1[\s\S]*?<\/h1>/)![0];
    expect(h1).toMatch(/hi! we<\/span> <span[^>]*>are<\/span>/);
    expect(h1).toMatch(/<svg[^>]+role="img"[^>]+aria-label="Ongoing Media"/);
    expect(h1).toContain('<rect class="cursor"');
  });

  it('heeft als titel "Who we are"', () => {
    expect(html).toContain('<title>Who we are — Ongoing Media</title>');
  });

  it('noemt "Ongoing Media" (in groen, vet) in het oprichtersverhaal', () => {
    expect(html).toMatch(/what <strong[^>]*>Ongoing Media<\/strong> is built on/);
  });

  it('vertelt het verhaal van de oprichters', () => {
    for (const name of ['Chantal Janzen', 'Marco Geeratz', 'Michelle de Vroed', '&amp;C']) expect(html).toContain(name);
    expect(html).not.toContain('Geerats');
  });
});

describe("let's talk", () => {
  it.each(Object.entries(pages).filter(([name]) => ['home', 'whatWeDo', 'whoWeAre'].includes(name)))(
    '%s: "We’d love to hear about it." begint op een nieuwe regel',
    (_, path) => {
      expect(page(path)).toMatch(/just an idea\?<br[^>]*>We’d love to hear about it\./);
    },
  );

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
    for (const file of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'share-image.jpg']) {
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
    for (const motion of ['intro', 'reveal', 'sequence', 'drift', 'zoom']) expect(home).toContain(`data-motion="${motion}"`);
    expect(page(pages.whatWeDo)).toContain('data-motion="stagger"');
    expect(page(pages.whoWeAre)).toMatch(/<picture[^>]*data-motion="image"/);
  });

  it('respecteert "minder beweging" en browsers zonder scroll-animaties', () => {
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*no-preference\)/);
    expect(css).toMatch(/@supports\s*\(animation-timeline:\s*view\(\)\)/);
  });

  it('zet de scroll-tijdlijn nooit in de "animation"-verkorting (die browsers niet begrijpen)', () => {
    expect(css).toMatch(/animation-timeline:\s*view\(\)\s*[;}]/);
    expect(css).toMatch(/animation-timeline:\s*scroll\(root\)\s*[;}]/);
    // De pijlers swipen op een breed scherm na elkaar omhoog, gekoppeld aan de hele rij.
    expect(css).toMatch(/view-timeline-name:\s*--sequence/);
    expect(css).toMatch(/animation-timeline:\s*--sequence\s*[;}]/);
    expect(css).not.toMatch(/animation:[^;}]*(?:view|scroll)\(/);
  });
});
