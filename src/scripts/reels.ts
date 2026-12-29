// One screen plays all the reels in a row. The line of the reel that plays fills up with yellow.
const player = document.querySelector<HTMLElement>('.player')!;
const video = player.querySelector('video')!;
const [hold, sound] = player.querySelectorAll('button');
const lines = [...document.querySelectorAll<HTMLAnchorElement>('.playlist a')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

let now = 0;
let seen = false;
let stopped = calm.matches; // with less motion, nothing starts before someone asks
const label = () => { hold.textContent = stopped ? 'Play' : 'Pause'; sound.textContent = video.muted ? 'Sound on' : 'Sound off'; };
function run() {
  if (stopped || !seen || document.hidden) return video.pause();
  // Phones that save power refuse to start videos: then the button says Play.
  video.play().catch((e) => { if (e.name === 'NotAllowedError') { stopped = true; label(); } });
}
function show(i: number) {
  lines[now].removeAttribute('aria-current');
  lines[now].style.removeProperty('--p');
  now = i % lines.length;
  const line = lines[now];
  line.setAttribute('aria-current', 'true');
  video.poster = line.dataset.poster!;
  video.src = line.href;
  video.ariaLabel = line.textContent!.trim();
  // The same yellow wave as in the work on the first page.
  if (!calm.matches) video.animate({ clipPath: ['circle(0 at 50% 62%)', 'circle(90% at 50% 62%)'] }, { duration: 600, delay: 90, easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)', fill: 'backwards' });
}
const toggle = () => { stopped = !stopped; label(); run(); };

lines.forEach((line, i) => line.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  stopped = false;
  label();
  show(i);
  run();
  player.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
}));
video.addEventListener('ended', () => { show(now + 1); run(); });
video.addEventListener('timeupdate', () => lines[now].style.setProperty('--p', `${(video.currentTime / video.duration) * 100 || 0}%`));
video.addEventListener('click', toggle);
hold.addEventListener('click', toggle);
sound.addEventListener('click', () => { video.muted = !video.muted; label(); });
document.addEventListener('visibilitychange', run);

video.controls = false;
hold.parentElement!.hidden = false;
lines[0].setAttribute('aria-current', 'true');
label();
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: 0.4 }).observe(player);
