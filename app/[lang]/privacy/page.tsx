import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { c, MAX_W } from '@/lib/design';
import type { Locale } from '@/lib/tutorials';

export const metadata = {
  title: 'Privacy Policy & Terms | Risev by NIXTY DIGITAL',
  description:
    'Privacy Policy, PDPA Malaysia notice, and Terms of Service for Risev, operated by NIXTY DIGITAL (SSM 202603217757 / 003880191-P).',
};

export default async function PrivacyPage({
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
        <article
          style={{
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '28px 24px',
            color: c.body,
            fontSize: 14.5,
            lineHeight: 1.7,
          }}
        >
          <span
            style={{
              display: 'inline-block',
              background: c.amberSoft,
              color: c.amberInk,
              border: `1px solid ${c.amberBorder}`,
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '0.07em',
              padding: '4px 10px',
              borderRadius: 4,
            }}
          >
            {t('LEGAL & PRIVACY · PDPA MALAYSIA', 'UNDANG-UNDANG & PRIVASI · PDPA MALAYSIA')}
          </span>

          <h1
            style={{
              margin: '12px 0 6px',
              fontSize: 'clamp(24px, 4vw, 30px)',
              lineHeight: 1.2,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: c.ink,
            }}
          >
            {t('Privacy Policy & Terms of Service', 'Dasar Privasi & Terma Perkhidmatan')}
          </h1>

          <p style={{ margin: '0 0 20px', fontSize: 12.5, color: c.muted }}>
            {t(
              'Effective Date: 16 December 2026 · Data Controller: NIXTY DIGITAL (SSM 202603217757 / 003880191-P), Malaysia',
              'Tarikh Kuat Kuasa: 16 Disember 2026 · Pengawal Data: NIXTY DIGITAL (SSM 202603217757 / 003880191-P), Malaysia'
            )}
          </p>

          <h2 style={{ color: c.ink, fontSize: 17.5, fontWeight: 800, marginTop: 22 }}>
            {t('1. Who We Are', '1. Siapa Kami')}
          </h2>
          <p>
            {t(
              'Risev (accessible at risev.app and docs.risev.app) is a software and hardware platform operated by NIXTY DIGITAL, a registered Malaysian business (SSM Reg. No. 202603217757 / 003880191-P). This policy explains how we collect, use, store, and safeguard personal and business data in accordance with the Personal Data Protection Act 2010 (PDPA) of Malaysia.',
              'Risev (diakses melalui risev.app dan docs.risev.app) ialah platform perisian dan perkakasan yang dikendalikan oleh NIXTY DIGITAL, perniagaan berdaftar di Malaysia (No. Pendaftaran SSM 202603217757 / 003880191-P). Dasar ini menerangkan cara kami mengumpul, mengguna, menyimpan, dan melindungi data peribadi serta perniagaan selaras dengan Akta Perlindungan Data Peribadi 2010 (PDPA) Malaysia.'
            )}
          </p>

          <h2 style={{ color: c.ink, fontSize: 17.5, fontWeight: 800, marginTop: 22 }}>
            {t('2. Information We Collect', '2. Maklumat yang Kami Kumpul')}
          </h2>
          <ul style={{ paddingLeft: 20, margin: '8px 0' }}>
            <li>
              {t(
                'Merchant account data: store name, owner name, phone number, email address, menu/service catalogue, staff records, and POS transaction history.',
                'Data akaun peniaga: nama kedai, nama pemilik, nombor telefon, alamat e-mel, katalog menu/servis, rekod staf, dan rekod transaksi POS.'
              )}
            </li>
            <li>
              {t(
                'Customer loyalty & booking data: phone number, display name, stamp card balances, reward vouchers, and service booking appointments.',
                'Data kesetiaan & tempahan pelanggan: nombor telefon, nama paparan, baki kad setem, baucar ganjaran, dan rekod tempahan servis.'
              )}
            </li>
            <li>
              {t(
                'First-party internal marketing analytics: NIXTY DIGITAL connects its own owned TikTok Business Center, TikTok Shop, and official TikTok account (@risev.loyalty) strictly for internal company reporting (GMV Max campaign performance, ad spend reconciliation for LHDN accounting, and organic content metrics). We do not sell, broker, or expose TikTok API data to third parties.',
                'Analitik pemasaran dalaman pihak pertama: NIXTY DIGITAL menyambungkan TikTok Business Center, TikTok Shop, dan akaun rasmi TikTok (@risev.loyalty) milik sendiri semata-mata untuk pelaporan dalaman syarikat (prestasi kempen GMV Max, penyelarasan perbelanjaan iklan untuk perakaunan LHDN, dan metrik kandungan organik). Kami tidak menjual atau mendedahkan data API TikTok kepada pihak ketiga.'
              )}
            </li>
          </ul>

          <h2 style={{ color: c.ink, fontSize: 17.5, fontWeight: 800, marginTop: 22 }}>
            {t('3. How We Use & Protect Data', '3. Cara Kami Mengguna & Melindungi Data')}
          </h2>
          <p>
            {t(
              'Data is used strictly to deliver merchant loyalty, POS, booking, and support services, issue digital receipts, and maintain statutory business accounting records. All API traffic is encrypted via HTTPS/TLS, administrative endpoints are restricted to authenticated superuser accounts, and database backups are encrypted at rest.',
              'Data digunakan semata-mata untuk menyampaikan perkhidmatan kesetiaan peniaga, POS, tempahan, sokongan, pengeluaran resit digital, serta mengekalkan rekod perakaunan perniagaan berkanun. Semua trafik API disulitkan melalui HTTPS/TLS, laluan pentadbiran dihadkan kepada akaun pentadbir yang disahkan, dan salinan sandaran pangkalan data disulitkan.'
            )}
          </p>

          <h2 style={{ color: c.ink, fontSize: 17.5, fontWeight: 800, marginTop: 22 }}>
            {t('4. Data Retention, Access & Deletion Requests', '4. Tempoh Simpanan, Akses & Permintaan Padam Data')}
          </h2>
          <p>
            {t(
              'Merchants and customers may request access to, correction of, or deletion of their personal data at any time by emailing risevapp@gmail.com or messaging our official support WhatsApp at +60 10-464 8598. Financial and tax records are retained for 7 years as required under the Malaysian Income Tax Act 1967 (LHDN).',
              'Peniaga dan pelanggan boleh memohon akses, pembetulan, atau pemadaman data peribadi mereka pada bila-bila masa melalui e-mel risevapp@gmail.com atau WhatsApp sokongan rasmi di +60 10-464 8598. Rekod kewangan dan cukai disimpan selama 7 tahun seperti yang diwajibkan di bawah Akta Cukai Pendapatan 1967 (LHDN).'
            )}
          </p>

          <h2 style={{ color: c.ink, fontSize: 17.5, fontWeight: 800, marginTop: 22 }}>
            {t('5. Contact Information', '5. Maklumat Perhubungan')}
          </h2>
          <p style={{ marginBottom: 0 }}>
            <strong>NIXTY DIGITAL</strong> · SSM Reg. No. 202603217757 (003880191-P) · Malaysia
            <br />
            Email: <a href="mailto:risevapp@gmail.com" style={{ color: c.ink, fontWeight: 700 }}>risevapp@gmail.com</a> · WhatsApp: +60 10-464 8598
          </p>

          <div style={{ marginTop: 20, paddingTop: 14, borderTop: `1px solid ${c.borderSoft}` }}>
            <Link
              href={`${prefix}/about`}
              style={{ color: c.ink, fontWeight: 700, fontSize: 13.5, textDecoration: 'none' }}
            >
              ← {t('Back to About Risev & NIXTY DIGITAL', 'Kembali ke Tentang Risev & NIXTY DIGITAL')}
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
