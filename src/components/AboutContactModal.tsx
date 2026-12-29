import React, { useState } from 'react';
import {
  CalendarClock,
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Mail,
  MessageSquarePlus,
  Scale,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import { appendLangQuery, getLanguageMeta } from '../i18n/languages';
import { APP_VERSION, formatAppLastUpdated } from '../utils/appVersion';
import { BrandLogo } from './BrandLogo';

export const AboutContactModal: React.FC = () => {
  const {
    isAboutOpen,
    setAboutOpen,
    setFeedbackOpen,
    siteConfig,
    language,
    tr,
  } = useContactWays();

  const [copiedEmail, setCopiedEmail] = useState(false);

  if (!isAboutOpen) return null;

  const aboutTitle = tr(siteConfig.aboutTitleHe, siteConfig.aboutTitleEn || siteConfig.aboutTitleHe);
  const aboutDesc = tr(
    siteConfig.aboutDescriptionHe,
    siteConfig.aboutDescriptionEn || siteConfig.aboutDescriptionHe,
  );
  const aboutPhilosophy = tr(
    siteConfig.aboutPhilosophyHe,
    siteConfig.aboutPhilosophyEn || siteConfig.aboutPhilosophyHe,
  );
  const devRole = tr(
    siteConfig.developerRoleHe,
    siteConfig.developerRoleEn || siteConfig.developerRoleHe,
  );
  const langMeta = getLanguageMeta(language);
  const lastUpdatedLong = formatAppLastUpdated(langMeta.localeTag, 'long');
  const lastUpdatedCompact = formatAppLastUpdated(langMeta.localeTag, 'compact');

  const handleCopyEmail = async () => {
    if (!siteConfig.developerEmail) return;
    try {
      await navigator.clipboard.writeText(siteConfig.developerEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored safely
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#264653]/35 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={() => setAboutOpen(false)}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#3B6978]/15 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#3B6978]/12 bg-[#FCFBF8] px-6 py-4">
          <div className="flex items-center gap-3">
            <BrandLogo
              alt={siteConfig.brandName}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <h2 className="font-display text-lg font-bold text-[#264653]">{aboutTitle}</h2>
              <p className="text-xs font-medium text-[#3B6978]">
                {tr(siteConfig.brandTaglineHe, siteConfig.brandTaglineEn || siteConfig.brandTaglineHe)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAboutOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#3B6978]/15 bg-white text-[#5C6B70] hover:text-[#264653]"
            aria-label={tr('סגור', 'Close')}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* App Version & Last Updated Strip */}
          <section className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-4 py-3 sm:grid-cols-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3B6978]/15 bg-[#3B6978]/[0.06] text-[#3B6978]">
                <Tag className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#5C6B70]/80">
                  {tr('גרסה', 'Version')}
                </div>
                <div className="font-mono-tabular text-sm font-bold text-[#264653]">
                  v{APP_VERSION}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3B6978]/15 bg-white text-[#5C6B70]">
                <CalendarClock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#5C6B70]/80">
                  {tr('תאריך עדכון אחרון', 'Last Updated Date')}
                </div>
                <div
                  className="font-mono-tabular truncate text-sm font-semibold text-[#264653]"
                  title={lastUpdatedCompact}
                >
                  {lastUpdatedLong}
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#3B6978]">
              <HeartHandshake className="h-4 w-4" />
              <span>{tr('חזון ודרך סומטית', 'Somatic Vision & Lineage')}</span>
            </div>
            <p className="text-sm leading-relaxed text-[#1E293B] whitespace-pre-line">{aboutDesc}</p>
          </section>

          {aboutPhilosophy && (
            <section className="rounded-xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06]/50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#3B6978]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{tr('עקרון מלווה', 'Guiding Principle')}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#1E293B] whitespace-pre-line">
                {aboutPhilosophy}
              </p>
            </section>
          )}

          {/* Developer & Maintenance Contact Details */}
          <section className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#1D4ED8]">
              {tr('פרטי קשר לפיתוח ותחזוקה', 'Development & Support Contact')}
            </h3>
            <div className="space-y-1 text-xs text-[#475569]">
              <div className="text-sm font-semibold text-[#1E293B]">{siteConfig.developerName}</div>
              {devRole && <div>{devRole}</div>}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {siteConfig.developerEmail && (
                <>
                  <a
                    href={`mailto:${siteConfig.developerEmail}?subject=${encodeURIComponent(
                      `EYE-on-CI Feedback`,
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3730A3] whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{siteConfig.developerEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-medium text-[#475569] hover:bg-[#F0F7FF] whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#047857]" />
                        <span className="text-[#047857]">{tr('הועתק', 'Copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{tr('העתק מייל', 'Copy Email')}</span>
                      </>
                    )}
                  </button>
                </>
              )}

              {siteConfig.developerWebsite && (
                <a
                  href={siteConfig.developerWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-medium text-[#2A82C5] hover:bg-[#F0F7FF] whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{tr('אתר / פרטים נוספים', 'Website')}</span>
                </a>
              )}

              <a
                href={appendLangQuery(
                  'https://ai.studio/apps/137732ad-fa39-499d-b6ef-9dfc01eaf107',
                  language,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#3730A3]/30 bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#3730A3] hover:bg-[#E0E7FF] whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{tr('קובץ מאסטר — מאגר ידע (4 צירים / 120 מושגים)', 'Master File — Knowledge Base (4 Axes / 120 Concepts)')}</span>
              </a>
            </div>
          </section>

          {/* Copyright & License Terms (CC BY-NC-ND 4.0) */}
          <section className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#264653]">
                <Scale className="h-4 w-4 text-[#3B6978]" />
                <span>{tr('תנאי רישיון וזכויות יוצרים', 'License & Copyright Terms')}</span>
              </div>
              <a
                href="https://creativecommons.org/licenses/by-nc-nd/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tabular inline-flex items-center gap-1 rounded-md border border-[#3B6978]/35/40 bg-[#3B6978]/[0.06] px-2 py-0.5 text-[11px] font-semibold text-[#3B6978] hover:bg-[#3B6978]/12"
              >
                <span>CC BY-NC-ND 4.0</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <p className="text-xs font-semibold text-[#222B2E]">
              {tr(
                '© זכויות יוצרים EYE-on-CI · זוהר רבינוביץ׳ — ניתן לשתף, ללא מסחור וללא שינוי ונגזרות.',
                '© EYE-on-CI · Zohar Rabinovitch — Shareable with attribution, Non-Commercial, No Derivatives.',
              )}
            </p>

            <ul className="space-y-1 text-xs leading-relaxed text-[#5C6B70]">
              <li>
                <strong className="text-[#264653]">{tr('ניתן לשתף:', 'Shareable:')}</strong>{' '}
                {tr(
                  'מותר לשתף ולהפיץ את האפליקציה והתוכן כפי שהם, בציון קרדיט ברור ליוצר.',
                  'You may copy and redistribute the app and material in its original form with proper credit to the creator.',
                )}
              </li>
              <li>
                <strong className="text-[#264653]">{tr('ללא מסחור:', 'Non-Commercial:')}</strong>{' '}
                {tr(
                  'אין לעשות שימוש מסחרי באפליקציה, במטריצה או בתכנים הכלולים בה.',
                  'You may not use the application, Matrix, or included content for commercial purposes.',
                )}
              </li>
              <li>
                <strong className="text-[#264653]">{tr('ללא שינוי ונגזרות:', 'No Derivatives:')}</strong>{' '}
                {tr(
                  'אין לשנות, לעבד או ליצור יצירות נגזרות מהאפליקציה או מהתוכן ללא אישור מראש בכתב.',
                  'You may not remix, transform, or build upon the material without prior written permission.',
                )}
              </li>
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#3B6978]/15 bg-[#FCFBF8] px-6 py-3.5">
          <button
            type="button"
            onClick={() => {
              setAboutOpen(false);
              setFeedbackOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span>{tr('שלח משוב לפיתוח', 'Send Feedback')}</span>
          </button>

          <button
            type="button"
            onClick={() => setAboutOpen(false)}
            className="rounded-xl border border-[#3B6978]/15 bg-white px-4 py-2 text-xs font-semibold text-[#5C6B70] hover:text-[#264653] whitespace-nowrap"
          >
            {tr('סגור', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
