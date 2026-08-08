/**
 * Shared i18n primitives.
 *
 * The site uses a hand-rolled translation approach with two mechanisms:
 *   1. A central key -> translation map in LanguageService, for UI chrome
 *      (button labels, aria-labels, filter names).
 *   2. Inline `I18nText` objects colocated with the content they describe,
 *      for editorial copy (partner descriptions, team positions, captions).
 *
 * Rule of thumb: chrome goes in the central map, content stays next to the data.
 */

export type Lang = 'ar' | 'en' | 'fr';

/** The three supported languages, in display order. */
export const SUPPORTED_LANGUAGES: readonly Lang[] = ['ar', 'en', 'fr'];

/** A single string translated into all three site languages. */
export interface I18nText {
  ar: string;
  en: string;
  fr: string;
}
