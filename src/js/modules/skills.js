const CIRCUMFERENCE = 2 * Math.PI * 45; // r = 45 в viewBox 100×100

export function initSkills() {
  const items = document.querySelectorAll('.skills__item');
  if (items.length === 0) return;

  const applyProgress = (item) => {
    const percent = Number(item.dataset.percent) || 0;
    const bar = item.querySelector('.skills__bar');
    if (!bar) return;
    const offset = CIRCUMFERENCE - (CIRCUMFERENCE * percent) / 100;
    bar.style.strokeDashoffset = offset;
  };

  // Для браузеров без IntersectionObserver — просто сразу
  if (!('IntersectionObserver' in window)) {
    items.forEach(applyProgress);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          applyProgress(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );

  items.forEach((item) => observer.observe(item));
}
