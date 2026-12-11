import { flushSync } from 'react-dom';

/**
 * Navigates to a watch product page using the native View Transitions API
 * when supported, morphing the clicked watch image seamlessly into the
 * product purchase stage via shared `view-transition-name: watch-hero`.
 */
export function navigateWithWatchTransition({ navigate, to, sourceEl }) {
  if (typeof document === 'undefined' || !document.startViewTransition) {
    navigate(to);
    return;
  }

  // Clear any stale view-transition-name on other elements
  document.querySelectorAll('[data-vt-watch-source]').forEach((el) => {
    el.style.viewTransitionName = '';
  });

  if (sourceEl) {
    sourceEl.style.viewTransitionName = 'watch-hero';
  }

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      navigate(to);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  transition.finished
    .catch(() => {})
    .finally(() => {
      if (sourceEl) {
        sourceEl.style.viewTransitionName = '';
      }
    });
}
