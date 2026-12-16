'use client';

import Link from 'next/link';
import { c, MAX_W } from '@/lib/design';
import type { Locale } from '@/lib/tutorials';

/**
 * Persistent public legal & company footer for docs.risev.app.
 * Clearly presents Risev's operating legal entity (NIXTY DIGITAL, SSM Malaysia),
 * contact channels, and public About / Privacy Policy links without requiring login.
 */
export function SiteFooter({ locale }: { locale: Locale }) {
  const t = (en: string, ms: string) => (locale === 'ms' ? ms : en);
  const prefix = locale === 'ms' ? '/ms' : '';

  return (
    <footer
      style={{
        background: c.surface,
        borderTop: `1px solid ${c.border}`,
        marginTop: 40,
      }}
    >
      <div
        style={{
          maxWidth: MAX_W,
          margin: '0 auto',
          padding: '28px 16px 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: c.ink,
                }}
              >
                risev
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: c.amberInk,
                  background: c.amberSoft,
                  border: `1px solid ${c.amberBorder}`,
                  borderRadius: 999,
                  padding: '2px 9px',
                }}
              >
                NIXTY DIGITAL
              </span>
            </div>
            <p
              style={{
                margin: '8px 0 0',
                fontSize: 13,
                color: c.body,
                lineHeight: 1.55,
              }}
            >
              {t(
                'Risev is an NFC & QR loyalty card, cloud POS, staff payroll, and online booking platform built for Malaysian F&B, barbershops, spas, and retail merchants.',
                'Risev ialah platform kad kesetiaan NFC & QR, POS awan, pengurusan gaji staf, dan tempahan dalam talian untuk kedai F&B, kedai gunting rambut, spa, dan peruncit di Malaysia.'
              )}
            </p>
            <p style={{ margin: '8px 0 0', fontSize: 12, color: c.muted, lineHeight: 1.5 }}>
              {t(
                'Operated by NIXTY DIGITAL · SSM Registration No. 202603217757 (003880191-P) · Malaysia',
                'Dikendalikan oleh NIXTY DIGITAL · No. Pendaftaran SSM 202603217757 (003880191-P) · Malaysia'
              )}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 28,
              fontSize: 13,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: c.ink, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                {t('Company', 'Syarikat')}
              </div>
              <Link href={`${prefix}/about`} style={{ color: c.body, textDecoration: 'none', fontWeight: 600 }}>
                {t('About Risev & NIXTY DIGITAL', 'Tentang Risev & NIXTY DIGITAL')}
              </Link>
              <Link href={`${prefix}/privacy`} style={{ color: c.body, textDecoration: 'none', fontWeight: 600 }}>
                {t('Privacy Policy & Terms', 'Dasar Privasi & Terma')}
              </Link>
              <Link href={`${prefix}/docs`} style={{ color: c.body, textDecoration: 'none', fontWeight: 600 }}>
                {t('Merchant Help Centre', 'Pusat Bantuan Peniaga')}
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: c.ink, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                {t('Contact', 'Hubungi Kami')}
              </div>
              <a
                href="mailto:risevapp@gmail.com"
                style={{ color: c.body, textDecoration: 'none', fontWeight: 600 }}
              >
                risevapp@gmail.com
              </a>
              <a
                href="https://wa.me/60104648598"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: c.body, textDecoration: 'none', fontWeight: 600 }}
              >
                WhatsApp: +60 10-464 8598
              </a>
              <a
                href="https://www.tiktok.com/@risev.loyalty"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: c.body, textDecoration: 'none', fontWeight: 600 }}
              >
                TikTok: @risev.loyalty
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: `1px solid ${c.borderSoft}`,
            paddingTop: 14,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            fontSize: 12,
            color: c.muted,
          }}
        >
          <span>© {new Date().getFullYear()} NIXTY DIGITAL (003880191-P). All rights reserved.</span>
          <a
            href="https://www.risev.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: c.ink, fontWeight: 700, textDecoration: 'none' }}
          >
            {t('Open Risev Merchant App →', 'Buka Aplikasi Peniaga Risev →')}
          </a>
        </div>
      </div>
    </footer>
  );
}
