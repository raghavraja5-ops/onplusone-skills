export type AnalyticsEvent =
  | "copy_skill_md"
  | "view_raw_md"
  | "test_in_claude"
  | "test_in_chatgpt"
  | "live_checker_run"
  | "newsletter_signup"
  | "directory_search";

type AnalyticsPayload = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: AnalyticsPayload) => void;
    };
    posthog?: {
      capture: (event: string, data?: AnalyticsPayload) => void;
    };
  }
}

function posthogConfigured(): boolean {
  return Boolean(import.meta.env.PUBLIC_POSTHOG_KEY);
}

export function track(event: AnalyticsEvent, data?: AnalyticsPayload): void {
  if (typeof window === "undefined") return;

  try {
    window.umami?.track(event, data);
    if (posthogConfigured()) {
      window.posthog?.capture(event, data);
    }
  } catch {
    // Analytics must never break the page when a vendor script is absent.
  }
}
