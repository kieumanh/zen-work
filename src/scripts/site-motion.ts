const introductions = '.home-hero-copy, .inner-hero-copy';
const illustrations = [
  '.home-hero > .scene', '.inner-hero-grid > .scene',
  '.home-service > .scene', '.home-philosophy > .scene', '.contact-band',
].join(', ');
const features = [
  '.section-heading', '.starting-points > article', '.featured-project > *', '.premise',
  '.home-service > .split-copy', '.home-philosophy > .split-copy',
  '.pillar-card', '.capability-card', '.editorial-card', '.portfolio-entry', '.reading-paths > a',
  '.price-card', '.bundle-row', '.bundle-saving', '.service-card', '.handover-panel',
  '.method-board', '.value-card', '.manifesto', '.timeline-content', '.journey-card',
  '.manager-intro', '.detail-grid > :is(article, li)', '.example-box',
].join(', ');

export function setupPageMotion(root: HTMLElement) {
  setupTouchFeedback(root);
  const main = document.querySelector('main');
  if (!main || !('IntersectionObserver' in window)) return;

  // The content is visible by default. A visit during reduced motion still counts as seen.
  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (root.dataset.motion !== 'active' || target.matches(':focus-within, :target') || target.querySelector(':target')) continue;

      const kind = target.matches(introductions) ? 'intro' : target.matches(illustrations) ? 'media' : 'feature';
      target.setAttribute('data-entering', kind);
    }
  }, { rootMargin: '0px 0px -24px' });

  const clearEntrance = ({ animationName, target }: AnimationEvent) => {
    if (animationName === 'zen-enter' && target instanceof Element) target.removeAttribute('data-entering');
  };
  main.addEventListener('animationend', clearEntrance);
  main.addEventListener('animationcancel', clearEntrance);
  main.querySelectorAll([introductions, illustrations, features].join(', ')).forEach(element => observer.observe(element));
}

function setupTouchFeedback(root: HTMLElement) {
  let pressed: Element | undefined;
  let pointerId: number | undefined;
  const clearPress = () => {
    pressed?.removeAttribute('data-pressed');
    pressed = undefined;
    pointerId = undefined;
  };
  const releasePress = (event: PointerEvent) => {
    if (event.pointerId === pointerId) clearPress();
  };

  document.addEventListener('pointerdown', event => {
    if (
      event.pointerType === 'mouse' || !event.isPrimary || event.button !== 0 ||
      root.dataset.motion !== 'active' || !(event.target instanceof Element)
    ) return;
    const action = event.target.closest('button, a[href], .tool-action');
    if (!action || action.matches(':disabled, [aria-disabled="true"]')) return;

    clearPress();
    pressed = action;
    pointerId = event.pointerId;
    action.setAttribute('data-pressed', '');
  }, { passive: true });
  document.addEventListener('pointerup', releasePress);
  document.addEventListener('pointercancel', releasePress);
  window.addEventListener('blur', clearPress);
}
