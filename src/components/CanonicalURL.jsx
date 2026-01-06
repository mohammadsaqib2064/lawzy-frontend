import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://lawzy.online';

export default function CanonicalURL() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Remove trailing slash for consistency (except root)
    const cleanPath = pathname === '/' ? '' : pathname.replace(/\/$/, '');
    const canonicalUrl = `${BASE_URL}${cleanPath}`;

    // Remove existing canonical link if any
    let existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }

    // Create and add new canonical link
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', canonicalUrl);
    document.head.appendChild(link);

    // Cleanup function
    return () => {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical && canonical.getAttribute('href') === canonicalUrl) {
        canonical.remove();
      }
    };
  }, [pathname]);

  return null;
}

