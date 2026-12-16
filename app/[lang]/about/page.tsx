import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { c, MAX_W } from '@/lib/design';
import type { Locale } from '@/lib/tutorials';

export const metadata = {
  title: 'About Risev & NIXTY DIGITAL | Risev Help Centre',
  description:
    'Company profile and product overview for Risev — an NFC/QR loyalty, cloud POS, and booking platform operated by NIXTY DIGITAL (SSM 202603217757 / 003880191-P) in Malaysia.',
};

const FEATURES = [
  {
    enTitle: 'Physical NFC & QR Counter Stands',
    msTitle: 'Stand NFC & QR Kaunter Fizikal',
    enBody:
      'Plug-and-play Risev Tap counter stands sold across Malaysia via TikTok Shop and direct merchant channels. Customers tap or scan to collect digital stamps with zero app download required.',
    msBody:
      'Stand kaunter Risev Tap sedia guna yang dijual di seluruh Malaysia melalui TikTok Shop dan saluran peniaga langsung. Pelanggan cuma sentuh atau imbas untuk kumpul setem digital tanpa perlu muat turun aplikasi.',
  },
  {
    enTitle: 'Digital Stamp Cards, Rewards & Vouchers',
    msTitle: 'Kad Setem Digital, Ganjaran & Baucar',
    enBody:
      'Staff-verified stamp collection, milestone rewards, birthday vouchers, and Google Review routing designed to bring walk-in customers back repeatedly.',
    msBody:
      'Kutipan setem disahkan staf, ganjaran pencapaian, baucar hari lahir, dan haluan Ulasan Google bagi menggalakkan pelanggan datang berulang kali.',
  },
  {
    enTitle: 'Cloud POS, Receipts & Shift Sales',
    msTitle: 'POS Awan, Resit & Jualan Syif',
    enBody:
      'Fast counter checkout supporting cash, DuitNow QR, split payments, Bluetooth ESC/POS receipt printers, COGS tracking, and daily shift reconciliation.',
    msBody:
      'Pembayaran kaunter pantas yang menyokong tunai, DuitNow QR, bayaran pisah, pencetak resit Bluetooth ESC/POS, rekod COGS, dan semakan syif harian.',
  },
  {
    enTitle: 'Online Booking, Staff Attendance & Payroll',
    msTitle: 'Tempahan Dalam Talian, Kehadiran & Gaji Staf',
    enBody:
      'Dedicated booking storefront for barbershops, spas, and service outlets, paired with staff clock-in, leave management, commission rules, and downloadable Malaysian payslips.',
    msBody:
      'Laman tempahan khas untuk kedai gunting rambut, spa, dan premis servis, dilengkapi rekod kehadiran staf, pengurusan cuti, komisen, serta slip gaji Malaysia.',
  },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === 'ms' ? 'ms' : 'en';
  const t = (en: string, ms: string) => (locale === 'ms' ? ms : en);
  const prefix = locale === 'ms' ? '/ms' : '';

  return (
    <div style={{ background: c.page, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteHeader locale={locale} showBack showHelp />

      <main style={{ maxWidth: MAX_W, width: '100%', margin: '0 auto', padding: '28px 16px 32px', flex: 1 }}>
        {/* Hero */}
        <section
          style={{
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '28px 24px',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              background: c.amber,
              color: c.ink,
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '0.07em',
              padding: '4px 10px',
              borderRadius: 4,
            }}
          >
            {t('COMPANY & PRODUCT OVERVIEW', 'PROFIL SYARIKAT & PRODUK')}
          </span>

          <h1
            style={{
              margin: '12px 0 0',
              fontSize: 'clamp(24px, 4vw, 32px)',
              lineHeight: 1.16,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: c.ink,
            }}
          >
            {t('About Risev & NIXTY DIGITAL', 'Tentang Risev & NIXTY DIGITAL')}
          </h1>

          <p style={{ margin: '10px 0 0', fontSize: 15, color: c.body, lineHeight: 1.65, maxWidth: 760 }}>
            {t(
              'Risev is a Malaysian retail technology platform developed and operated by NIXTY DIGITAL. We combine physical NFC/QR counter stands with cloud software so independent cafes, restaurants, barbershops, spas, and retail stores can run modern loyalty programs, POS billing, online bookings, and staff operations from any phone or tablet.',
              'Risev ialah platform teknologi peruncitan Malaysia yang dibangunkan dan dikendalikan oleh NIXTY DIGITAL. Kami menggabungkan stand kaunter NFC/QR fizikal bersama perisian awan supaya kafe, restoran, kedai gunting rambut, spa, dan kedai runcit dapat mengurus program kesetiaan moden, bil POS, tempahan dalam talian, serta operasi staf daripada telefon atau tablet.'
            )}
          </p>
        </section>

        {/* Product Suite Grid */}
        <section style={{ marginTop: 22 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: c.ink }}>
            {t('What Risev Provides', 'Apa yang Disediakan oleh Risev')}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 14,
            }}
          >
            {FEATURES.map((f) => (
              <div
                key={f.enTitle}
                style={{
                  background: c.surface,
                  border: `1px solid ${c.border}`,
                  borderRadius: 16,
                  padding: '18px 20px',
                }}
              >
                <div style={{ fontSize: 15.5, fontWeight: 800, color: c.ink }}>
                  {t(f.enTitle, f.msTitle)}
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 13.5, color: c.body, lineHeight: 1.6 }}>
                  {t(f.enBody, f.msBody)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Registered Business Information */}
        <section
          style={{
            marginTop: 22,
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '22px 24px',
          }}
        >
          <h2 style={{ margin: '0 0 14px', fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em', color: c.ink }}>
            {t('Registered Company Details', 'Maklumat Pendaftaran Syarikat')}
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
              fontSize: 13.5,
            }}
          >
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>
                {t('Legal Entity Name', 'Nama Entiti Berdaftar')}
              </div>
              <div style={{ fontWeight: 800, color: c.ink, marginTop: 3 }}>NIXTY DIGITAL</div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>
                {t('SSM Registration Number', 'No. Pendaftaran SSM')}
              </div>
              <div style={{ fontWeight: 700, color: c.ink, marginTop: 3 }}>202603217757 (003880191-P)</div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>
                {t('Country of Operation', 'Negara Operasi')}
              </div>
              <div style={{ fontWeight: 700, color: c.ink, marginTop: 3 }}>Malaysia</div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>
                {t('Official Contact Email', 'E-mel Rasmi')}
              </div>
              <div style={{ fontWeight: 700, color: c.ink, marginTop: 3 }}>
                <a href="mailto:risevapp@gmail.com" style={{ color: c.ink, textDecoration: 'none' }}>
                  risevapp@gmail.com
                </a>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>
                {t('Support WhatsApp', 'WhatsApp Sokongan')}
              </div>
              <div style={{ fontWeight: 700, color: c.ink, marginTop: 3 }}>+60 10-464 8598</div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>
                {t('Official Channels', 'Saluran Rasmi')}
              </div>
              <div style={{ fontWeight: 700, color: c.ink, marginTop: 3 }}>
                risev.app · @risev.loyalty
              </div>
            </div>
          </div>

          <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${c.borderSoft}`, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link
              href={`${prefix}/docs`}
              style={{
                background: c.amber,
                color: c.ink,
                fontWeight: 800,
                fontSize: 13,
                padding: '9px 16px',
                borderRadius: 999,
                textDecoration: 'none',
              }}
            >
              {t('Browse Merchant Guides', 'Lihat Panduan Peniaga')}
            </Link>
            <Link
              href={`${prefix}/privacy`}
              style={{
                background: c.tile,
                color: c.ink,
                fontWeight: 700,
                fontSize: 13,
                padding: '9px 16px',
                borderRadius: 999,
                textDecoration: 'none',
              }}
            >
              {t('Read Privacy Policy & Terms', 'Baca Dasar Privasi & Terma')}
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
