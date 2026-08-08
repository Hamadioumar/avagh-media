import { I18nText } from './i18n';

/**
 * The kinds of media Avagh Media delivers. Drives both the portfolio taxonomy
 * and the filter row inside galleries.
 *
 * The client asked for a fixed filter list (All / Photos / Videos / Drone /
 * Documentaries / Campaigns). We derive the chips from the media actually
 * present instead of hardcoding them, so a gallery can never show a filter that
 * would come back empty.
 */
export type MediaKind = 'photo' | 'video' | 'drone' | 'documentary' | 'campaign';

/** Fixed display order for filter chips, independent of insertion order. */
export const MEDIA_KIND_ORDER: readonly MediaKind[] = [
  'photo',
  'video',
  'drone',
  'documentary',
  'campaign',
];

/** Central translation key for each kind's filter chip. */
export const MEDIA_KIND_LABEL_KEY: Record<MediaKind, string> = {
  photo: 'media.filter.photos',
  video: 'media.filter.videos',
  drone: 'media.filter.drone',
  documentary: 'media.filter.documentaries',
  campaign: 'media.filter.campaigns',
};

export interface MediaItem {
  /** Unique within its own gallery, e.g. 'sc-1'. Used as the trackBy key. */
  id: string;
  kind: MediaKind;
  /** The image. For video/documentary/drone this is the poster frame. */
  src?: string;
  /** Self-hosted video file. When absent the item is treated as a still. */
  videoUrl?: string;
  /**
   * External watch page (YouTube, Facebook…). Rendered as a link-out, never an
   * iframe — embedding would pull in third-party cookies and need CSP work, for
   * content we have nothing to test against yet.
   */
  externalUrl?: string;
  caption?: I18nText;
  /** Intrinsic pixel size. Set these to stop the collage shifting as it loads. */
  width?: number;
  height?: number;
}
