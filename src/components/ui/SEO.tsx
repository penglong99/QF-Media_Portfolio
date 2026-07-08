import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
}

/**
 * Lightweight SEO helper — updates the document title and meta description
 * per page without pulling in an extra dependency like react-helmet.
 */
export default function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} — QF-Media`;
    document.title = fullTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);

  return null;
}
