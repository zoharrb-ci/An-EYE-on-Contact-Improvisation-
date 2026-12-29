import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Info,
  PlusCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';

const TOTAL_STEPS = 3;

export const AppOnboardingGuideModal: React.FC = () => {
  const {
    isOnboardingGuideOpen,
    setOnboardingGuideOpen,
    setActiveTab,
    setReflectionModePreset,
    language,
    tr,
    pickText,
  } = useContactWays();
  const { activeSet, activeAxes, getAxisTitle } = useActiveMatrixSet();

  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isOnboardingGuideOpen) return;
    setStep(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOnboardingGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOnboardingGuideOpen, setOnboardingGuideOpen]);

  if (!isOnboardingGuideOpen) return null;

  const startReflection = () => {
    setReflectionModePreset('quick');
    setActiveTab('reflection');
    setOnboardingGuideOpen(false);
  };

  const openHereAndNow = () => {
    setActiveTab('progress');
    setOnboardingGuideOpen(false);
  };

  const stepLabels = [
    tr('1. רגע לנשום', '1. Pause & Notice'),
    tr('2. 4 צירים בקצב שלך', '2. 4 Axes at Your Pace'),
    tr('3. מתחילים ברפלקציה', '3. Begin Reflecting'),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#264653]/35 p-3 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr('איך מתחילים ברפלקציה', 'How to Begin Reflecting')}
      onClick={() => setOnboardingGuideOpen(false)}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#3B6978]/15 bg-[#FCFBF8] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header */}
        <div className="border-b border-[#3B6978]/12 bg-white/75 px-5 pt-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06] text-[#3B6978]">
                <Compass className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-semibold text-[#3B6978]">
                  {tr('הדרכה קצרה · דקה אחת', 'Quick Start · 1 Minute')}
                </span>
                <h2 className="font-display text-lg font-bold text-[#264653] sm:text-xl">
                  {tr('רפלקציה רכה, בגובה הגוף', 'Gentle Reflection, Grounded in the Body')}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOnboardingGuideOpen(false)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#3B6978]/15 bg-white text-[#5C6B70] hover:text-[#264653]"
              aria-label={tr('סגור', 'Close')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 3 Clean Text-Only Step Tabs with Ochre Active Underline */}
          <div className="flex items-center gap-5 overflow-x-auto">
            {stepLabels.map((label, idx) => {
              const active = step === idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`-mb-px border-b-2 px-1 pb-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#D8A458] text-[#264653]'
                      : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {step === 0 && (
            <div className="space-y-4">
              <p className="text-base font-medium leading-relaxed text-[#264653]">
                {tr(
                  'אין כאן ציונים, אין "נכון או לא נכון" ואין צורך למלא הכל. זו פשוט הזמנה לעצור לרגע אחרי ג׳אם, שיעור או דואט — ולהקשיב למה שפגש את הגוף שלך.',
                  'There are no grades, no right or wrong, and no need to fill everything out. This is simply an invitation to pause after a jam, class, or duet — and notice what met your body.',
                )}
              </p>

              <div className="rounded-2xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-4 space-y-2.5">
                <div className="text-xs font-bold text-[#3B6978]">
                  {tr('איך קוראים את המחוון?', 'How to read the slider')}
                </div>
                <div className="grid gap-2 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3">
                    <div className="font-mono-tabular font-bold text-[#9E6F2B]">Under</div>
                    <p className="mt-1 text-[#5C6B70]">
                      {tr('מעט מדי — החזקה, ריחוק או היסוס.', 'Too little — holding back or hesitation.')}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#3B6978]/35 bg-white p-3">
                    <div className="font-mono-tabular font-bold text-[#3B6978]">Flow</div>
                    <p className="mt-1 text-[#222B2E]">
                      {tr('נקודת האמצע — נוכחות, זרימה וקשב.', 'Center poise — presence, flow, and listening.')}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3">
                    <div className="font-mono-tabular font-bold text-[#BE123C]">Over</div>
                    <p className="mt-1 text-[#5C6B70]">
                      {tr('יותר מדי — עומס, הצפה או דחיפה.', 'Too much — dumping, rush, or push.')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-3 text-xs text-[#5C6B70]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B6978]" />
                <span>
                  {tr(
                    'בכל ציר ומושג תמצא אייקון i קטן — לחיצה עליו פותחת הסבר קצר ושאלת התבוננות.',
                    'Every axis and concept has a small i button — tap it anytime for a short explanation and reflection prompt.',
                  )}
                </span>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-[#222B2E]">
                {tr(
                  'הרפלקציה מחולקת ל-4 צירים מהמטריצה — ומוצג בכל פעם ציר אחד בלבד, כדי שתוכל להתמקד בשקט במה שמעניין אותך היום:',
                  'Reflection is organized into 4 Matrix axes — shown one at a time so you can focus calmly on whatever calls to you today:',
                )}
              </p>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {activeAxes.map((axis) => {
                  const rawAxisTitle = getAxisTitle(axis.type);
                  const cleanTitle =
                    language === 'he'
                      ? rawAxisTitle.replace(/^ציר\s+/, '').replace(/\s*\([^)]*\)\s*$/, '')
                      : rawAxisTitle;
                  const axisSubtitle =
                    language !== 'he' && language !== 'en' && axis.subtitle?.[language]
                      ? axis.subtitle[language]!
                      : tr(axis.subtitleHe, axis.subtitleEn);
                  return (
                    <div
                      key={axis.slotId}
                      style={{
                        borderColor: axis.borderColor,
                        backgroundColor: axis.bgColor,
                      }}
                      className="rounded-xl border p-3.5 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold text-white"
                          style={{ backgroundColor: axis.slotColor }}
                        >
                          {pickText(axis.letter)}
                        </span>
                        <span
                          className="font-display text-sm font-bold"
                          style={{ color: axis.slotColor }}
                        >
                          {cleanTitle}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#5C6B70]">
                        {axisSubtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3.5 text-xs leading-relaxed text-[#222B2E]">
                <strong className="text-[#3B6978]">
                  {tr('מתחילים בקטן:', 'Start small:')}
                </strong>{' '}
                {tr(
                  'בתוך כל ציר מחכות 3 רמות בהתאם לסט הפעיל ({setName}): היכרות (עד {tier1Max}), הרחבה (עד {tier2Max}) וחקר (עד {tier3Max}). ניתן להחליף סט בכל עת במסך הפרופיל מבלי לאבד היסטוריה.',
                  'Inside each axis are 3 tiers for the active set ({setName}): Intro (1–{tier1Max}), Expansion (up to {tier2Max}), and Research (up to {tier3Max}). You can switch sets anytime in Profile without losing history.',
                  {
                    setName: pickText(activeSet.name),
                    tier1Max: activeSet.thresholds.tier1Max,
                    tier2Max: activeSet.thresholds.tier2Max,
                    tier3Max: activeSet.thresholds.tier3Max,
                  },
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-4 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B6978]">
                  <Sparkles className="h-4 w-4" />
                  <span>{tr('מוכנים לרגע הראשון?', 'Ready for your first reflection?')}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#222B2E]">
                  {tr(
                    'בחר ציר אחד מהריקוד האחרון, גע במושג אחד שבלט לך ורשום משפט קצר בשלב ההערות. זה לוקח פחות משתי דקות.',
                    'Pick one axis from your last dance, touch one concept that stood out, and jot a short line in the notes step. It takes less than two minutes.',
                  )}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={startReflection}
                  className="flex flex-col items-start gap-1.5 rounded-2xl border-2 border-[#3B6978] bg-[#3B6978] p-4 text-start text-white shadow-xs transition-colors hover:bg-[#2C525E]"
                >
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                    <PlusCircle className="h-4 w-4" />
                    <span>{tr('התחל רפלקציה עכשיו', 'Start Reflecting Now')}</span>
                  </span>
                  <span className="text-xs text-white/90">
                    {tr(
                      'מעבר ישיר למסך +תעוד לבחירת ציר ומושג ראשון.',
                      'Jump straight into +Log to explore one axis and note an insight.',
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={openHereAndNow}
                  className="flex flex-col items-start gap-1.5 rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 text-start text-[#264653] transition-colors hover:border-[#0EA5E9] hover:bg-[#F0F9FF]"
                >
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1]">
                    <Compass className="h-4 w-4" />
                    <span>{tr('כוונון קצר לפני (כאן ועכשיו)', 'Quick Check-In First')}</span>
                  </span>
                  <span className="text-xs text-[#5C6B70]">
                    {tr(
                      'עצירה קצרה לחישת הטון בגוף לפני הכתיבה.',
                      'A brief somatic check-in to sense your tone before writing.',
                    )}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Clean Footer Navigation */}
        <div className="flex items-center justify-between gap-2 border-t-2 border-[#3B6978]/15 bg-[#FCFBF8] px-5 py-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#5C6B70] hover:text-[#264653]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span>{tr('הקודם', 'Back')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={startReflection}
              className="text-xs font-semibold text-[#3B6978] hover:underline"
            >
              {tr('דלג והתחל לתעד', 'Skip & Start Logging')}
            </button>
          )}

          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all ${
                  idx === step ? 'w-5 bg-[#3B6978]' : 'w-2 bg-[#D6D3D1]'
                }`}
              />
            ))}
          </div>

          {step < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E]"
            >
              <span>{tr('הבא', 'Next')}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          ) : (
            <button
              type="button"
              onClick={startReflection}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>{tr('התחל רפלקציה', 'Start Reflecting')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
