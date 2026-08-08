import { I18nText } from './i18n';

export type DepartmentId = 'leadership' | 'editorial' | 'marketing' | 'technical';

export interface Department {
  id: DepartmentId;
  title: I18nText;
}

/**
 * One team member (client remark 5: name, role, and a small rounded photo).
 *
 * Dropped from the previous shape:
 *  - `gender`: its only consumer was an unreachable icon branch (the guard tested
 *    whether a generated file path contained the substring "female", which it
 *    never could).
 *  - `socials`, `bio`, `skills`: declared but never populated and never rendered.
 *
 * `position` is I18nText; `name` is not, because names are proper nouns.
 */
export interface TeamMember {
  id: number;
  /** Proper noun — never translated. */
  name: string;
  position: I18nText;
  department: DepartmentId;
  /** Renders larger, with the leadership badge. */
  isFeatured?: boolean;
  /**
   * Explicit photo path. When omitted it is derived as
   * `/assets/images/team/<slugified name>.jpg`. Set this when the file on disk
   * does not match the person's name.
   */
  photo?: string;
}
