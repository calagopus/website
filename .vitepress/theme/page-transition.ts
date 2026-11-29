import type { Router } from 'vitepress';
import { nextTick, onMounted } from 'vue';

const clean = (path: string) => path.replace(/(\/index)?\.html$/, '').replace(/\/$/, '');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = () => document.documentElement.classList;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const LAYOUT = '.VPSidebar, .VPLocalNav';
const seen = new WeakSet<Element>();

let run = 0;
let running: Animation[] = [];

const stop = () => {
  for (const animation of running) animation.cancel();
  running = [];
};

const onScreen = (element: Element) => {
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight;
};

const smoothFrame = () =>
  new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      done = true;
      resolve();
    };
    let last = 0;
    const tick = (now: number) => {
      if (done) return;
      if (last && now - last < 50) return finish();
      last = now;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(finish, 300);
  });

async function settled(content: Element, maxWait: number): Promise<void> {
  const images = [...content.querySelectorAll('img')].filter(onScreen);
  await Promise.race([
    Promise.allSettled([...images.map((image) => image.decode()), document.fonts.ready]),
    sleep(maxWait),
  ]);
  await smoothFrame();
}

// Opacity only, a transform on something this tall stutters.
function fade(elements: Element[]): void {
  running = elements.map((element) => element.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease' }));
}

export function useFirstLoadFade(): void {
  onMounted(async () => {
    const id = ++run;
    for (const element of document.querySelectorAll(LAYOUT)) seen.add(element);
    const content = document.querySelector('.VPContent');
    if (content) await settled(content, 500);
    if (id !== run) return;

    const hidden = content && getComputedStyle(content).opacity === '0';
    root().add('content-ready');
    if (hidden && !reduced()) fade([content]);
  });
}

// The hook also fires for same-page #links.
export function setupPageTransition(router: Router): void {
  let current = clean(location.pathname);

  router.onAfterRouteChange = async () => {
    const path = clean(router.route.path);
    if (path === current) return;
    current = path;
    const id = ++run;
    stop();

    await nextTick();
    if (id !== run) return;
    root().add('content-ready');
    const content = document.querySelector('.VPContent');
    if (!content || reduced()) return;

    const appeared = [...document.querySelectorAll(LAYOUT)].filter((element) => !seen.has(element));
    for (const element of appeared) seen.add(element);
    const elements = [content, ...appeared];
    running = elements.map((element) => element.animate({ opacity: 0 }, { fill: 'forwards' }));

    await settled(content, 200);
    if (id !== run) return;
    stop();
    fade(elements);
  };
}
