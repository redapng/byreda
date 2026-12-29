// The cursor from the logo clicks through the work. Every click swaps in another thumbnail.
const board = document.querySelector<HTMLElement>('.board')!;
const hand = board.querySelector<HTMLElement>('.hand')!;
const store = document.querySelector<HTMLElement>('.spare')!;
const pause = document.querySelector<HTMLButtonElement>('.few .pause')!;
const cells = [...board.querySelectorAll<HTMLElement>('li')];
const spare = [...store.querySelectorAll<HTMLElement>('.shot')];
const order = [0, 4, 2, 3, 1, 5];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

let seen = false;
let held = false; // someone is pointing at, touching or tabbing through the work
let running = false;
let turn = 0;
const free = () => seen && !held && !document.hidden && !calm.matches && pause.getAttribute('aria-pressed') !== 'true';

async function click() {
  const cell = cells[order[turn % order.length]];
  const next = spare[0];
  const img = next.querySelector('img')!;
  img.loading = 'eager';
  await img.decode();
  if (!free()) return;
  hand.hidden = false;
  hand.style.translate = `${cell.offsetLeft + cell.offsetWidth * 0.62}px ${cell.offsetTop + cell.offsetHeight * 0.56}px`;
  await wait(760);
  if (!free()) return;
  turn++;
  spare.push(cell.querySelector<HTMLElement>('.shot')!);
  const old = spare.at(-1)!;
  cell.append(spare.shift()!);
  const press = { duration: 420, easing: 'ease-out' };
  hand.animate({ scale: [1, 0.78, 1] }, press);
  hand.querySelector('.rays')!.animate({ opacity: [0, 1, 1, 0] }, press);
  cell.animate({ scale: [1, 0.94, 1.03, 1] }, press);
  // A yellow wave leaves the click, and the new thumbnail follows right behind it.
  const wave = { clipPath: ['circle(0 at 62% 56%)', 'circle(85% at 62% 56%)'] };
  const timing = { duration: 520, easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)', fill: 'backwards' } as const;
  next.querySelector('.frame')!.animate(wave, timing);
  await img.animate(wave, { ...timing, delay: 110 }).finished;
  store.append(old);
}
async function run() {
  if (running) return;
  running = true;
  while (free()) {
    // A picture that fails to load goes to the back of the queue.
    await click().catch(() => spare.push(spare.shift()!));
    await wait(1100);
  }
  running = false;
}
const hold = (on: boolean) => { held = on; board.classList.toggle('held', on); if (!on) run(); };

pause.hidden = calm.matches;
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: 0.35 }).observe(board);
document.addEventListener('visibilitychange', run);
let touch = 0;
board.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(true); });
board.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hold(false); });
board.addEventListener('pointerdown', () => { hold(true); clearTimeout(touch); });
board.addEventListener('pointercancel', () => hold(false));
board.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') touch = window.setTimeout(hold, 1500, false); });
board.addEventListener('focusin', (e) => { if ((e.target as Element).matches(':focus-visible')) hold(true); });
board.addEventListener('focusout', () => hold(false));
pause.addEventListener('click', () => {
  pause.setAttribute('aria-pressed', String(pause.getAttribute('aria-pressed') !== 'true'));
  run();
});
