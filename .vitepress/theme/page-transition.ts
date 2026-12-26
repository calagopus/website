import type { Router } from 'vitepress';
import { nextTick } from 'vue';

const clean = (path: string) => path.replace(/(\/index)?\.html$/, '').replace(/\/$/, '');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Opacity only, a transform on something this tall stutters.
const fadeIn = () =>
  document.querySelector('.VPContent')?.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease' });

// The hook also fires for same-page #links.
export function setupPageTransition(router: Router): void {
  let current = clean(location.pathname);

  router.onAfterRouteChange = async (to) => {
    const path = clean(new URL(to, location.origin).pathname);
    if (path === current) return;
    current = path;
    if (reduced()) return;

    await nextTick();
    fadeIn();
  };
}
