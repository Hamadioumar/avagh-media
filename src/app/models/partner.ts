import { I18nText } from './i18n';
import { MediaItem } from './media';

/** One figure in a case study's stats row, e.g. "3 Documentary Films". */
export interface CaseStudyStat {
  /** String, not number, so '180+' and ranges are expressible. */
  value: string;
  label: I18nText;
}

export interface Testimonial {
  quote: I18nText;
  /** Proper noun — not translated. */
  author: string;
  role?: I18nText;
}

/**
 * Everything the client asked a partner page to be able to show (remark 6):
 * project overview, services provided, photos/videos/documentaries, deliverables,
 * project date, optional testimonial, stats, and related categories.
 *
 * EVERY field is optional. That is deliberate: the modal renders only the sections
 * that have content, so a partner with nothing but a name and a description shows
 * exactly that — no empty headings, no zeroed stats row, no "coming soon" box.
 */
export interface CaseStudy {
  overview?: I18nText;
  /** What Avagh Media provided. */
  services?: I18nText[];
  /** Concrete outputs handed over. */
  deliverables?: I18nText[];
  date?: I18nText;
  media?: MediaItem[];
  stats?: CaseStudyStat[];
  testimonial?: Testimonial;
  /** Related categories/tags shown at the foot of the case study. */
  categories?: I18nText[];
}

export interface Partner {
  id: number;
  /**
   * Logo filename stem. The file must be at
   * `public/assets/images/partners/<slug>.PNG` — exact slug, uppercase extension.
   *
   * An explicit slug rather than one derived from the name: the previous code
   * slugified nameEn and already needed two hand-written exceptions for CNASS and
   * FFRIM, which is the derivation telling you it does not work.
   */
  slug: string;
  name: I18nText;
  /**
   * Short label for the wordmark tile shown when no logo file exists. Usually the
   * acronym — a full institution name does not fit a logo-sized tile.
   */
  shortName?: string;
  description: I18nText;
  tags: I18nText[];
  website?: string;
  /** Escape hatch when the file cannot be named `<slug>.PNG` (.png, .svg, …). */
  logoFile?: string;
  /** Absent until real content exists; the modal degrades gracefully. */
  caseStudy?: CaseStudy;
}

/**
 * Single source of truth for a partner's logo path. Imported by the logo tile and
 * by anything else that needs to show a partner mark, so the naming convention
 * lives in exactly one place.
 */
export function partnerLogoPath(partner: Partner): string {
  return `/assets/images/partners/${partner.logoFile ?? `${partner.slug}.PNG`}`;
}
