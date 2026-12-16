'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  Search,
  ChevronRight,
  ChevronDown,
  PlayCircle,
  MessageCircle,
  ArrowRight,
  FileDown,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { TutorialIcon } from '@/components/tutorial-icon';
import { c, MAX_W } from '@/lib/design';
import { TUTORIALS, type Locale } from '@/lib/tutorials';
import {
  JOURNEY_PLAYBOOKS,
  BONUS_PLAYBOOKS,
  PLAYBOOK_TOPICS,
  type Playbook,
  type PlaybookTopic,
  buildSupportUrl,
  matchesPlaybookQuery,
} from '@/lib/playbooks';

const QUICK_SEARCH_CHIPS: Record<Locale, string[]> = {
  en: ['NFC Stand', 'Loyalty Card', 'POS', 'Slip Gaji', 'Booking', 'Google Review'],
  ms: ['Stand NFC', 'Kad Setem', 'POS', 'Slip Gaji', 'Tempahan', 'Ulasan Google'],
};

export function HomeView({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<PlaybookTopic | 'all'>('all');
  const [videosOpenOverride, setVideosOpenOverride] = useState<boolean | null>(null);

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setVideosOpenOverride(null);
  };

  const t = (en: string, ms: string) => (locale === 'ms' ? ms : en);
  const prefix = locale === 'ms' ? '/ms' : '';
  const supportUrl = buildSupportUrl(locale);

  const filteredJourney = useMemo(() => {
    return JOURNEY_PLAYBOOKS.filter((pb) => {
      if (topic !== 'all' && pb.topic !== topic) return false;
      return matchesPlaybookQuery(pb, query);
    });
  }, [query, topic]);

  const filteredBonus = useMemo(() => {
    return BONUS_PLAYBOOKS.filter((pb) => {
      if (topic !== 'all' && pb.topic !== topic) return false;
      return matchesPlaybookQuery(pb, query);
    });
  }, [query, topic]);

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TUTORIALS;
    return TUTORIALS.filter(
      (item) =>
        item.title.en.toLowerCase().includes(q) ||
        item.title.ms.toLowerCase().includes(q) ||
        item.subtitle.en.toLowerCase().includes(q) ||
        item.subtitle.ms.toLowerCase().includes(q) ||
        String(item.step) === q
    );
  }, [query]);

  const totalMatchingGuides = filteredJourney.length + filteredBonus.length;
  const autoExpandVideos = query.trim().length > 0 && filteredVideos.length > 0;
  const showVideosExpanded = videosOpenOverride ?? autoExpandVideos;

  return (
    <div style={{ background: c.page, minHeight: '100vh' }}>
      <SiteHeader locale={locale} showHelp />

      <main style={{ maxWidth: MAX_W, margin: '0 auto', padding: '24px 16px 56px' }}>
        {/* Hero & Search */}
        <div
          style={{
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '24px 22px',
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
            {t('MERCHANT HANDBOOK · 01–08 VISUAL GUIDES · PDF READY', 'BUKU PANDUAN PENIAGA · PANDUAN 01–08 · PDF SEDIA')}
          </span>

          <h1
            style={{
              margin: '12px 0 0',
              fontSize: 'clamp(26px, 4vw, 34px)',
              lineHeight: 1.14,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              color: c.ink,
            }}
          >
            {t('Everything you need to run your shop on Risev', 'Semua yang anda perlukan untuk urus kedai di Risev')}
          </h1>
          <p style={{ margin: '7px 0 0', fontSize: 14.5, color: c.muted, fontWeight: 500, maxWidth: 660, lineHeight: 1.55 }}>
            {t(
              'New to Risev? Start at Guide 01 and follow step-by-step screenshots — or download any A4 PDF to print for your counter and share with staff.',
              'Baru menggunakan Risev? Mula dari Panduan 01 dengan tangkapan skrin langkah demi langkah — atau muat turun PDF A4 untuk dicetak di kaunter dan dikongsi kepada staf.'
            )}
          </p>

          {/* Search input */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginTop: 18,
              background: c.page,
              border: `1.5px solid ${c.border}`,
              borderRadius: 14,
              padding: '0 14px',
              height: 50,
              maxWidth: 680,
            }}
          >
            <Search size={18} color={c.faint} />
            <input
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={t(
                'Search any topic (e.g. stand setup, stamps, POS, slip gaji, booking, quota)...',
                'Cari topik (cth. sambung stand, setem, POS, slip gaji, tempahan, kuota)...'
              )}
              aria-label={t('Search guides', 'Cari panduan')}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: 14.5,
                color: c.ink,
                fontFamily: 'inherit',
                minWidth: 0,
              }}
            />
            {query ? (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                style={{
                  border: 'none',
                  background: c.tile,
                  color: c.ink,
                  borderRadius: 999,
                  padding: '4px 10px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {t('Clear', 'Padam')}
              </button>
            ) : null}
          </label>

          {/* Popular quick search chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 7, marginTop: 12 }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: c.muted }}>
              {t('Popular:', 'Popular:')}
            </span>
            {QUICK_SEARCH_CHIPS[locale].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleQueryChange(chip)}
                style={{
                  border: `1px solid ${c.border}`,
                  background: c.surface,
                  color: c.ink,
                  borderRadius: 999,
                  padding: '4px 11px',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Complete Merchant Handbook (Guides 01–08) */}
        <section style={{ marginTop: 28 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: c.ink,
                }}
              >
                {t('Merchant Handbook (Day 1 to Pro)', 'Buku Panduan Peniaga (Hari 1 hingga Mahir)')}
              </h2>
              <p style={{ margin: '3px 0 0', fontSize: 13.5, color: c.muted }}>
                {t(
                  'Follow in order from 01 to 08, or jump straight to the topic you need today.',
                  'Ikuti mengikut urutan 01 hingga 08, atau terus ke topik yang anda perlukan hari ini.'
                )}
              </p>
            </div>
            <span style={{ fontSize: 13, color: c.muted, fontWeight: 700 }}>
              {t(`${totalMatchingGuides} guides`, `${totalMatchingGuides} panduan`)}
            </span>
          </div>

          {/* Topic Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {PLAYBOOK_TOPICS.map((item) => {
              const active = topic === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTopic(item.id)}
                  aria-pressed={active}
                  style={{
                    border: `1px solid ${active ? c.ink : c.border}`,
                    background: active ? c.ink : c.surface,
                    color: active ? '#FFFFFF' : c.ink,
                    borderRadius: 999,
                    padding: '7px 14px',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {item.label[locale]}
                </button>
              );
            })}
          </div>

          {totalMatchingGuides === 0 ? (
            <div
              style={{
                background: c.surface,
                border: `1px solid ${c.border}`,
                borderRadius: 16,
                padding: 28,
                textAlign: 'center',
                fontSize: 14,
                color: c.muted,
              }}
            >
              {t('No guides match that search.', 'Tiada panduan sepadan dengan carian itu.')}
            </div>
          ) : (
            <>
              {filteredJourney.length > 0 ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 14,
                  }}
                >
                  {filteredJourney.map((pb) => (
                    <PlaybookCard key={pb.slug} pb={pb} locale={locale} prefix={prefix} />
                  ))}
                </div>
              ) : null}

              {/* Specialty Editions Strip (e.g. Barbershop Edition) */}
              {filteredBonus.length > 0 ? (
                <div style={{ marginTop: filteredJourney.length > 0 ? 22 : 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      marginBottom: 10,
                    }}
                  >
                    <Sparkles size={15} color={c.amberInk} />
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: '-0.015em',
                        color: c.ink,
                      }}
                    >
                      {t('Specialty Editions', 'Edisi Khas Industri')}
                    </h3>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                      gap: 14,
                    }}
                  >
                    {filteredBonus.map((pb) => (
                      <PlaybookCard key={pb.slug} pb={pb} locale={locale} prefix={prefix} isSpecialty />
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          )}
        </section>

        {/* Collapsed-by-default Quick Video Demos (archived legacy TikTok demos) */}
        <section style={{ marginTop: 28 }}>
          <div
            style={{
              background: c.surface,
              border: `1px solid ${c.border}`,
              borderRadius: 16,
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => setVideosOpenOverride(!showVideosExpanded)}
              aria-expanded={showVideosExpanded}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '15px 18px',
                background: c.surface,
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: c.tile,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <PlayCircle size={19} color={c.ink} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: c.ink }}>
                    {t('Quick Video Demos', 'Demo Video Ringkas')}
                  </div>
                  <div style={{ fontSize: 12.5, color: c.muted, marginTop: 1 }}>
                    {t(
                      `${filteredVideos.length} short clips · For latest screens, follow the illustrated guides above`,
                      `${filteredVideos.length} klip pendek · Untuk paparan terkini, ikuti panduan bergambar di atas`
                    )}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: c.muted,
                  flexShrink: 0,
                }}
              >
                <span>{showVideosExpanded ? t('Hide', 'Tutup') : t('Show', 'Lihat')}</span>
                <ChevronDown
                  size={17}
                  color={c.ink}
                  style={{
                    transform: showVideosExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms ease',
                  }}
                />
              </div>
            </button>

            {showVideosExpanded ? (
              <div style={{ borderTop: `1px solid ${c.borderSoft}` }}>
                {filteredVideos.length === 0 ? (
                  <div style={{ padding: 20, textAlign: 'center', fontSize: 13.5, color: c.muted }}>
                    {t('No video demos match that search.', 'Tiada video sepadan dengan carian itu.')}
                  </div>
                ) : (
                  filteredVideos.map((item, i) => (
                    <Link
                      key={item.slug}
                      href={`${prefix}/docs/${item.slug}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '13px 18px',
                        borderTop: i === 0 ? 'none' : `1px solid ${c.borderSoft}`,
                        textDecoration: 'none',
                      }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 10,
                          background: c.page,
                          border: `1px solid ${c.borderSoft}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <TutorialIcon name={item.icon} size={16} color={c.ink} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: c.ink }}>
                          {String(item.step).padStart(2, '0')}. {item.title[locale]}
                        </div>
                        <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>
                          {item.subtitle[locale]} · {item.duration}
                        </div>
                      </div>
                      <ChevronRight size={16} color={c.faint} />
                    </Link>
                  ))
                )}
              </div>
            ) : null}
          </div>
        </section>

        {/* Bottom WhatsApp Support Card */}
        <section
          style={{
            marginTop: 24,
            background: c.ink,
            color: '#FFFFFF',
            borderRadius: 18,
            padding: '20px 22px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <div style={{ fontSize: 17.5, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {t("Can't find what you need? Ask us on WhatsApp", 'Tidak jumpa apa yang dicari? Tanya kami di WhatsApp')}
            </div>
            <div style={{ fontSize: 13.5, color: '#CBD5E1', marginTop: 4, lineHeight: 1.5 }}>
              {t(
                'Our Risev support team is ready to help with NFC stand setup, loyalty cards, POS, staff payroll, bookings, or branch quota.',
                'Pasukan Sokongan Risev sedia membantu anda untuk sambungan stand NFC, kad kesetiaan, POS, gaji staf, tempahan, atau kuota cawangan.'
              )}
            </div>
          </div>
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#25D366',
              color: '#FFFFFF',
              borderRadius: 999,
              padding: '11px 20px',
              fontSize: 13.5,
              fontWeight: 800,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <MessageCircle size={16} color="#FFFFFF" strokeWidth={2.4} />
            {t('Chat on WhatsApp', 'Hubungi WhatsApp')}
            <ArrowRight size={15} color="#FFFFFF" />
          </a>
        </section>

        {/* Public Company & Product Overview Card (Accessible without login) */}
        <section
          style={{
            marginTop: 20,
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '20px 22px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', color: c.amberInk, textTransform: 'uppercase' }}>
              {t('ABOUT RISEV · OPERATED BY NIXTY DIGITAL', 'TENTANG RISEV · DIKENDALIKAN OLEH NIXTY DIGITAL')}
            </div>
            <div style={{ fontSize: 16.5, fontWeight: 800, color: c.ink, marginTop: 4, letterSpacing: '-0.02em' }}>
              {t(
                'NFC & QR Loyalty, Cloud POS, and Online Booking for Malaysian Businesses',
                'Kesetiaan NFC & QR, POS Awan, dan Tempahan Dalam Talian untuk Perniagaan Malaysia'
              )}
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 13.5, color: c.body, lineHeight: 1.55 }}>
              {t(
                'Risev helps local F&B outlets, barbershops, spas, and retail shops turn walk-in visitors into repeat customers using physical NFC counter stands, digital stamp cards, cloud POS receipts, and online bookings. Operated by NIXTY DIGITAL (SSM Reg. No. 202603217757 / 003880191-P), Malaysia.',
                'Risev membantu premis F&B, kedai gunting rambut, spa, dan kedai runcit tempatan menukar pengunjung harian kepada pelanggan setia menggunakan stand kaunter NFC fizikal, kad setem digital, resit POS awan, serta tempahan dalam talian. Dikendalikan oleh NIXTY DIGITAL (No. Pendaftaran SSM 202603217757 / 003880191-P), Malaysia.'
              )}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link
              href={`${prefix}/about`}
              style={{
                background: c.tile,
                color: c.ink,
                borderRadius: 999,
                padding: '9px 15px',
                fontSize: 12.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {t('Company Info', 'Maklumat Syarikat')}
            </Link>
            <Link
              href={`${prefix}/privacy`}
              style={{
                background: c.tile,
                color: c.ink,
                borderRadius: 999,
                padding: '9px 15px',
                fontSize: 12.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {t('Privacy Policy', 'Dasar Privasi')}
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}

function PlaybookCard({
  pb,
  locale,
  prefix,
  isSpecialty = false,
}: {
  pb: Playbook;
  locale: Locale;
  prefix: string;
  isSpecialty?: boolean;
}) {
  const t = (en: string, ms: string) => (locale === 'ms' ? ms : en);
  const guideHref = `${prefix}/docs/guides/${pb.slug}`;
  const pdfHref = `/pdfs/${pb.slug}-${locale}.pdf`;
  const orderCode = pb.order ? String(pb.order).padStart(2, '0') : null;

  return (
    <div
      style={{
        background: isSpecialty ? c.amberSoft : c.surface,
        border: `1px solid ${isSpecialty ? c.amberBorder : c.border}`,
        borderRadius: 16,
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: isSpecialty ? c.amber : c.amberSoft,
              border: `1px solid ${c.amberBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <TutorialIcon name={pb.icon} size={20} color={c.ink} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, minWidth: 0 }}>
            {orderCode ? (
              <span
                style={{
                  background: c.ink,
                  color: c.amber,
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                  padding: '3px 8px',
                  borderRadius: 5,
                }}
              >
                {t(`GUIDE ${orderCode}`, `PANDUAN ${orderCode}`)}
              </span>
            ) : pb.edition ? (
              <span
                style={{
                  background: c.ink,
                  color: c.amber,
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  padding: '3px 9px',
                  borderRadius: 5,
                }}
              >
                ★ {pb.edition[locale]}
              </span>
            ) : null}
            {pb.nextUpdateBanner ? (
              <span
                style={{
                  background: '#EEF2FF',
                  color: '#4338CA',
                  border: '1px solid #C7D2FE',
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  padding: '3px 8px',
                  borderRadius: 5,
                  textTransform: 'uppercase',
                }}
              >
                {pb.nextUpdateBanner[locale].badge}
              </span>
            ) : null}
          </div>
        </div>

        <span
          style={{
            background: isSpecialty ? '#FFFFFF' : c.tile,
            color: c.muted,
            fontSize: 10.5,
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
          }}
        >
          {pb.steps.length} {t('steps', 'langkah')} · PDF
        </span>
      </div>

      <div style={{ flex: 1 }}>
        <Link
          href={guideHref}
          style={{
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: c.ink,
            lineHeight: 1.25,
            textDecoration: 'none',
            display: 'block',
          }}
        >
          {pb.title[locale]}
        </Link>
        <p
          style={{
            margin: '6px 0 0',
            fontSize: 13,
            color: c.body,
            lineHeight: 1.5,
          }}
        >
          {pb.summary[locale]}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          paddingTop: 12,
          borderTop: `1px solid ${isSpecialty ? c.amberBorder : c.borderSoft}`,
        }}
      >
        <Link
          href={guideHref}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: c.amber,
            color: c.ink,
            borderRadius: 999,
            padding: '8px 15px',
            fontSize: 12.5,
            fontWeight: 800,
            textDecoration: 'none',
          }}
        >
          <BookOpen size={14} color={c.ink} />
          {t('Read Guide', 'Baca Panduan')}
          <ArrowRight size={13} color={c.ink} />
        </Link>

        <a
          href={pdfHref}
          download={pb.pdfFileName[locale]}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            color: c.ink,
            fontSize: 12.5,
            fontWeight: 700,
            textDecoration: 'none',
            padding: '6px 10px',
            borderRadius: 999,
            background: isSpecialty ? '#FFFFFF' : c.tile,
          }}
        >
          <FileDown size={13} color={c.ink} />
          PDF
        </a>
      </div>
    </div>
  );
}
