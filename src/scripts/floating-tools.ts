import { getLanguage, translate } from '../i18n/language';

const root = document.documentElement;
const t = translate(getLanguage(root.lang));
const volumeKey = 'zenwork-background-volume';
const listeningKey = 'zenwork-background-listening';

function readVolume() {
  try {
    const saved = localStorage.getItem(volumeKey);
    if (saved !== null && Number.isFinite(Number(saved))) return Math.min(100, Math.max(0, Number(saved)));
  } catch {}
  return 35;
}

function readListening() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(listeningKey) ?? 'null');
    return {
      enabled: saved?.enabled === true,
      position: Number.isFinite(saved?.position) ? Math.max(0, saved.position) : 0,
    };
  } catch {
    return { enabled: false, position: 0 };
  }
}

function hasElementVolume(audio: HTMLAudioElement) {
  try {
    audio.volume = .5;
    return audio.volume === .5;
  } catch {
    return false;
  }
}

function setupMusic() {
  const dock = document.querySelector<HTMLElement>('.music-dock');
  if (!dock) return;
  const audio = dock.querySelector<HTMLAudioElement>('audio');
  const toggle = dock.querySelector<HTMLButtonElement>('.music-toggle');
  const options = dock.querySelector<HTMLDetailsElement>('.music-options');
  const field = dock.querySelector<HTMLElement>('.music-volume-field');
  const range = dock.querySelector<HTMLInputElement>('#music-volume');
  const percent = dock.querySelector<HTMLElement>('.music-volume-value');
  const deviceVolume = dock.querySelector<HTMLElement>('.music-device-volume');
  const status = dock.querySelector<HTMLElement>('.music-status');
  const track = audio?.dataset.src;
  if (!audio || !track || !toggle || !options || !field || !range || !percent || !deviceVolume || !status) return;

  const elementVolume = hasElementVolume(audio);
  let mixer: { context: AudioContext; gain: GainNode } | undefined;
  let volume = readVolume();
  let listening = readListening();
  let requestId = 0;
  let starting = false;
  let leaving = false;
  let lastSave = 0;

  const applyVolume = () => {
    range.value = String(volume);
    const label = Math.round(volume) + '%';
    percent.textContent = label;
    range.setAttribute('aria-valuetext', label);
    if (elementVolume) audio.volume = volume / 100;
    if (mixer) mixer.gain.gain.value = volume / 100;
  };
  const enableGain = () => {
    if (elementVolume || mixer || field.hidden) return;
    try {
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = volume / 100;
      context.createMediaElementSource(audio).connect(gain);
      gain.connect(context.destination);
      mixer = { context, gain };
    } catch {
      field.hidden = true;
      deviceVolume.hidden = false;
    }
  };
  const saveListening = () => {
    if (!audio.hasAttribute('src') && !listening.enabled) return;
    if (audio.readyState >= audio.HAVE_METADATA) listening.position = audio.currentTime;
    try { sessionStorage.setItem(listeningKey, JSON.stringify(listening)); } catch {}
  };
  const seek = () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = listening.position < audio.duration ? listening.position : 0;
  };
  const syncToggle = () => {
    const on = starting || (!audio.paused && !audio.ended);
    toggle.setAttribute('aria-pressed', String(on));
    toggle.title = on ? t('Tạm dừng nhạc nền', 'Pause background music') : t('Phát nhạc nền', 'Play background music');
  };
  const showPaused = () => { status.textContent = t('Đang tạm dừng.', 'Paused.'); };
  const showResume = () => { status.textContent = t('Nhấn phát để nghe tiếp.', 'Press play to resume.'); };
  const showError = () => { status.textContent = t('Chưa mở được bản nhạc. Nhấn phát để thử lại.', 'The track couldn’t load. Press play to retry.'); };

  const play = async (fromClick: boolean) => {
    if (!fromClick && !elementVolume) {
      showResume();
      return;
    }
    enableGain();
    if (audio.error) audio.load();
    if (!audio.hasAttribute('src')) audio.src = track;
    const id = ++requestId;
    starting = true;
    listening.enabled = true;
    status.textContent = t('Đang tải nhạc…', 'Loading music…');
    syncToggle();
    try {
      const playback = audio.play();
      const audible = mixer?.context.resume();
      await Promise.all([playback, audible]);
      if (id !== requestId) return;
      starting = false;
      saveListening();
      status.textContent = t('Đang phát.', 'Playing.');
      syncToggle();
    } catch (error) {
      if (id !== requestId) return;
      starting = false;
      const blocked = error instanceof DOMException && error.name === 'NotAllowedError';
      listening.enabled = blocked && !fromClick;
      audio.pause();
      saveListening();
      if (blocked) showResume();
      else showError();
      if (fromClick) options.open = true;
      syncToggle();
    }
  };
  const pause = () => {
    requestId++;
    starting = false;
    listening.enabled = false;
    audio.pause();
    saveListening();
    showPaused();
    syncToggle();
  };

  toggle.addEventListener('click', () => {
    if (starting || !audio.paused) pause();
    else void play(true);
  });
  range.addEventListener('input', () => {
    volume = range.valueAsNumber;
    applyVolume();
    try { localStorage.setItem(volumeKey, String(volume)); } catch {}
  });
  audio.addEventListener('loadedmetadata', seek);
  audio.addEventListener('play', syncToggle);
  audio.addEventListener('pause', () => {
    syncToggle();
    if (leaving || starting || !listening.enabled) return;
    listening.enabled = false;
    saveListening();
    showPaused();
  });
  audio.addEventListener('timeupdate', () => {
    const now = performance.now();
    if (!listening.enabled || now - lastSave < 5000) return;
    lastSave = now;
    saveListening();
  });
  audio.addEventListener('error', () => {
    if (starting) return;
    listening.enabled = false;
    saveListening();
    showError();
    syncToggle();
  });

  document.addEventListener('click', event => {
    if (options.open && event.target instanceof Node && !dock.contains(event.target)) options.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !options.open) return;
    if (options.contains(document.activeElement)) options.querySelector('summary')?.focus();
    options.open = false;
  });
  window.addEventListener('pagehide', () => {
    leaving = true;
    requestId++;
    starting = false;
    saveListening();
    audio.pause();
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    leaving = false;
    listening = readListening();
    volume = readVolume();
    applyVolume();
    seek();
    syncToggle();
    if (listening.enabled) void play(false);
    else showPaused();
  });
  applyVolume();
  syncToggle();
  dock.hidden = false;
  root.classList.add('tools-ready');
  if (listening.enabled) void play(false);
}

function setupBackToTop() {
  const button = document.querySelector<HTMLButtonElement>('.back-to-top');
  if (!button) return;
  const main = document.querySelector<HTMLElement>('main');
  let frame = 0;
  const update = () => {
    frame = 0;
    const distance = root.scrollHeight - window.innerHeight;
    const hidden = distance <= 0 || window.scrollY <= distance * .2;
    if (hidden && document.activeElement === button) main?.focus({ preventScroll: true });
    button.hidden = hidden;
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  button.addEventListener('click', () => {
    main?.focus({ preventScroll: true });
    const reduceMotion = root.dataset.motion === 'paused' || matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });
  update();
}

setupMusic();
setupBackToTop();
