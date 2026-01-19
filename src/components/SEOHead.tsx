import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
  type?: string;
}

export default function SEOHead({
  title = 'Sahni & Co. - Professional Chartered Accountancy Services',
  description = 'Professional CA services including taxation, audit, assurance, GST compliance, financial advisory, and AI-powered digital solutions. Expert financial guidance with cutting-edge technology.',
  keywords = 'chartered accountant, CA services, tax filing, GST compliance, audit services, financial advisory, income tax, TDS, ROC compliance, statutory audit, tax planning, India CA',
  ogImage = 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=630&fit=crop',
  canonical,
  type = 'website'
}: SEOHeadProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Helper function to set or update meta tags
    const setMetaTag = (attr: string, value: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, value);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    // Set basic meta tags
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);
    setMetaTag('name', 'author', 'Sahni & Co.');
    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('name', 'viewport', 'width=device-width, initial-scale=1.0');
    
    // Open Graph tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', 'Sahni & Co.');
    
    // Twitter Card tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);
    
    // Additional SEO tags
    setMetaTag('name', 'theme-color', '#628ca2');
    setMetaTag('name', 'apple-mobile-web-app-capable', 'yes');
    setMetaTag('name', 'apple-mobile-web-app-status-bar-style', 'black-translucent');
    setMetaTag('name', 'format-detection', 'telephone=no');

    // Canonical URL
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    // Structured Data - Organization
    const structuredDataOrg = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Sahni & Co.",
      "description": description,
      "url": "https://sahniandco.com",
      "logo": "https://sahniandco.com/logo.png",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "dinkarsahni@gmail.com",
        "contactType": "Customer Service"
      },
      "founder": {
        "@type": "Person",
        "name": "CA Dinkar Sahni",
        "jobTitle": "Chartered Accountant"
      },
      "areaServed": "IN",
      "knowsAbout": [
        "Taxation",
        "Audit",
        "Financial Advisory",
        "GST Compliance",
        "Corporate Law"
      ]
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredDataOrg);

  }, [title, description, keywords, ogImage, canonical, type]);

  return null;
}
