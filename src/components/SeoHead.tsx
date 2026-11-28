import {useEffect} from 'react';
import {siteConfig} from '../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({title, description, path}: SeoHeadProps) {
  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
    const baseUrl = siteConfig.seo.productionUrl.replace(/\/$/, '');
    const canonicalUrl = `${baseUrl}${normalizedPath}`;
    const robotsValue = siteConfig.seo.allowIndexing ? 'index, follow' : 'noindex, nofollow';

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robotsValue);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);
  }, [title, description, path]);

  return null;
}
