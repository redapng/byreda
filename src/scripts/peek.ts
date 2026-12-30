// The short cartoon plays once each time it comes into view.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver(([{ target, isIntersecting }]) => {
    const clip = target as HTMLVideoElement;
    if (isIntersecting) clip.play().catch(() => {}); // a phone that saves power keeps the still picture
    else clip.pause();
  }, { threshold: 0.9 }).observe(document.querySelector('.peek')!);
}
