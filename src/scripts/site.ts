const menuButton = document.querySelector<HTMLElement>('#menu-toggle');
const navigation = document.querySelector<HTMLDetailsElement>('#mobile-navigation');
const mobileNavigation = matchMedia('(max-width: 1090px)');

document.documentElement.classList.add('js');
if (menuButton && navigation) {
  const reflectMenu = () => menuButton.setAttribute('aria-expanded', String(navigation.open));
  const closeMenu = (restoreFocus = false) => {
    navigation.open = false;
    reflectMenu();
    if (restoreFocus) menuButton.focus();
  };
  reflectMenu();
  navigation.addEventListener('toggle', reflectMenu);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.open) closeMenu(true);
  });
  navigation.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });
  mobileNavigation.addEventListener('change', () => closeMenu());
}

if ('IntersectionObserver' in window) {
  const visibleArt = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.toggleAttribute('data-art-visible',entry.isIntersecting));
  });
  window.addEventListener('load', () => {
    document.querySelectorAll('.flow-art').forEach(art=>visibleArt.observe(art));
  }, {once:true});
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
