export function initPortfolioFilter() {
  const filters = document.querySelectorAll('.portfolio__filter');
  const items = document.querySelectorAll('.portfolio__item');
  const grid = document.querySelector('.portfolio__grid');

  if (filters.length === 0 || items.length === 0) return;

  const applyFilter = (filterKey) => {
    items.forEach((item) => {
      const match = filterKey === 'all' || item.dataset.category === filterKey;
      item.hidden = !match;
    });

    // Reset slider position after filter change
    if (grid) grid.scrollLeft = 0;
  };

  const setActive = (activeBtn) => {
    filters.forEach((btn) => {
      const isActive = btn === activeBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  };

  filters.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      setActive(btn);
      applyFilter(btn.dataset.filter);
    });

    // Accessible tabs keyboard navigation (ArrowLeft / ArrowRight)
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();

      const nextIndex =
        e.key === 'ArrowRight'
          ? (index + 1) % filters.length
          : (index - 1 + filters.length) % filters.length;

      const next = filters[nextIndex];
      next.focus();
      setActive(next);
      applyFilter(next.dataset.filter);
    });
  });
}
