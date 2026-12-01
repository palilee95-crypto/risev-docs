'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { c, MAX_W } from '@/lib/design';
import type { Locale } from '@/lib/tutorials';
import { buildSupportUrl } from '@/lib/playbooks';

/**
 * Persistent Risev Help Centre header.
 *
 * Includes:
 *   - Optional Back button -> Help Centre home
 *   - `risev | Help Centre` (or `Pusat Bantuan`) wordmark
 *   - BM / EN segmented language switcher (preserving current route)
 *   - Persistent WhatsApp Help pill (`wa.me/60104648598`), optionally prefilled
 *     with the current guide title so support knows what the merchant is reading.
 */
export function SiteHeader({
  locale,
  showBack = false,
  showHelp = true,
  helpContextTitle,
}: {
  locale: Locale;
  showBack?: boolean;
  showHelp?: boolean;
  helpContextTitle?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  /** Swap the locale segment, keeping the rest of the path. */
  const switchTo = (next: Locale) => {
    const segs = pathname.split('/').filter(Boolean);
    if (segs[0] === 'ms' || segs[0] === 'en') segs.shift();
    if (next !== 'en') segs.unshift(next);
    router.push(`/${segs.join('/')}`);
  };

  const homeHref = locale === 'ms' ? '/ms/docs' : '/docs';
  const supportHref = buildSupportUrl(locale, helpContextTitle);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: c.surface,
        borderBottom: `1px solid ${c.border}`,
      }}
    >
      <div
        style={{
          maxWidth: MAX_W,
          margin: '0 auto',
          padding: '0 16px',
          height: 58,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        {showBack ? (
          <Link
            href={homeHref}
            aria-label={locale === 'ms' ? 'Kembali' : 'Back'}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              borderRadius: 999,
              background: c.tile,
              flexShrink: 0,
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={16} color={c.ink} />
          </Link>
        ) : null}

        <Link
          href={homeHref}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            flexShrink: 0,
            textDecoration: 'none',
          }}
        >
          <span
            style={{
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: c.ink,
              lineHeight: 1,
            }}
          >
            risev
          </span>
          <span style={{ width: 1, height: 18, background: c.border, flexShrink: 0 }} />
          <span
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: c.ink,
              whiteSpace: 'nowrap',
            }}
          >
            {locale === 'ms' ? 'Pusat Bantuan' : 'Help Centre'}
          </span>
        </Link>

        <div style={{ flex: 1 }} />

        {/* BM / EN segmented toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            background: c.tile,
            borderRadius: 999,
            padding: 3,
            gap: 2,
            flexShrink: 0,
          }}
        >
          {(['ms', 'en'] as const).map((code) => {
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => switchTo(code)}
                aria-pressed={active}
                style={{
                  border: 'none',
                  cursor: active ? 'default' : 'pointer',
                  borderRadius: 999,
                  padding: '5px 10px',
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  background: active ? c.surface : 'transparent',
                  color: active ? c.ink : c.muted,
                  boxShadow: active ? '0 1px 2px rgba(15,23,42,0.10)' : 'none',
                  fontFamily: 'inherit',
                }}
              >
                {code === 'ms' ? 'BM' : 'EN'}
              </button>
            );
          })}
        </div>

        {showHelp ? (
          <a
            href={supportHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={locale === 'ms' ? 'Bantuan WhatsApp' : 'WhatsApp Help'}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] text-white no-underline shrink-0 h-8 px-2.5 sm:px-3.5 text-xs font-extrabold shadow-xs"
          >
            <MessageCircle size={15} color="#FFFFFF" strokeWidth={2.4} />
            <span className={showBack ? 'hidden sm:inline' : 'inline'}>
              {locale === 'ms' ? 'WhatsApp' : 'WhatsApp'}
            </span>
          </a>
        ) : null}
      </div>
    </header>
  );
}
