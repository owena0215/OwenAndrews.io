// Shared client behaviour: theme toggle, mobile menu, email decoding,
// SoundCloud click-to-load, reduced-motion video handling.

const decode = (s: string) => atob(s).split('').reverse().join('');

// Theme toggle (black on white, still no accent colour)
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark');
    } catch {}
  });
});

// Mobile menu
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const drawer = document.getElementById('nav-drawer');
if (menuBtn && drawer) {
  const set = (open: boolean) => {
    drawer.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => set(!drawer.classList.contains('open')));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
}

// Obfuscated emails
document.querySelectorAll<HTMLAnchorElement>('a[data-eu][data-ed]').forEach((a) => {
  try {
    const addr = `${decode(a.dataset.eu!)}@${decode(a.dataset.ed!)}`;
    a.href = `mailto:${addr}`;
    if (a.dataset.show) a.textContent = addr;
  } catch {}
});

// SoundCloud: only load the iframe after a click
document.querySelectorAll<HTMLElement>('.sc[data-sc-src]').forEach((box) => {
  const btn = box.querySelector('button');
  btn?.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = box.dataset.scSrc!;
    iframe.title = `SoundCloud player: ${box.dataset.scTitle ?? ''}`;
    iframe.allow = 'autoplay';
    iframe.loading = 'eager';
    box.replaceChildren(iframe);
  });
});

// Respect reduced motion for background video
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLVideoElement>('video[data-bg]').forEach((v) => {
    v.removeAttribute('autoplay');
    v.pause();
  });
}
