import { I18nText } from '../models/i18n';

/**
 * VERIFIED FIGURES ONLY.
 *
 * Remarks doc items 10 and 12 asked for every placeholder statistic to be removed
 * and only verified numbers published. Nothing goes in this file without a source
 * named in the comment above it.
 *
 * What was removed from the site to get here — no source, so they came down rather
 * than being republished: 100+ projects, 50+ clients, 95%/98% client satisfaction,
 * 200+ identities, 500+ content pieces, 150K+ active followers, 300+ graphic
 * designs, 150+ video graphics, 100+ motion graphics, 100+ media reports,
 * 50+ campaigns, 50+ events, 30+ strategic consultations. Send figures for any of
 * them and they are one entry each to restore.
 */

export interface Stat {
  /** Displayed value. String so '23.1M' and '+121.8K' are expressible. */
  value: string;
  label: I18nText;
}

/**
 * Results from the TTV engagement.
 *
 * SOURCE: TTV_YTD_Comprehensive_Report, 1 January – 21 October 2025 (timezone
 * Asia/Dubai). Totals recomputed from the per-platform figures rather than taken
 * from the report's summary tiles:
 *
 *   views       23,084,638 = Facebook 17,929,785 + TikTok 4,762,278 + YouTube 392,575
 *   videos           2,631 = Facebook 1,849 uploads + TikTok 373 + YouTube 409
 *   engagements  1,199,642 = Facebook 943,528 + TikTok 251,112 + YouTube 5,002
 *   followers     +121,823 = Facebook follower adds
 *
 * These are ONE client over TEN months, not all-time company totals, which is why
 * STATS_SOURCE below is rendered alongside them and is not optional. Presented
 * without that attribution they would be the same kind of unsupported claim item 12
 * is about.
 */
export const CLIENT_RESULTS: readonly Stat[] = [
  {
    value: '23.1M',
    label: { ar: 'مشاهدة', en: 'Views generated', fr: 'Vues générées' },
  },
  {
    value: '2,631',
    label: { ar: 'فيديو مُنتَج', en: 'Videos produced', fr: 'Vidéos produites' },
  },
  {
    value: '1.2M',
    label: { ar: 'تفاعل', en: 'Engagements', fr: 'Engagements' },
  },
  {
    value: '+121.8K',
    label: { ar: 'متابع جديد', en: 'New followers', fr: 'Nouveaux abonnés' },
  },
];

/** Attribution for CLIENT_RESULTS. Must be displayed with them. */
export const STATS_SOURCE: I18nText = {
  ar: 'نتائج قناة TTV — يناير إلى أكتوبر 2025',
  en: 'TTV channel results — January to October 2025',
  fr: 'Résultats de la chaîne TTV — janvier à octobre 2025',
};

/**
 * Company facts.
 *
 * SOURCE (years): the client states AVAGH MEDIA was established at the end of 2023,
 * so the site's previous '10+ years' was wrong — remarks doc item 11.
 * SOURCE (team): TEAM_SIZE, derived from the roster in team.data.ts, currently 14.
 */
export const YEARS_ACTIVE = '3+';
