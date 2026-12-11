import studioServices from '../studio-data.json';
import aug19Meta from '../aug19-meta.json';import aug20ResearchMeta from '../aug20-research-meta.json';import { site, services, allBlogPosts, allResearchPosts } from '../data';

const aug19Paths=Object.entries(aug19Meta).map(([slug,value])=>`/${(value as {family:string}).family}/${slug}`);

export function GET() {
  const base = `https://${String(site.domain).toLowerCase()}`;
  const pages = Math.max(1, Math.ceil(allBlogPosts.length / 20));
  const aug20ResearchPaths=Object.keys(aug20ResearchMeta).map((slug)=>`/research/${slug}`);
  const paths = [...aug19Paths, ...aug20ResearchPaths,'', '/services', '/blog', '/blog/how-to-compare-outsourcing-companies', '/research', '/contact-us', '/privacy', '/terms', '/cancellation-policy', ...services.map((service) => `/services/${service.slug}`), ...studioServices.services.map((service) => `/services/${service.slug}`), ...allBlogPosts.map((post) => `/blog/${post.slug}`), ...allResearchPosts.map((post) => `/research/${post.slug}`), ...Array.from({ length: Math.max(0, pages - 1) }, (_, i) => `/blog/page/${i + 2}`)];
  const body = Array.from(new Set(paths)).map((path) => `<url><loc>${base}${path}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, { headers: { 'content-type': 'application/xml' } });
}
