export function initMobileMenu() {
  const header = document.getElementById('header');
  const burger = header?.querySelector('.header__burger');
  const nav = document.getElementById('primary-menu');

  if (!header || !burger || !nav) return;

  const links = Array.from(nav.querySelectorAll('.header__link'));
  const desktopQuery = window.matchMedia('(min-width: 1200px)');

  const isOpen = () => header.classList.contains('header--menu-open');
  const isDesktop = () => desktopQuery.matches;

  const syncA11y = () => {
    const hide = !isOpen() && !isDesktop();
    nav.inert = hide;

    if (hide) {
      nav.setAttribute('aria-hidden', 'true');
      links.forEach((link) => link.setAttribute('tabindex', '-1'));
    } else {
      nav.removeAttribute('aria-hidden');
      links.forEach((link) => link.removeAttribute('tabindex'));
    }
  };

  const openMenu = () => {
    nav.inert = false;
    nav.removeAttribute('aria-hidden');
    links.forEach((link) => link.removeAttribute('tabindex'));

    header.classList.add('header--menu-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');

    const first = links[0];
    if (!first) return;

    requestAnimationFrame(() => {
      first.focus();
      if (document.activeElement !== first) {
        setTimeout(() => first.focus(), 0);
      }
    });
  };

  const closeMenu = ({ returnFocus = false } = {}) => {
    if (!isOpen()) return;
    header.classList.remove('header--menu-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    syncA11y();
    if (returnFocus) burger.focus();
  };

  const toggleMenu = () => (isOpen() ? closeMenu() : openMenu());

  burger.addEventListener('click', toggleMenu);

  links.forEach((link) => link.addEventListener('click', () => closeMenu()));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (e) => {
    if (isOpen() && !nav.contains(e.target) && !burger.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !isOpen()) return;

    const focusable = [burger, ...links];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
      return;
    }

    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
      return;
    }

    if (!focusable.includes(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  });

  const handleViewportChange = (e) => {
    if (e.matches) closeMenu();
    syncA11y();
  };

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', handleViewportChange);
  } else {
    desktopQuery.addListener(handleViewportChange);
  }

  syncA11y();
}
