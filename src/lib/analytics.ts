/**
 * Analytics settings – GA4 through Google Tag Manager, gated by consent (Consent Mode v2, basic:
 * GTM is not loaded at all until the visitor accepts). See Analytics.astro (head snippet),
 * ConsentBanner.astro and docs/analytics/README.md.
 */

/** GTM container id („GTM-XXXXXXX”). Empty → no snippet, no banner, no „Cookie settings”. */
export const GTM_ID = 'GTM-P7QCVRNG';

/** localStorage key of the stored choice: { v, analytics: 'granted' | 'denied', ts }. */
export const CONSENT_KEY = 'cwnp-consent';
/** Bump to ask everyone again (e.g. when the privacy policy changes materially). */
export const CONSENT_VERSION = 1;
/** A stored choice older than this counts as missing (12 months, as EDPB guidance suggests). */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

/** Hits are only ever sent from these hosts – previews, localhost and *.workers.dev stay silent. */
export const ANALYTICS_HOSTS = ['coswiecejnizpasja.pl', 'www.coswiecejnizpasja.pl'];
/** Cookie domain GA4 uses on the production site (cleared on withdrawal). */
export const COOKIE_DOMAIN = '.coswiecejnizpasja.pl';

/** Production build with a container id – the head snippet and the banner are rendered. */
export const analyticsEnabled: boolean = import.meta.env.PROD && GTM_ID !== '';

/** Banner markup is also rendered in dev, so it can be styled via ?consent-preview. */
export const consentUiEnabled: boolean = analyticsEnabled || import.meta.env.DEV;

export type ConsentValue = 'granted' | 'denied';

type TrackParams = Record<string, string | number | boolean>;

/** Push an event now; `.next` parks it until the next page (for clicks that navigate away). */
interface CwnpTrack {
  (event: string, params?: TrackParams): void;
  next: (event: string, params?: TrackParams) => void;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    /** Set up by Analytics.astro on the production hosts only. */
    cwnpConsent?: {
      /** Current choice, null when none (or an expired / outdated one) is stored. */
      get(): ConsentValue | null;
      set(value: ConsentValue): void;
      /** Show the banner again („Ustawienia cookies”). */
      open(): void;
    };
    /** Pushes `{ event, ...params }` to the dataLayer – a no-op without consent. */
    cwnpTrack?: CwnpTrack;
  }
}
