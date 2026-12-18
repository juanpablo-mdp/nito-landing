type TrialEvent = 'trial_demo_click' | 'trial_demo_play' | 'trial_signup_click' | 'trial_help_click';

export function trackTrial(event: TrialEvent, placement: string) {
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  if (localStorage.getItem('nito_cookie_consent') === 'true') {
    analytics.gtag?.('event', event, { placement });
  }
}
