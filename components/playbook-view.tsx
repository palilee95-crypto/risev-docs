'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  FileDown,
  Share2,
  MessageCircle,
  Check,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  X,
  ZoomIn,
  ChevronRight,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { TutorialIcon } from '@/components/tutorial-icon';
import { c, MAX_W } from '@/lib/design';
import type { Locale } from '@/lib/tutorials';
import {
  type Playbook,
  type PlaybookFigure,
  buildSupportUrl,
  buildWhatsAppShareUrl,
  getNextJourneyPlaybook,
  getRelatedPlaybooks,
} from '@/lib/playbooks';

export function PlaybookView({ playbook, locale }: { playbook: Playbook; locale: Locale }) {
  const t = (en: string, ms: string) => (locale === 'ms' ? ms : en);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [zoomFig, setZoomFig] = useState<PlaybookFigure | null>(null);
  const closeZoomBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!zoomFig) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeZoomBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomFig(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomFig]);

  const prefix = locale === 'ms' ? '/ms' : '';
  const currentPath = `${prefix}/docs/guides/${playbook.slug}`;
  const pdfHref = `/pdfs/${playbook.slug}-${locale}.pdf`;
  const supportUrl = buildSupportUrl(locale, playbook.title[locale]);
  const shareUrl = buildWhatsAppShareUrl(locale, playbook.title[locale], currentPath);
  const nextGuide = getNextJourneyPlaybook(playbook);
  const related = getRelatedPlaybooks(playbook.slug);

  const toggleCheck = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ background: c.page, minHeight: '100vh' }}>
      <SiteHeader
        locale={locale}
        showBack
        showHelp
        helpContextTitle={playbook.title[locale]}
      />

      <main style={{ maxWidth: MAX_W, margin: '0 auto', padding: '20px 16px 56px' }}>
        {/* Editorial Hero Card */}
        <article
          style={{
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '24px 22px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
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
                {playbook.badge[locale]}
              </span>
              {playbook.nextUpdateBanner ? (
                <span
                  style={{
                    display: 'inline-block',
                    background: '#EEF2FF',
                    color: '#4338CA',
                    border: '1px solid #C7D2FE',
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    padding: '4px 10px',
                    borderRadius: 4,
                    textTransform: 'uppercase',
                  }}
                >
                  {playbook.nextUpdateBanner[locale].badge}
                </span>
              ) : null}
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: c.muted }}>
              {playbook.kicker[locale]} · {playbook.readTime[locale]}
            </span>
          </div>

          {playbook.nextUpdateBanner ? (
            <div
              role="note"
              style={{
                marginTop: 14,
                background: '#EEF2FF',
                border: '1px solid #C7D2FE',
                borderLeft: '4px solid #4338CA',
                borderRadius: 10,
                padding: '12px 14px',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: '#312E81' }}>
                {playbook.nextUpdateBanner[locale].title}
              </div>
              <div style={{ fontSize: 12.5, color: '#3730A3', marginTop: 3, lineHeight: 1.5 }}>
                {playbook.nextUpdateBanner[locale].body}
              </div>
            </div>
          ) : null}

          <h1
            style={{
              margin: '14px 0 0',
              fontSize: 'clamp(24px, 4vw, 34px)',
              lineHeight: 1.14,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              color: c.ink,
            }}
          >
            {playbook.title[locale]}
          </h1>

          <p
            style={{
              margin: '10px 0 0',
              fontSize: 15,
              lineHeight: 1.6,
              color: c.body,
              maxWidth: 780,
            }}
          >
            {playbook.summary[locale]}
          </p>

          {/* Action bar: Download PDF + Share to Staff WhatsApp + Optional TikTok Video */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 10,
              marginTop: 18,
              paddingTop: 16,
              borderTop: `1px solid ${c.borderSoft}`,
            }}
          >
            <a
              href={pdfHref}
              download={playbook.pdfFileName[locale]}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                background: c.ink,
                color: '#FFFFFF',
                borderRadius: 999,
                padding: '10px 18px',
                fontSize: 13,
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              <FileDown size={15} color={c.amber} />
              {t('Download PDF Guide', 'Muat Turun Panduan PDF')}
            </a>

            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                background: c.surface,
                color: c.ink,
                border: `1.5px solid ${c.border}`,
                borderRadius: 999,
                padding: '9px 16px',
                fontSize: 13,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <Share2 size={14} color={c.ink} />
              {t('Share to WhatsApp', 'Kongsi ke WhatsApp')}
            </a>
          </div>

          {/* Swiss Editorial Step Overview Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
              gap: 10,
              marginTop: 20,
              padding: '14px 0 4px',
              borderTop: `2px solid ${c.ink}`,
              borderBottom: `1px solid ${c.border}`,
            }}
          >
            {playbook.overview.map((item) => (
              <a
                key={item.stepNo}
                href={`#step-${item.stepNo}`}
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  padding: '4px 6px 10px',
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: c.muted,
                  }}
                >
                  {t(`STEP ${item.stepNo}`, `LANGKAH ${item.stepNo}`)}
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    fontWeight: 800,
                    color: c.ink,
                    marginTop: 2,
                  }}
                >
                  {item.label[locale]}
                </div>
                <div style={{ fontSize: 12, color: c.muted, marginTop: 2, lineHeight: 1.35 }}>
                  {item.detail[locale]}
                </div>
              </a>
            ))}
          </div>
        </article>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 20 }}>
          {playbook.steps.map((step) => {
            const hasDualFigures = (step.figures?.length || 0) >= 2;
            const hasSinglePortrait = (step.figures?.length || 0) === 1 && !step.figures?.[0]?.wide;
            const hasSingleWide = (step.figures?.length || 0) === 1 && Boolean(step.figures?.[0]?.wide);
            return (
              <section
                id={`step-${step.number}`}
                key={step.number}
                style={{
                  scrollMarginTop: 74,
                  background: c.surface,
                  border: `1px solid ${c.border}`,
                  borderRadius: 18,
                  padding: '22px 20px',
                }}
              >
                {/* Step Banner */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 10,
                    paddingBottom: 12,
                    borderBottom: `2px solid ${c.ink}`,
                  }}
                >
                  <span
                    style={{
                      background: c.ink,
                      color: c.amber,
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      padding: '4px 10px',
                      borderRadius: 4,
                    }}
                  >
                    {t(`STEP ${step.number}`, `LANGKAH ${step.number}`)}
                  </span>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: 'clamp(17px, 2.5vw, 21px)',
                      fontWeight: 800,
                      letterSpacing: '-0.025em',
                      color: c.ink,
                      flex: 1,
                    }}
                  >
                    {step.title[locale]}
                  </h2>
                  <span style={{ fontSize: 12, fontWeight: 600, color: c.muted }}>
                    {step.duration[locale]}
                  </span>
                </div>

                {/* Tap Path */}
                {step.path ? (
                  <div
                    style={{
                      display: 'inline-flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: 8,
                      marginTop: 14,
                      background: c.page,
                      border: `1px solid ${c.border}`,
                      borderRadius: 8,
                      padding: '6px 12px',
                      fontSize: 12.5,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        color: c.muted,
                      }}
                    >
                      {t('PATH', 'LALUAN')}
                    </span>
                    <span style={{ fontWeight: 700, color: c.ink }}>{step.path[locale]}</span>
                  </div>
                ) : null}

                {step.intro ? (
                  <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.55, color: c.body }}>
                    {step.intro[locale]}
                  </p>
                ) : null}

                {/* Optional 3-Column Option Cards (Commission models) */}
                {step.optionCards?.length ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: 12,
                      marginTop: 16,
                    }}
                  >
                    {step.optionCards.map((card, idx) => (
                      <div
                        key={idx}
                        style={{
                          border: `1.5px solid ${card.popular ? c.amber : c.border}`,
                          background: card.popular ? c.amberSoft : c.surface,
                          borderRadius: 14,
                          padding: 15,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.07em', color: c.muted }}>
                            {card.badge[locale]}
                          </span>
                          {card.popular ? (
                            <span
                              style={{
                                background: c.amber,
                                color: c.ink,
                                fontSize: 9.5,
                                fontWeight: 800,
                                padding: '2px 7px',
                                borderRadius: 4,
                              }}
                            >
                              {t('POPULAR', 'POPULAR')}
                            </span>
                          ) : null}
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 800, color: c.ink }}>{card.title[locale]}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: c.ink }}>{card.lead[locale]}</div>
                        <div style={{ fontSize: 12.5, color: c.body, lineHeight: 1.45 }}>{card.body[locale]}</div>
                        <div
                          style={{
                            marginTop: 'auto',
                            paddingTop: 8,
                            borderTop: `1px solid ${c.borderSoft}`,
                            fontSize: 12,
                            fontWeight: 700,
                            color: c.ink,
                          }}
                        >
                          {card.example[locale]}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Step Content Grid: Instructions + Single Portrait Figure side-by-side on desktop */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: hasSinglePortrait
                      ? 'repeat(auto-fit, minmax(290px, 1fr))'
                      : '1fr',
                    gap: 20,
                    marginTop: 16,
                    alignItems: 'start',
                  }}
                >
                  <div>
                    <ol
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 11,
                      }}
                    >
                      {step.instructions[locale].map((inst, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
                          <span
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 6,
                              border: `1.5px solid ${c.ink}`,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 12,
                              fontWeight: 800,
                              color: c.ink,
                              flexShrink: 0,
                              marginTop: 1,
                            }}
                          >
                            {idx + 1}
                          </span>
                          <span style={{ fontSize: 14, lineHeight: 1.55, color: c.body }}>{inst}</span>
                        </li>
                      ))}
                    </ol>

                    {step.notes?.[locale]?.length ? (
                      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {step.notes[locale].map((n, idx) => (
                          <div
                            key={idx}
                            style={{
                              fontSize: 13.5,
                              lineHeight: 1.5,
                              color: c.body,
                              paddingLeft: 12,
                              borderLeft: `2px solid ${c.border}`,
                            }}
                          >
                            <strong style={{ color: c.ink }}>{n.lead}</strong> {n.text}
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {/* Table */}
                    {step.table ? (
                      <div style={{ marginTop: 18 }}>
                        {step.table.title ? (
                          <div style={{ fontSize: 13, fontWeight: 800, color: c.ink, marginBottom: 4 }}>
                            {step.table.title[locale]}
                          </div>
                        ) : null}
                        {step.table.subtitle ? (
                          <div style={{ fontSize: 12.5, color: c.muted, marginBottom: 8 }}>
                            {step.table.subtitle[locale]}
                          </div>
                        ) : null}
                        <div style={{ overflowX: 'auto', border: `1px solid ${c.border}`, borderRadius: 10 }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                            <thead>
                              <tr style={{ background: c.page, borderBottom: `1.5px solid ${c.ink}` }}>
                                {step.table.headers[locale].map((h, i) => (
                                  <th
                                    key={i}
                                    style={{
                                      textAlign: step.table?.textColumns || i === 0 ? 'left' : 'right',
                                      padding: '9px 12px',
                                      fontSize: 11,
                                      fontWeight: 800,
                                      letterSpacing: '0.05em',
                                      color: c.muted,
                                      textTransform: 'uppercase',
                                    }}
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {step.table.rows[locale].map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  style={{
                                    borderTop: rIdx === 0 ? 'none' : `1px solid ${c.borderSoft}`,
                                    background: row.boldRow ? c.page : c.surface,
                                  }}
                                >
                                  {row.cells.map((cell, cIdx) => {
                                    const isLast = cIdx === row.cells.length - 1;
                                    return (
                                      <td
                                        key={cIdx}
                                        style={{
                                          textAlign: step.table?.textColumns || cIdx === 0 ? 'left' : 'right',
                                          verticalAlign: 'top',
                                          padding: '9px 12px',
                                          fontWeight: step.table?.textColumns
                                            ? row.boldRow || cIdx === 0
                                              ? 700
                                              : 500
                                            : row.boldRow || isLast
                                              ? 800
                                              : 500,
                                          color: c.ink,
                                        }}
                                      >
                                        {row.highlightLast && isLast ? (
                                          <span
                                            style={{
                                              background: c.amber,
                                              color: c.ink,
                                              padding: '2px 8px',
                                              borderRadius: 4,
                                              fontWeight: 800,
                                            }}
                                          >
                                            {cell}
                                          </span>
                                        ) : (
                                          cell
                                        )}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ) : null}

                    {/* Sample Settlement Box */}
                    {step.settlement ? (
                      <div
                        style={{
                          marginTop: 18,
                          border: `1.5px solid ${c.ink}`,
                          borderRadius: 12,
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            padding: '11px 14px',
                            background: c.page,
                            borderBottom: `1px solid ${c.border}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 800, color: c.ink }}>
                              {step.settlement.title[locale]}
                            </div>
                            <div style={{ fontSize: 12, color: c.muted }}>
                              {step.settlement.subtitle[locale]}
                            </div>
                          </div>
                          <span
                            style={{
                              fontSize: 10.5,
                              fontWeight: 800,
                              padding: '3px 8px',
                              borderRadius: 4,
                              background: c.surface,
                              border: `1px solid ${c.border}`,
                              color: c.ink,
                            }}
                          >
                            {typeof step.settlement.monthBadge === 'string'
                              ? step.settlement.monthBadge
                              : step.settlement.monthBadge[locale]}
                          </span>
                        </div>
                        <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 7 }}>
                          {step.settlement.rows[locale].map((r, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                gap: 12,
                                fontSize: 13,
                                color: c.body,
                              }}
                            >
                              <span>{r.label}</span>
                              <span
                                style={{
                                  fontWeight: 800,
                                  color: r.negative ? '#DC2626' : c.ink,
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {r.amount}
                              </span>
                            </div>
                          ))}
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginTop: 6,
                              paddingTop: 9,
                              borderTop: `1.5px solid ${c.ink}`,
                            }}
                          >
                            <span style={{ fontSize: 13.5, fontWeight: 800, color: c.ink }}>
                              {step.settlement.totalLabel[locale]}
                            </span>
                            <span
                              style={{
                                background: c.amber,
                                color: c.ink,
                                fontWeight: 800,
                                fontSize: 14,
                                padding: '3px 10px',
                                borderRadius: 6,
                              }}
                            >
                              {step.settlement.totalAmount}
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {/* Tip / Warning Callout */}
                    {step.callout ? (
                      <div
                        style={{
                          marginTop: 16,
                          background: step.callout.kind === 'warning' ? '#FEF2F2' : c.amberSoft,
                          borderLeft: `4px solid ${step.callout.kind === 'warning' ? '#DC2626' : c.amber}`,
                          borderRadius: '0 10px 10px 0',
                          padding: '12px 14px',
                          display: 'flex',
                          gap: 10,
                          alignItems: 'flex-start',
                        }}
                      >
                        {step.callout.kind === 'warning' ? (
                          <AlertTriangle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
                        ) : (
                          <Lightbulb size={18} color={c.amberInk} style={{ flexShrink: 0, marginTop: 2 }} />
                        )}
                        <div style={{ fontSize: 13, lineHeight: 1.5, color: c.ink }}>
                          <strong>{step.callout.title[locale]}</strong> — {step.callout.body[locale]}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Single Portrait Figure Column */}
                  {hasSinglePortrait && step.figures ? (
                    <FigureCard
                      fig={step.figures[0]}
                      locale={locale}
                      onZoom={() => setZoomFig(step.figures![0])}
                    />
                  ) : null}
                </div>

                {/* Single Wide Figure (full-width below instructions) */}
                {hasSingleWide && step.figures ? (
                  <div style={{ marginTop: 18 }}>
                    <FigureCard
                      fig={step.figures[0]}
                      locale={locale}
                      onZoom={() => setZoomFig(step.figures![0])}
                    />
                  </div>
                ) : null}

                {/* Dual Figures Side-by-Side (when step has 2 screenshots) */}
                {hasDualFigures && step.figures ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                      gap: 16,
                      marginTop: 18,
                    }}
                  >
                    {step.figures.map((fig) => (
                      <FigureCard
                        key={fig.figureNo}
                        fig={fig}
                        locale={locale}
                        onZoom={() => setZoomFig(fig)}
                      />
                    ))}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        {/* Optional Printable Staff Counter Cheat Sheet */}
        {playbook.cheatSheet ? (
          <section
            style={{
              marginTop: 20,
              background: c.amberSoft,
              border: `2px solid ${c.ink}`,
              borderRadius: 18,
              padding: '22px 20px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottom: `2px solid ${c.ink}` }}>
              <span
                style={{
                  background: c.ink,
                  color: c.amber,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  padding: '4px 10px',
                  borderRadius: 4,
                }}
              >
                {t('PRINT FOR COUNTER', 'CETAK UNTUK KAUNTER')}
              </span>
              <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: c.ink }}>
                {playbook.cheatSheet.title[locale]}
              </h2>
            </div>
            <p style={{ margin: '10px 0 0', fontSize: 13.5, color: c.body, lineHeight: 1.5 }}>
              {playbook.cheatSheet.subtitle[locale]}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: 12,
                marginTop: 14,
              }}
            >
              {playbook.cheatSheet.steps[locale].map((cs, idx) => (
                <div
                  key={idx}
                  style={{
                    background: c.surface,
                    border: `1.5px solid ${c.border}`,
                    borderRadius: 13,
                    padding: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      background: c.amber,
                      color: c.ink,
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: '0.07em',
                      padding: '3px 8px',
                      borderRadius: 4,
                    }}
                  >
                    {cs.badge}
                  </span>
                  <div style={{ fontSize: 14.5, fontWeight: 800, color: c.ink }}>{cs.title}</div>
                  <div style={{ fontSize: 13, color: c.body, lineHeight: 1.48 }}>{cs.detail}</div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Interactive Setup Checklist */}
        <section
          style={{
            marginTop: 20,
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '22px 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottom: `2px solid ${c.ink}` }}>
            <span
              style={{
                background: c.ink,
                color: c.amber,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.08em',
                padding: '4px 10px',
                borderRadius: 4,
              }}
            >
              {t('CHECKLIST', 'SEMAKAN')}
            </span>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: c.ink }}>
              {playbook.checklistTitle[locale]}
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 18,
              marginTop: 16,
            }}
          >
            {playbook.checklists.map((group, gIdx) => (
              <div key={gIdx}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    color: c.muted,
                    textTransform: 'uppercase',
                    marginBottom: 10,
                  }}
                >
                  {group.heading[locale]}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {group.items[locale].map((item, iIdx) => {
                    const key = `${gIdx}-${iIdx}`;
                    const done = Boolean(checked[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleCheck(key)}
                        aria-pressed={done}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 10,
                          textAlign: 'left',
                          background: 'transparent',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        <span
                          style={{
                            width: 19,
                            height: 19,
                            borderRadius: 5,
                            border: `1.5px solid ${done ? c.ink : '#CBD5E1'}`,
                            background: done ? c.amber : c.surface,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        >
                          {done ? <Check size={13} color={c.ink} strokeWidth={3} /> : null}
                        </span>
                        <span
                          style={{
                            fontSize: 13.5,
                            lineHeight: 1.45,
                            color: done ? c.muted : c.body,
                            textDecoration: done ? 'line-through' : 'none',
                          }}
                        >
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section
          style={{
            marginTop: 20,
            background: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '22px 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottom: `2px solid ${c.ink}` }}>
            <span
              style={{
                background: c.ink,
                color: c.amber,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.08em',
                padding: '4px 10px',
                borderRadius: 4,
              }}
            >
              {t('FAQ', 'SOALAN LAZIM')}
            </span>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: c.ink }}>
              {t('Most Common Questions from Merchants', 'Soalan Paling Kerap Ditanya Peniaga')}
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 16,
              marginTop: 16,
            }}
          >
            {playbook.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: c.page,
                  border: `1px solid ${c.borderSoft}`,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 800, color: c.ink, lineHeight: 1.4 }}>
                  {idx + 1}. {faq.question[locale]}
                </div>
                <div style={{ fontSize: 13, color: c.body, lineHeight: 1.55, marginTop: 6 }}>
                  {faq.answer[locale]}
                </div>
              </div>
            ))}
          </div>

          {/* Glossary Strip */}
          {playbook.glossary.length ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 12,
                marginTop: 20,
                paddingTop: 16,
                borderTop: `1.5px solid ${c.ink}`,
              }}
            >
              {playbook.glossary.map((g, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: c.ink }}>{g.term[locale]}</div>
                  <div style={{ fontSize: 12, color: c.muted, lineHeight: 1.4, marginTop: 2 }}>
                    {g.definition[locale]}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </section>

        {/* Contextual WhatsApp Support Card */}
        <section
          style={{
            marginTop: 20,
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
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {t('Still need a hand setting this up?', 'Perlukan bantuan untuk menetapkan ini?')}
            </div>
            <div style={{ fontSize: 13.5, color: '#CBD5E1', marginTop: 4, lineHeight: 1.5 }}>
              {t(
                'Message Risev Support on WhatsApp — we will know which guide you are reading and walk you through step by step.',
                'Hubungi pasukan Sokongan Risev di WhatsApp — mesej akan diisi automatik dengan tajuk panduan ini supaya kami dapat bantu terus langkah demi langkah.'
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
            {t('Chat on WhatsApp', 'Tanya di WhatsApp')}
            <ArrowRight size={15} color="#FFFFFF" />
          </a>
        </section>

        {/* Next Guide in Merchant Handbook */}
        {nextGuide ? (
          <Link
            href={`${prefix}/docs/guides/${nextGuide.slug}`}
            style={{
              marginTop: 22,
              background: c.amberSoft,
              border: `1.5px solid ${c.amberBorder}`,
              borderRadius: 16,
              padding: '16px 18px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', color: c.amberInk, textTransform: 'uppercase' }}>
                {t(
                  `NEXT IN HANDBOOK · GUIDE ${String(nextGuide.order).padStart(2, '0')}`,
                  `SETERUSNYA · PANDUAN ${String(nextGuide.order).padStart(2, '0')}`
                )}
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 800, color: c.ink, marginTop: 3 }}>
                {nextGuide.title[locale]}
              </div>
            </div>
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: 999,
                background: c.ink,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ArrowRight size={17} color={c.amber} />
            </span>
          </Link>
        ) : null}

        {/* Related Playbooks */}
        <section style={{ marginTop: 26 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: c.ink, marginBottom: 12 }}>
            {t('More illustrated guides', 'Panduan bergambar lain')}
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 12,
            }}
          >
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`${prefix}/docs/guides/${item.slug}`}
                style={{
                  background: c.surface,
                  border: `1px solid ${c.border}`,
                  borderRadius: 14,
                  padding: 15,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 11,
                    background: c.amberSoft,
                    border: `1px solid ${c.amberBorder}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <TutorialIcon name={item.icon} size={18} color={c.ink} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: c.ink, lineHeight: 1.3 }}>
                    {item.title[locale]}
                  </div>
                  <div style={{ fontSize: 11.5, color: c.muted, marginTop: 3 }}>
                    {item.steps.length} {t('steps · PDF ready', 'langkah · PDF sedia')}
                  </div>
                </div>
                <ChevronRight size={16} color={c.faint} />
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Lightbox Modal for full-size app screenshots */}
      {zoomFig ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(`Figure ${zoomFig.figureNo}`, `Rajah ${zoomFig.figureNo}`)}
          onClick={() => setZoomFig(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(15, 23, 42, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: c.surface,
              borderRadius: 18,
              padding: 14,
              maxWidth: zoomFig.wide ? 1040 : 420,
              width: '100%',
              maxHeight: '92vh',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: c.ink }}>
                {t(`FIGURE ${zoomFig.figureNo}`, `RAJAH ${zoomFig.figureNo}`)}
              </span>
              <button
                ref={closeZoomBtnRef}
                type="button"
                onClick={() => setZoomFig(null)}
                aria-label={t('Close preview', 'Tutup pratonton')}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 999,
                  border: 'none',
                  background: c.tile,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} color={c.ink} />
              </button>
            </div>
            <img
              src={zoomFig.src[locale]}
              alt={zoomFig.alt[locale]}
              style={{
                width: '100%',
                maxHeight: '74vh',
                objectFit: 'contain',
                borderRadius: 12,
                border: `1px solid ${c.border}`,
              }}
            />
            <div style={{ fontSize: 12.5, color: c.body, lineHeight: 1.45 }}>
              {zoomFig.caption[locale]}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FigureCard({
  fig,
  locale,
  onZoom,
}: {
  fig: PlaybookFigure;
  locale: Locale;
  onZoom: () => void;
}) {
  const t = (en: string, ms: string) => (locale === 'ms' ? ms : en);
  return (
    <figure style={{ margin: 0, gridColumn: fig.wide ? '1 / -1' : undefined }}>
      <button
        type="button"
        onClick={onZoom}
        aria-label={t('Zoom screenshot', 'Zum tangkapan skrin')}
        style={{
          display: 'block',
          width: '100%',
          background: c.page,
          border: `1px solid ${c.border}`,
          borderRadius: 14,
          padding: 10,
          cursor: 'zoom-in',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <img
          src={fig.src[locale]}
          alt={fig.alt[locale]}
          loading="lazy"
          style={{
            width: '100%',
            maxWidth: fig.wide ? '100%' : 270,
            height: 'auto',
            borderRadius: 10,
            border: `1px solid ${c.border}`,
            display: 'block',
            margin: '0 auto',
            background: c.surface,
          }}
        />
        <span
          style={{
            position: 'absolute',
            right: 16,
            bottom: 16,
            background: 'rgba(11,11,11,0.78)',
            color: '#FFFFFF',
            borderRadius: 999,
            padding: '4px 9px',
            fontSize: 10.5,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <ZoomIn size={11} color={c.amber} />
          {t('Zoom', 'Zum')}
        </span>
      </button>
      <figcaption
        style={{
          marginTop: 8,
          fontSize: 12.5,
          lineHeight: 1.45,
          color: c.muted,
        }}
      >
        <strong style={{ color: c.ink }}>
          {t(`FIGURE ${fig.figureNo}`, `RAJAH ${fig.figureNo}`)}
        </strong>{' '}
        {fig.caption[locale]}
      </figcaption>
    </figure>
  );
}
