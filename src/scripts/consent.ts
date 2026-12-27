import { site } from '../data/site';

// Google Analytics loads only after a visitor accepts. The choice is one local storage entry, 'consent'.
type Win = { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
const w = window as unknown as Win;

const get = () => { try { return localStorage.getItem('consent'); } catch { return null; } };
const set = (v: string | null) => { try { if (v) localStorage.setItem('consent', v); else localStorage.removeItem('consent'); } catch { /* storage blocked: the banner just comes back */ } };

function load() {
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', site.ga);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.ga}`;
  document.head.append(s);
}

const box = document.querySelector<HTMLElement>('[data-consent]');
if (site.ga && box) {
  const decide = (v: string) => { set(v); box.hidden = true; };
  if (get() === 'yes') load(); else if (get() !== 'no') box.hidden = false;
  box.querySelector('[data-yes]')?.addEventListener('click', () => { decide('yes'); load(); });
  box.querySelector('[data-no]')?.addEventListener('click', () => decide('no'));
}
document.querySelector('[data-consent-reset]')?.addEventListener('click', () => { set(null); location.reload(); });
