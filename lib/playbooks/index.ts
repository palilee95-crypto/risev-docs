import type { Locale } from '@/lib/tutorials';
import type { Playbook, PlaybookTopic } from './types';
import { gettingStartedSetup } from './getting-started-setup';
import { loyaltyCardsAndRewards } from './loyalty-cards-and-rewards';
import { catalogueMenuAndStock } from './catalogue-menu-and-stock';
import { dailyCounterAndPos } from './daily-counter-and-pos';
import { staffPayrollAndCommission } from './staff-payroll-and-commission';
import { onlineBookingsGuide } from './online-bookings-guide';
import { googleReviewsAndMarketing } from './google-reviews-and-marketing';
import { branchesQuotaAndPro } from './branches-quota-and-pro';
import { staffCommissionBarbershop } from './staff-commission-barbershop';
import { bookingPaymentQrAndDeposits } from './booking-payment-qr-and-deposits';
import { freeVsProBenefits } from './free-vs-pro-benefits';
import { cogsProfitAndSalesReports } from './cogs-profit-and-sales-reports';
import { customersAndReports } from './customers-and-reports';
import { kitchenDisplayKds } from './kitchen-display-kds';

export * from './types';

/** Core Day-1-to-Pro numbered merchant handbook (Guides 01–08). */
export const JOURNEY_PLAYBOOKS: Playbook[] = [
  gettingStartedSetup,
  loyaltyCardsAndRewards,
  catalogueMenuAndStock,
  dailyCounterAndPos,
  staffPayrollAndCommission,
  onlineBookingsGuide,
  googleReviewsAndMarketing,
  branchesQuotaAndPro,
];

/** Industry-specific specialty editions. */
export const BONUS_PLAYBOOKS: Playbook[] = [
  kitchenDisplayKds,
  customersAndReports,
  cogsProfitAndSalesReports,
  freeVsProBenefits,
  bookingPaymentQrAndDeposits,
  staffCommissionBarbershop,
];

/** Full playbook registry used for static route generation, search, and PDF builds. */
export const PLAYBOOKS: Playbook[] = [...JOURNEY_PLAYBOOKS, ...BONUS_PLAYBOOKS];

export const PLAYBOOK_TOPICS: {
  id: PlaybookTopic | 'all';
  label: Record<Locale, string>;
}[] = [
  { id: 'all', label: { en: 'All Guides', ms: 'Semua Panduan' } },
  { id: 'getting-started', label: { en: 'Start Here', ms: 'Mula Di Sini' } },
  { id: 'rewards', label: { en: 'Loyalty & Rewards', ms: 'Kesetiaan & Ganjaran' } },
  { id: 'counter-pos', label: { en: 'Catalogue & Counter', ms: 'Katalog & Kaunter' } },
  { id: 'staff-payroll', label: { en: 'Staff & Slip Gaji', ms: 'Staf & Slip Gaji' } },
  { id: 'bookings', label: { en: 'Bookings', ms: 'Tempahan' } },
  { id: 'growth', label: { en: 'Growth & Branches', ms: 'Pertumbuhan & Cawangan' } },
];

export function getPlaybook(slug: string): Playbook | undefined {
  return PLAYBOOKS.find((p) => p.slug === slug);
}

export function getNextJourneyPlaybook(current: Playbook): Playbook | undefined {
  if (!current.order) return undefined;
  return JOURNEY_PLAYBOOKS.find((p) => p.order === current.order! + 1);
}

export function getRelatedPlaybooks(currentSlug: string): Playbook[] {
  const current = getPlaybook(currentSlug);
  const next = current ? getNextJourneyPlaybook(current) : undefined;
  return PLAYBOOKS.filter((p) => p.slug !== currentSlug && p.slug !== next?.slug).slice(0, 3);
}

export function matchesPlaybookQuery(playbook: Playbook, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const haystacks = [
    playbook.slug,
    playbook.order ? `guide ${String(playbook.order).padStart(2, '0')}` : '',
    playbook.order ? `panduan ${String(playbook.order).padStart(2, '0')}` : '',
    playbook.title.en,
    playbook.title.ms,
    playbook.summary.en,
    playbook.summary.ms,
    playbook.edition?.en || '',
    playbook.edition?.ms || '',
    ...playbook.keywords,
    ...playbook.steps.flatMap((s) => [s.title.en, s.title.ms, s.path?.en || '', s.path?.ms || '']),
    ...playbook.faqs.flatMap((f) => [f.question.en, f.question.ms]),
  ];
  return haystacks.some((item) => item.toLowerCase().includes(q));
}
