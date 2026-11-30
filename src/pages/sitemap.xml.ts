import type { APIRoute } from 'astro';
import { caseRoute, indexableRoutes } from '../config/routes';
import { cases } from '../data/cases';
import { buildSitemap } from '../lib/sitemap';

export const GET: APIRoute = ({ site }) =>
  new Response(buildSitemap([...indexableRoutes, ...cases.map((item) => caseRoute(item.slug))], site!), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
