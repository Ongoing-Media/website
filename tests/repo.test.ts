import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Bewaakt de projectafspraken: geen video's, geen deck en geen geheimen in de (publieke) repo.
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

describe('repo', () => {
  it('bevat geen videobestanden', () => {
    expect(files.filter((file) => /\.(mp4|mov|webm|m4v|avi|mkv)$/i.test(file))).toEqual([]);
  });

  it('bevat geen PDF’s (zoals het introductiedeck)', () => {
    expect(files.filter((file) => /\.pdf$/i.test(file))).toEqual([]);
  });

  it('heeft alleen webveilige bestandsnamen in public/', () => {
    for (const file of files.filter((f) => f.startsWith('public/'))) {
      expect(file).toMatch(/^public\/[a-z0-9/._-]+$/);
    }
  });

  it('stuurt het oude adres /about naar /who-we-are/ door', () => {
    const toml = readFileSync('netlify.toml', 'utf8');
    expect(toml).toMatch(/from = "\/about"\s+to = "\/who-we-are\/"\s+status = 301/);
  });

  it('gebruikt nooit wit of lime als achtergrond (lime alleen als accent)', () => {
    const css = readFileSync('src/styles/global.css', 'utf8');
    expect(css).not.toMatch(/\[data-tone='(white|lime)'\]/);
    expect(css).not.toMatch(/background:\s*var\(--color-(white|lime)\)/);
    const pages = files.filter((file) => /^src\/.*\.astro$/.test(file)).map((file) => readFileSync(file, 'utf8')).join('\n');
    expect(pages).not.toMatch(/(tone|headerTone)="(white|lime)"/);
  });

  // Alleen foto's waar we de rechten van hebben: wat niet meer op de site staat, hoort ook niet in de repo.
  it('bevat alleen foto’s die op een pagina gebruikt worden', () => {
    const photos = files.filter((file) => file.startsWith('src/assets/images/'));
    const code = files
      .filter((file) => /^src\/.*\.(astro|ts)$/.test(file))
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    expect(photos.length).toBeGreaterThan(0);
    for (const photo of photos) expect(code, photo).toContain(`assets/images/${photo.split('/').pop()}`);
  });

  it('bevat geen sleutels of wachtwoorden', () => {
    const text = files
      .filter((file) => /\.(ts|astro|mjs|js|json|toml|md|css)$/.test(file) && !file.endsWith('package-lock.json'))
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    expect(text).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    expect(text).not.toMatch(/\b(?:api[_-]?key|secret|password|token)\s*[:=]\s*['"][^'"]{8,}/i);
  });
});
