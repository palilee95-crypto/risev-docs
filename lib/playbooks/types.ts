import type { Locale } from '@/lib/tutorials';

export type PlaybookTopic =
  | 'getting-started'
  | 'counter-pos'
  | 'staff-payroll'
  | 'rewards'
  | 'bookings'
  | 'growth';

export interface PlaybookFigure {
  /** Image path relative to `/public`, e.g. `/guides/staff-commission-barbershop/en/01_role_editor.png`. */
  src: Record<Locale, string>;
  figureNo: string;
  /** Set true for wide landscape screenshots (e.g. Excel dashboards) so they span full width without the 270px mobile cap. */
  wide?: boolean;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
}

export interface PlaybookTable {
  title?: Record<Locale, string>;
  subtitle?: Record<Locale, string>;
  /** Set true for non-numeric prose reference tables (left-aligns all columns, bolds column 0 instead of last column). */
  textColumns?: boolean;
  headers: Record<Locale, string[]>;
  rows: Record<Locale, { cells: string[]; highlightLast?: boolean; boldRow?: boolean }[]>;
}

export interface PlaybookOptionCard {
  badge: Record<Locale, string>;
  popular?: boolean;
  title: Record<Locale, string>;
  lead: Record<Locale, string>;
  body: Record<Locale, string>;
  example: Record<Locale, string>;
}

export interface PlaybookCallout {
  kind: 'tip' | 'warning' | 'example';
  title: Record<Locale, string>;
  body: Record<Locale, string>;
}

export interface PlaybookSettlementExample {
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  monthBadge: string | Record<Locale, string>;
  rows: Record<Locale, { label: string; amount: string; negative?: boolean }[]>;
  totalLabel: Record<Locale, string>;
  totalAmount: string;
}

export interface PlaybookStep {
  number: string;
  title: Record<Locale, string>;
  duration: Record<Locale, string>;
  path?: Record<Locale, string>;
  intro?: Record<Locale, string>;
  instructions: Record<Locale, string[]>;
  notes?: Record<Locale, { lead: string; text: string }[]>;
  figures?: PlaybookFigure[];
  optionCards?: PlaybookOptionCard[];
  table?: PlaybookTable;
  callout?: PlaybookCallout;
  settlement?: PlaybookSettlementExample;
}

export interface PlaybookChecklistGroup {
  heading: Record<Locale, string>;
  items: Record<Locale, string[]>;
}

export interface PlaybookFaq {
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export interface PlaybookGlossaryItem {
  term: Record<Locale, string>;
  definition: Record<Locale, string>;
}

export interface PlaybookCheatSheet {
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  steps: Record<Locale, { badge: string; title: string; detail: string }[]>;
}

export interface Playbook {
  /** 1..8 for the core Day-1-to-Pro merchant journey; omitted for specialty bonus editions. */
  order?: number;
  slug: string;
  topic: PlaybookTopic;
  /** Optional industry tag such as "Barbershop Edition" or "Hotel & Court Edition". */
  edition?: Record<Locale, string>;
  /** Optional "Next Update" preview banner shown on the hub card, guide hero, and PDF. */
  nextUpdateBanner?: Record<Locale, { badge: string; title: string; body: string }>;
  kicker: Record<Locale, string>;
  badge: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  readTime: Record<Locale, string>;
  /** Lucide icon name rendered by TutorialIcon. */
  icon: string;
  /** Optional linked TikTok tutorial slug from `lib/tutorials.ts`. */
  relatedVideoSlug?: string;
  /** Extra search terms across EN & BM (e.g., "double tap", "gaji", "komisen", "kwsp"). */
  keywords: string[];
  overview: {
    stepNo: string;
    label: Record<Locale, string>;
    detail: Record<Locale, string>;
  }[];
  steps: PlaybookStep[];
  /** Optional printable quick-reference box (e.g. Staff Counter Cheat Sheet in Guide 04). */
  cheatSheet?: PlaybookCheatSheet;
  checklistTitle: Record<Locale, string>;
  checklists: PlaybookChecklistGroup[];
  faqs: PlaybookFaq[];
  glossary: PlaybookGlossaryItem[];
  pdfFileName: Record<Locale, string>;
}

export const WHATSAPP_SUPPORT_NUMBER = '60104648598';

export function buildSupportUrl(locale: Locale, contextTitle?: string): string {
  const text = contextTitle
    ? locale === 'ms'
      ? `Hi Risev Support, saya perlukan bantuan mengenai panduan: ${contextTitle}`
      : `Hi Risev Support, I need help with the guide: ${contextTitle}`
    : locale === 'ms'
      ? 'Hi Risev Support, saya perlukan bantuan untuk akaun kedai saya.'
      : 'Hi Risev Support, I need help with my merchant account.';
  return `https://wa.me/${WHATSAPP_SUPPORT_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppShareUrl(locale: Locale, title: string, path: string): string {
  const fullUrl = `https://docs.risev.app${path}`;
  const text =
    locale === 'ms'
      ? `Panduan Risev — ${title}\n${fullUrl}`
      : `Risev Guide — ${title}\n${fullUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
