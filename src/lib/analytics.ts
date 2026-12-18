declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Pushes a funnel event to the existing GTM dataLayer. Never pass personal data (name, email, phone).
 * GTM still needs a Custom Event trigger and a GA4 tag for each event name before it shows up in GA4.
 */
export function trackEvent(event: "sign_up_form_start" | "sign_up_submit" | "sign_up", params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
