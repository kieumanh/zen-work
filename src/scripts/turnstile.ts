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
  }): string;
  reset(id: string): void;
};


export async function loadTurnstile() {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Widget unavailable'));
      document.head.append(script);
    });
    const widget = (window as Window & { turnstile?: TurnstileWidget }).turnstile;
    if (!widget) throw new Error('Widget unavailable');
    return widget;
}
