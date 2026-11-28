const root = document.documentElement;
root.classList.add('js');

const menuButton = document.querySelector<HTMLButtonElement>('#menu-toggle');
const mobileMenu = document.querySelector<HTMLDialogElement>('#mobile-menu');
const menuClose = document.querySelector<HTMLButtonElement>('#menu-close');
const mobileNavigation = matchMedia('(max-width: 1080px)');

if (menuButton && mobileMenu && menuClose && typeof mobileMenu.showModal === 'function') {
  root.classList.add('menu-ready');
  const syncMenuState = () => {
    root.classList.toggle('menu-open', mobileMenu.open);
    menuButton.setAttribute('aria-expanded', String(mobileMenu.open));
  };
  const closeMenu = () => {
    if (mobileMenu.open) mobileMenu.close();
    syncMenuState();
  };

  menuButton.addEventListener('click', () => {
    if (!mobileNavigation.matches || mobileMenu.open) return;
    mobileMenu.showModal();
    syncMenuState();
  });
  menuClose.addEventListener('click', closeMenu);
  mobileMenu.addEventListener('close', () => {
    syncMenuState();
    if (!mobileMenu.open && mobileNavigation.matches) menuButton.focus({ preventScroll: true });
  });
  mobileMenu.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('a[href]')) closeMenu();
  });
  mobileNavigation.addEventListener('change', event => {
    if (!event.matches) {
      const hadFocus = mobileMenu.open;
      closeMenu();
      if (hadFocus) document.querySelector<HTMLElement>('#site-nav a')?.focus({ preventScroll: true });
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) closeMenu();
  });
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
    motionLabel.textContent = reduced ? 'Chuyển động đã giảm' : paused ? 'Bật chuyển động' : 'Dừng chuyển động';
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
