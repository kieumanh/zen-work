import { getLanguage, translate } from '../i18n/language';

const t = translate(getLanguage(document.documentElement.lang));
const figures = document.querySelectorAll<HTMLElement>('[data-story-motion]');

if (figures.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.setAttribute('data-play', '');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .35 });
  figures.forEach(figure => observer.observe(figure));
}

for (const figure of figures) {
  if (!figure.classList.contains('insight-example')) continue;
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'insight-example-replay';
  replay.textContent = t('Phát lại minh họa', 'Replay illustration');
  replay.addEventListener('click', () => {
    figure.removeAttribute('data-play');
    // Apply the reset before restarting the CSS animations.
    void figure.offsetWidth;
    figure.setAttribute('data-play', '');
  });
  figure.append(replay);
}
