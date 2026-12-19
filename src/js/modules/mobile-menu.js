export function initMobileMenu() {
  const header = document.getElementById('header');
  const burger = header?.querySelector('.header__burger');
  const nav = document.getElementById('primary-menu');

  if (!header || !burger || !nav) return;

  const links = Array.from(nav.querySelectorAll('.header__link'));
  const desktopQuery = window.matchMedia('(min-width: 1200px)');

  const isOpen = () => header.classList.contains('header--menu-open');

  const openMenu = () => {
    header.classList.add('header--menu-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    links[0]?.focus();
  };

  const closeMenu = ({ returnFocus = false } = {}) => {
    if (!isOpen()) return;
    header.classList.remove('header--menu-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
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

  // --- Focus trap: the loop consists of the burger + the links inside the drawer
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !isOpen()) return;

    const focusable = [burger, ...links.filter((el) => el.offsetParent !== null)];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    // Shift+Tab on the first item → wrap to the last item
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
      return;
    }

    // Tab on the last item → wrap to the burger (first)
    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
      return;
    }

    // If focus somehow left the trap, put it back
    if (!focusable.includes(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  });

  // --- Close the drawer when the viewport becomes desktop
  const handleViewportChange = (e) => {
    if (e.matches) closeMenu();
  };

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', handleViewportChange);
  } else {
    desktopQuery.addListener(handleViewportChange);
  }
}
