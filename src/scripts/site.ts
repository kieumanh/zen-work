import { getLanguage, translate } from '../i18n/language';
import { setupPageMotion } from './site-motion';

const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);

const menuButton = document.querySelector<HTMLButtonElement>('#menu-toggle');
const navigation = document.querySelector<HTMLElement>('#site-nav');
const explore = navigation?.querySelector<HTMLDetailsElement>('.studio-menu');
const mobileNavigation = matchMedia('(max-width: 960px)');

if (menuButton && navigation) {
  const closeMenu = (restoreFocus = false) => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (explore) explore.open = false;
    if (restoreFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    if (!open) return closeMenu();
    menuButton.setAttribute('aria-expanded', 'true');
    navigation.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (explore?.open && explore.contains(document.activeElement)) {
      explore.open = false;
      explore.querySelector('summary')?.focus();
    } else if (menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
    else if (explore?.open) explore.open = false;
  });
  document.addEventListener('click', event => {
    if (explore?.open && event.target instanceof Node && !explore.contains(event.target)) explore.open = false;
  });
  navigation.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });
  mobileNavigation.addEventListener('change', () => closeMenu());
}

const motionButton = document.querySelector<HTMLButtonElement>('#motion-toggle');
const motionLabel = document.querySelector('#motion-label');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionKey = 'zenwork-motion';

if (motionButton && motionLabel) {
  let paused = false;
  try { paused = localStorage.getItem(motionKey) === 'paused'; } catch {}
  const updateMotion = () => {
    const reduced = reduceMotion.matches;
    const disabled = reduced || paused;
    document.documentElement.dataset.motion = disabled ? 'paused' : 'active';
    motionButton.disabled = reduced;
    motionLabel.textContent = reduced ? t('Đã giảm chuyển động', 'Reduced motion is on') : paused ? t('Bật chuyển động', 'Resume motion') : t('Dừng chuyển động', 'Pause motion');
  };
  updateMotion();
  motionButton.hidden = false;
  motionButton.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem(motionKey, paused ? 'paused' : 'active'); } catch {}
    updateMotion();
  });
  reduceMotion.addEventListener('change', updateMotion);
}

setupPageMotion(document.documentElement);

for (const board of document.querySelectorAll<HTMLElement>('[data-method]')) {
  const tabs = board.querySelector<HTMLElement>('[data-method-tabs]');
  const buttons = [...board.querySelectorAll<HTMLButtonElement>('[data-method-button]')];
  const panels = [...board.querySelectorAll<HTMLElement>('[data-method-panel]')];
  if (!tabs || buttons.length === 0 || panels.length !== buttons.length) continue;

  function activate(index: number, focus: boolean) {
    buttons.forEach((button, position) => {
      const selected = index === position;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    if (focus) buttons[index].focus();
  }

  tabs.setAttribute('role', 'tablist');
  buttons.forEach((button, index) => {
    button.setAttribute('role', 'tab');
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', button.id);
    panels[index].tabIndex = 0;
    button.addEventListener('click', () => activate(index, false));
    button.addEventListener('keydown', event => {
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activate((next + buttons.length) % buttons.length, true);
    });
  });
  activate(0, false);
  tabs.hidden = false;
}
