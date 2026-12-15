import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import './styles/index.css';
import App from './App';
import { loadCachedVideoBlobUrl } from './utils/videoPreloadCache';
import { HERO_MEDIA } from './data/collections';

// Iniciar la descarga en RAM del video del Hero inmediatamente al abrir la página de inicio
if (typeof window !== 'undefined' && window.location.pathname === '/') {
  const preferredHeroVideo =
    window.innerWidth < 768
      ? HERO_MEDIA.heroMobileVideoUrl
      : HERO_MEDIA.heroVideoUrl;
  loadCachedVideoBlobUrl(preferredHeroVideo);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);
