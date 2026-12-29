// One thumbnail gets made in 14 seconds, over and over. The times below are beats, 16 to a round. Every move sits on one clock, so the scene can stop and go on anywhere.
const scene = document.querySelector<HTMLElement>('.build')!;
const all = (q: string) => [...scene.querySelectorAll<HTMLElement>(q)];
const hold = scene.querySelector<HTMLButtonElement>('.hold')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const LOOP = 16;
// Not quite 0: the browser then draws the pieces before the scene starts, not in the middle of it.
const HIDDEN = 0.0015;
const soft = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const swing = 'cubic-bezier(0.65, 0, 0.35, 1)';
type Frame = [beat: number, look: Keyframe, easing?: string];
const moves: Animation[] = [];
function move(el: Element, ...frames: Frame[]) {
  // The first look also holds before its beat, the last look after it.
  frames = [[0, frames[0][1]], ...frames, [LOOP, frames.at(-1)![1]]];
  const move = el.animate(frames.map(([beat, look, easing = soft]) => ({ ...look, offset: beat / LOOP, easing })), { duration: 14000, iterations: Infinity });
  move.pause();
  moves.push(move);
}
const fade = (el: Element, ...frames: [number, number][]) => move(el, ...frames.map(([s, opacity]): Frame => [s, { opacity }]));
const pop = (el: Element, ...frames: [number, number][]) => move(el, ...frames.map(([s, n]): Frame => [s, { transform: `scale(${n})` }]));
// Starts 1% open, on an empty part of the picture, for the same reason as HIDDEN.
const wipe = (el: Element, from: number) => move(el, [from, { clipPath: 'inset(0 99% 0 0)' }, 'linear'], [from + 0.3, { clipPath: 'inset(0)' }]);
// Pen strokes follow each other, and a longer line takes longer.
function pen(paths: SVGPathElement[], from: number, to: number) {
  const sizes = paths.map((p) => p.getTotalLength());
  const speed = (to - from) / sizes.reduce((a, b) => a + b);
  paths.forEach((path, i) => {
    const end = from + sizes[i] * speed;
    move(path, [from, { strokeDashoffset: 1, opacity: 0 }, 'linear'], [from + 0.001, { strokeDashoffset: 1, opacity: 1 }, 'linear'], [end, { strokeDashoffset: 0, opacity: 1 }]);
    from = end;
  });
}

function direct() {
  const [pin] = all('.pin');
  const [film] = all('.film');
  const [draft] = all('.draft');
  const [done] = all('.done');
  const [paper] = all('.paper');
  const [cut] = all('.cut');
  const [ai, me] = all('.tag');
  const [hand] = all('.hand');
  const layers = all('.layer');
  const [dark, busy] = all('.notes img');
  const [ring1, ring2] = scene.querySelectorAll<SVGPathElement>('.notes path');

  // The words. The first line is the last one to come in, so the end runs into the start.
  const starts = [2.65, 4.95, 6.4, 8.3, 9.2, 9.95, 10.7, 11.7, 13.05, 15.2];
  const [first, ...rest] = all('.lines li');
  const below = { opacity: 0, transform: 'translateY(45%)' };
  const above = { opacity: 0, transform: 'translateY(-45%)' };
  const here = { opacity: 1, transform: 'none' };
  move(first, [0, here], [2.5, here], [2.7, above], [2.8, below], [15.5, below], [15.85, here]);
  rest.forEach((line, i) => move(line, [starts[i], below], [starts[i] + 0.35, here], [starts[i + 1] - 0.12, here], [starts[i + 1] + 0.08, above]));

  // AI or me: the picture and its window move against each other, so only the edge travels.
  const edge: [number, number][] = [[0, 50], [0.35, 50], [1.1, 14], [2, 86], [2.55, 0], [14.2, 0], [15.1, 50]];
  const slide = (el: Element, way: number) => move(el, ...edge.map(([s, x]): Frame => [s, { transform: `translateX(${x * way}%)` }, swing]));
  slide(done, 1);
  slide(done.querySelector('img')!, -1);
  slide(cut, 1);
  fade(cut, [0, 1], [2.35, 1], [2.5, 0], [14.2, 0], [14.35, 1]);
  fade(done, [0, 1], [3, 1], [3.01, HIDDEN], [12.35, HIDDEN], [12.5, 1]);
  pop(ai, [0, 1], [2.3, 1], [2.5, 0], [5.3, 0], [5.6, 1], [8.1, 1], [8.3, 0], [14.7, 0], [15.1, 1]);
  pop(me, [0, 1], [2.3, 1], [2.5, 0], [14.7, 0], [15.1, 1]);

  // The drawing, then the draft underneath it comes into focus.
  move(paper, [2.5, { opacity: HIDDEN, transform: 'scale(1.25) rotate(-6deg)' }], [2.95, { opacity: 1, transform: 'none' }], [4.85, { opacity: 1, transform: 'none' }], [5.3, { opacity: HIDDEN, transform: 'none' }]);
  pen([...paper.querySelectorAll('path')], 2.85, 4.3);
  wipe(paper.querySelector('img')!, 4.3);
  // A ready-made blurred copy fades away: blurring live makes slow phones stutter.
  fade(draft.children[1], [4.5, HIDDEN], [4.51, 1], [5, 1], [6, HIDDEN]);
  pen([ring1], 6.55, 6.95);
  wipe(dark, 6.9);
  pen([ring2], 7.3, 7.7);
  wipe(busy, 7.65);
  fade(all('.notes')[0], [8.2, 1], [8.4, 0]);
  fade(draft, [8.3, 1], [8.75, HIDDEN], [13.2, HIDDEN], [13.21, 1]);

  // The camera leans over, four layers land, and they press into one picture.
  const camera = (x: number, z: number, size: number, y = 0) => ({ transform: `perspective(calc(var(--w) * 2.2)) translateY(${y}%) rotateX(${x}deg) rotateZ(${z}deg) scale(${size})` });
  const small = innerWidth < 700 ? 0.7 : 0.58;
  move(film, [0, camera(0, 0, 1)], [6.4, camera(0, 0, 1), swing], [7.5, camera(0, 0, 1.06), swing], [8.2, camera(0, 0, 1.06), swing], [9.1, camera(52, -32, small, -9), 'cubic-bezier(0.3, 0.2, 0.7, 0.8)'], [11.6, camera(50, -18, small, -7), swing], [12.4, camera(0, 0, 1)], [12.95, camera(0, 0, 1)], [13.05, camera(0, 0, 0.95)], [13.45, camera(0, 0, 1)]);
  const lift = (n: number, opacity: number) => ({ opacity, transform: `translateZ(calc(var(--w) * ${n}))` });
  layers.forEach((layer, i) => {
    const lands = [8.55, 9.2, 9.95, 10.7][i];
    const rest = (i - 1.5) * 0.125;
    move(layer, [lands, lift(rest + 0.55, HIDDEN)], [lands + 0.7, lift(rest, 1)], [11.6, lift(rest, 1), swing], [12.4, lift(0, 1)], [12.7, lift(0, 1)], [12.71, lift(0, HIDDEN)]);
  });

  // The click turns everything yellow.
  move(hand, [12.2, { opacity: 0, transform: 'translate(40vw, 45vh)' }], [12.25, { opacity: 1, transform: 'translate(40vw, 45vh)' }], [12.9, { opacity: 1, transform: 'none' }], [13, { opacity: 1, transform: 'scale(0.78)' }], [13.25, { opacity: 1, transform: 'none' }], [14, { opacity: 1, transform: 'none' }], [14.2, { opacity: 0, transform: 'none' }]);
  fade(hand.querySelector('.rays')!, [12.95, 0], [13, 1], [13.25, 1], [13.45, 0]);
  move(all('.flood')[0], [12.98, { clipPath: 'circle(0% at 60% 45%)' }, swing], [13.45, { clipPath: 'circle(130% at 60% 45%)' }], [15, { clipPath: 'circle(130% at 60% 45%)' }, swing], [15.6, { clipPath: 'circle(0% at 60% 45%)' }]);
  move(pin, [13.12, { color: '#fff' }], [13.24, { color: '#000' }], [15.34, { color: '#000' }], [15.46, { color: '#fff' }]);
  move(all('.bar i')[0], [0, { transform: 'scaleX(0)' }, 'linear'], [LOOP, { transform: 'scaleX(1)' }]);
}

let seen = false;
let ready = false;
let at = 0;
let playing = false;
function run() {
  const go = ready && seen && !document.hidden && hold.getAttribute('aria-pressed') !== 'true';
  if (go === playing) return;
  playing = go;
  const now = Number(document.timeline.currentTime);
  if (!go) at = Number(moves[0].currentTime);
  // The same start time for all of them, or they would drift apart by a frame.
  moves.forEach((m) => { if (go) m.startTime = now - at; else { m.pause(); m.currentTime = at; } });
}
if (!calm.matches) {
  hold.hidden = false;
  hold.addEventListener('click', () => {
    hold.setAttribute('aria-pressed', String(hold.getAttribute('aria-pressed') !== 'true'));
    run();
  });
  document.addEventListener('visibilitychange', run);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: 0.45 }).observe(scene);
  // Pictures are fetched and unpacked one screen early, so nothing pops in halfway.
  new IntersectionObserver(async ([e], watch) => {
    if (!e.isIntersecting) return;
    watch.disconnect();
    direct();
    await Promise.allSettled(all('img').map((img) => { (img as HTMLImageElement).loading = 'eager'; return (img as HTMLImageElement).decode(); }));
    ready = true;
    run();
  }, { rootMargin: '100% 0px' }).observe(scene);
}
