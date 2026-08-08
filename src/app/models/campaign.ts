import { I18nText } from './i18n';
import { MediaItem } from './media';

/**
 * Portfolio taxonomy (client remark 4: "clearly differentiate between the
 * different types of activities and projects").
 *
 * Replaces the previous all/campaign/video/brand tabs, which did not describe
 * what a media company actually delivers — and of which only 'campaign' ever
 * had any items, so two of the three tabs rendered an empty grid.
 */
export type CampaignCategory =
  | 'documentary'
  | 'photography'
  | 'drone'
  | 'social'
  | 'branding'
  | 'events';

/** Stable order for the filter row, independent of the data's insertion order. */
export const CAMPAIGN_CATEGORY_ORDER: readonly CampaignCategory[] = [
  'documentary',
  'photography',
  'drone',
  'social',
  'branding',
  'events',
];

/** Central translation key per category. */
export const CAMPAIGN_CATEGORY_LABEL_KEY: Record<CampaignCategory, string> = {
  documentary: 'portfolio.category.documentary',
  photography: 'portfolio.category.photography',
  drone: 'portfolio.category.drone',
  social: 'portfolio.category.social',
  branding: 'portfolio.category.branding',
  events: 'portfolio.category.events',
};

/**
 * One project or campaign, with all of its media grouped under it.
 *
 * This is the shape change remark 4 asks for: previously each PHOTO was its own
 * portfolio entry, so a single project appeared as seven identical tiles. A
 * campaign now owns a media array, which is what makes the collage possible.
 */
export interface Campaign {
  /** Stable slug. Used as the trackBy key and in DOM ids: 'school-charity'. */
  id: string;
  category: CampaignCategory;
  title: I18nText;
  /** One-liner shown on the card. */
  summary: I18nText;
  /** Full copy in the modal; may run to several sentences. */
  description: I18nText;
  /** Free-text localised date, e.g. 'أكتوبر 2025' / 'October 2025'. */
  date?: I18nText;
  /** Cross-link to Partner.id, when the campaign was done for a partner. */
  partnerId?: number;
  /** media[0] doubles as the card cover. */
  media: MediaItem[];
  tags?: I18nText[];
  /** Render as the double-width feature tile. */
  isFeatured?: boolean;
}
