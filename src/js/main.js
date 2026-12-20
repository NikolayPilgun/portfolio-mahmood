import '../scss/main.scss';
import { initMobileMenu } from './modules/mobile-menu.js';
import { initHeaderScroll } from './modules/header-scroll.js';
import { initSkills } from './modules/skills';
import { initPortfolioFilter } from './modules/portfolio-filter';
import { initContactForm } from './modules/contact-form';

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initSkills();
  initPortfolioFilter();
  initContactForm();
});
