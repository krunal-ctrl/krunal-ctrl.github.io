import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { EXPERIENCE } from '../../data/experience.data';
import { SITE_LINKS } from '../../data/links.data';

/** Public origin of the site (GitHub Pages root domain). */
export const SITE_ORIGIN = 'https://krunal-ctrl.github.io';
export const SITE_NAME = 'Krunal Jethva';
const DEFAULT_IMAGE = '/img/og.png';
const TWITTER_HANDLE = '@' + SITE_LINKS.twitter.split('/').pop();

export interface SeoConfig {
  /** Full <title>; also used for og:title / twitter:title. */
  title: string;
  description: string;
  /** Route path, e.g. '/about' or '/blog/dsa/two-sum'. Canonical URLs always end in '/'. */
  path: string;
  /** Root-relative image path or absolute URL. Defaults to the site preview card. */
  image?: string;
  type?: 'website' | 'article' | 'profile';
  /** ISO date (YYYY-MM-DD) for articles. */
  publishedTime?: string;
  /** Keep the page out of search results (e.g. the 404 page). */
  noindex?: boolean;
  /** Extra schema.org objects for this page (added next to the site-wide WebSite + Person entries). */
  jsonLd?: object[];
}

/**
 * One place that writes every SEO tag for a page: title, description, canonical, robots,
 * Open Graph, Twitter card and JSON-LD. Pure DOM work through Angular's DOCUMENT, so it runs
 * during prerendering and the tags land in the static HTML that search engines read.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  set(config: SeoConfig): void {
    const url = canonicalUrl(config.path);
    const image = absoluteUrl(config.image ?? DEFAULT_IMAGE);
    const type = config.type ?? 'website';

    this.title.setTitle(config.title);
    this.tag('name', 'description', config.description);
    this.tag('name', 'robots', config.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    this.canonical(url);

    this.tag('property', 'og:site_name', SITE_NAME);
    this.tag('property', 'og:title', config.title);
    this.tag('property', 'og:description', config.description);
    this.tag('property', 'og:url', url);
    this.tag('property', 'og:type', type);
    this.tag('property', 'og:image', image);
    this.tag('property', 'og:image:width', '1200');
    this.tag('property', 'og:image:height', '630');
    this.tag('property', 'og:image:alt', `${SITE_NAME} - .NET & Angular software engineer`);
    this.tag('property', 'og:locale', 'en_US');
    if (config.publishedTime) this.tag('property', 'article:published_time', config.publishedTime);
    else this.meta.removeTag("property='article:published_time'");

    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'twitter:site', TWITTER_HANDLE);
    this.tag('name', 'twitter:creator', TWITTER_HANDLE);
    this.tag('name', 'twitter:title', config.title);
    this.tag('name', 'twitter:description', config.description);
    this.tag('name', 'twitter:image', image);

    this.jsonLd([websiteSchema(), personSchema(), ...(config.jsonLd ?? [])]);
  }

  private tag(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content });
  }

  private canonical(href: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private jsonLd(entries: object[]): void {
    let script = this.doc.head.querySelector<HTMLScriptElement>('script#seo-jsonld');
    if (!script) {
      script = this.doc.createElement('script');
      script.id = 'seo-jsonld';
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }
    // "<" escaped so content can never close the script tag early.
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': entries }).replace(/</g, '\\u003c');
  }
}

/** https://krunal-ctrl.github.io/about/ - always with a trailing slash, matching what GitHub Pages serves (no-slash URLs 301 here). */
export function canonicalUrl(path: string): string {
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  return SITE_ORIGIN + (clean === '/' ? '/' : clean + '/');
}

function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : SITE_ORIGIN + '/' + pathOrUrl.replace(/^\/+/, '');
}

function websiteSchema(): object {
  return { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, name: SITE_NAME, url: `${SITE_ORIGIN}/`, inLanguage: 'en', publisher: { '@id': `${SITE_ORIGIN}/#person` } };
}

/** schema.org Person for Krunal - the entity Google uses for name searches and knowledge panels. */
export function personSchema(): object {
  const current = EXPERIENCE[0];
  return {
    '@type': 'Person',
    '@id': `${SITE_ORIGIN}/#person`,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    jobTitle: current.role,
    worksFor: { '@type': 'Organization', name: current.company, url: current.companyUrl },
    address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'V.V.P. Engineering College' },
    knowsAbout: ['.NET', 'C#', 'Angular', 'TypeScript', 'Blazor', 'Microservices', 'CQRS', 'AWS', 'Azure', 'SQL Server'],
    sameAs: [SITE_LINKS.github, SITE_LINKS.linkedin, SITE_LINKS.twitter],
  };
}

/** schema.org BlogPosting for a blog post / note. */
export function articleSchema(a: { title: string; description: string; path: string; date?: string; keywords?: string[] }): object {
  const url = canonicalUrl(a.path);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    ...(a.date ? { datePublished: a.date, dateModified: a.date } : {}),
    ...(a.keywords?.length ? { keywords: a.keywords.join(', ') } : {}),
    author: { '@id': `${SITE_ORIGIN}/#person` },
    publisher: { '@id': `${SITE_ORIGIN}/#person` },
    image: `${SITE_ORIGIN}${DEFAULT_IMAGE}`,
    inLanguage: 'en',
  };
}
