import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from '@/app/App';
import { contact } from '@/data/contact';
import { seo } from '@/data/seo';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { buildSeoHead } from '@/lib/seoHead';
import { buildLocalBusinessSchema } from '@/lib/structuredData';

/** Usado só no build (scripts/prerender.mjs): gera o HTML da home e as tags de SEO. */
export function render() {
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  const jsonLd = buildLocalBusinessSchema({ siteName: site.fullName, contact, services, seo });
  const head = buildSeoHead({ seo, siteName: site.fullName, jsonLd });

  return { html, head };
}
