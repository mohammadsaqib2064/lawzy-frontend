import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import CanonicalURL from './CanonicalURL';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <CanonicalURL />;
}
