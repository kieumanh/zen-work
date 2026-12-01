type TurnstileWidget = {
  render(element: HTMLElement, config: {
    sitekey: string;
    action: string;
    appearance: 'interaction-only';
    size: 'compact' | 'flexible';
    language: string;
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
    'timeout-callback'?: () => void;
    'unsupported-callback'?: () => void;
    'before-interactive-callback'?: () => void;
  }): string;
  reset(id: string): void;
};

let loading: Promise<TurnstileWidget> | undefined;
const currentWidget = () => (window as Window & { turnstile?: TurnstileWidget }).turnstile;

export function loadTurnstile() {
  const loaded = currentWidget();
  if (loaded) return Promise.resolve(loaded);
  loading ??= new Promise<TurnstileWidget>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('Widget unavailable'));
    };
    const timeout = window.setTimeout(fail, 10000);
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => {
      const widget = currentWidget();
      if (!widget) return fail();
      clearTimeout(timeout);
      resolve(widget);
    };
    script.onerror = fail;
    document.head.append(script);
  }).catch(error => {
    loading = undefined;
    throw error;
  });
  return loading;
}
