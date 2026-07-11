import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

/**
 * Custom hook to dynamically inject and update SEO metadata in the document head.
 * Extremely helpful for climbing search engine ranking structures.
 */
export default function useSEO({ title, description, keywords, canonicalUrl }: SEOProps) {
  useEffect(() => {
    // 1. Update Title
    if (title) {
      document.title = title;
    }

    // Helper to select or create meta elements
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const selectorAttr = isProperty ? 'property' : 'name';
      let metaElement = document.querySelector(`meta[${selectorAttr}="${name}"]`);
      
      if (!metaElement) {
        metaElement = document.createElement('meta');
        metaElement.setAttribute(selectorAttr, name);
        document.head.appendChild(metaElement);
      }
      
      metaElement.setAttribute('content', content);
    };

    // 2. Update Description
    if (description) {
      updateMetaTag('description', description);
      updateMetaTag('og:description', description, true);
      updateMetaTag('twitter:description', description);
    }

    // 3. Update Keywords
    if (keywords) {
      updateMetaTag('keywords', keywords);
    }

    // 4. Update Social Sharing Titles
    if (title) {
      updateMetaTag('og:title', title, true);
      updateMetaTag('twitter:title', title);
    }

    // 5. Update Canonical Tag
    if (canonicalUrl) {
      let linkElement = document.querySelector('link[rel="canonical"]');
      if (!linkElement) {
        linkElement = document.createElement('link');
        linkElement.setAttribute('rel', 'canonical');
        document.head.appendChild(linkElement);
      }
      linkElement.setAttribute('href', canonicalUrl);
    }
  }, [title, description, keywords, canonicalUrl]);
}
