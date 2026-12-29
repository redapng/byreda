// Scrolling through the section builds one thumbnail: drawing, test, five layers, finished picture.
const scene = document.querySelector<HTMLElement>('.build')!;
const layers = [...scene.querySelectorAll<HTMLElement>('.layer')];
const lines = [...scene.querySelectorAll<HTMLElement>('.lines li')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Where each line of text starts, from 0 (section pinned) to 1 (section released). Lines 2 to 6 each bring one layer.
const starts = [0, 0.1, 0.22, 0.34, 0.43, 0.52, 0.6, 0.7, 0.84];
const ramp = (p: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

let p = -1;
let running = false;
const goal = () => {
  const box = scene.getBoundingClientRect();
  return Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
};
function draw() {
  const set = (name: string, value: number, el = scene) => el.style.setProperty(name, value.toFixed(4));
  set('--tilt', ramp(p, 0.17, 0.27) - ramp(p, 0.7, 0.8));
  set('--sketch', 1 - ramp(p, 0.1, 0.13));
  set('--test', 1 - ramp(p, 0.19, 0.24));
  set('--done', ramp(p, 0.78, 0.82));
  layers.forEach((layer, i) => set('--on', ramp(p, starts[i + 2], starts[i + 2] + 0.08), layer));
  const now = starts.findLastIndex((s) => p >= s);
  lines.forEach((line, i) => { line.classList.toggle('on', i === now); line.classList.toggle('past', i < now); });
  scene.classList.toggle('posted', now === starts.length - 1);
}
function step() {
  const to = goal();
  p = p < 0 || Math.abs(to - p) < 0.0005 ? to : p + (to - p) * 0.18;
  draw();
  if (p === to) running = false;
  else requestAnimationFrame(step);
}
function run() {
  if (running || calm.matches) return;
  running = true;
  requestAnimationFrame(step);
}
addEventListener('scroll', run, { passive: true });
addEventListener('resize', run);
run();
