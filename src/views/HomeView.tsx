import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import { BrandLogo } from '../components/BrandLogo';
import { PWAInstallShortcut } from '../components/PWAInstallShortcut';
import { InfoBubbleButton } from '../components/InfoBubbleButton';

interface HereAndNowQuote {
  titleHe: string;
  titleEn: string;
  quoteHe: string;
  quoteEn: string;
}

const HERE_AND_NOW_QUOTES: HereAndNowQuote[] = [
  {
    titleHe: 'כבידה ונשיפה',
    titleEn: 'Gravity & Exhale',
    quoteHe: 'הקרקע כבר מחזיקה אותך — אפשר לתת לכתפיים להרפות אל תוך המשקל.',
    quoteEn: 'The floor already holds you — let the shoulders soften into gravity.',
  },
  {
    titleHe: 'הריקוד הקטן (Small Dance)',
    titleEn: 'The Small Dance',
    quoteHe: 'גם בעמידה שקטה הגוף רוקד מיקרו-תנועות של איזון — אין צורך להוסיף מאמץ.',
    quoteEn: 'Even in quiet standing, micro-adjustments are already dancing without effort.',
  },
  {
    titleHe: 'חישת העור 360°',
    titleEn: '360° Skin Listening',
    quoteHe: 'נקודת המגע אינה שולטת ואינה נעלמת — היא רק מקשיבה לכל הכיוונים בו־זמנית.',
    quoteEn: 'The point of contact neither steers nor vanishes — it simply listens in every direction.',
  },
  {
    titleHe: 'רגע (מתוך קילוף התפוז)',
    titleEn: 'Rega — Quiet Pause',
    quoteHe: 'בין קבלת המגע לתגובה יש מרחב של נשימה; שם נולדת בחירה חופשית.',
    quoteEn: 'Between receiving touch and answering it lives a breath; that is where choice begins.',
  },
  {
    titleHe: 'שני הנהרות ובהירות',
    titleEn: 'Two Rivers & Clarity',
    quoteHe: 'גבול ברור ועדין הוא הזמנה לאמון עמוק יותר — הן לעצמך והן לפרטנר.',
    quoteEn: 'A clear, gentle boundary is an invitation to deeper trust for both partners.',
  },
  {
    titleHe: 'סקרנות על פני ביצוע',
    titleEn: 'Curiosity Over Performance',
    quoteHe: 'כשאין יעד להרשים אליו, התנועה מוצאת את הכנות והחיוניות הפשוטות שלה.',
    quoteEn: 'When there is nothing to prove, movement finds its simplest honesty.',
  },
  {
    titleHe: 'שלום — חזרה אל המרכז',
    titleEn: 'Shalom — Return to Center',
    quoteHe: 'תמיד מותר להאט, לפגוש את הקרקע מחדש, ולהתחיל מתוך שקט נעים.',
    quoteEn: 'You may always slow down, meet the ground again, and begin from quiet ease.',
  },
  {
    titleHe: 'הפסקת הסתרה והחזקה',
    titleEn: 'Unwinding Effort',
    quoteHe: 'מקומות שבהם מתעוררת החזקה מבקשים סקרנות רכה, לא תיקון מהיר.',
    quoteEn: 'Places of holding ask for gentle curiosity rather than a quick fix.',
  },
];

export const HomeView: React.FC = () => {
  const {
    setActiveTab,
    setReflectionModePreset,
    openGuideTopic,
    setOnboardingGuideOpen,
    siteConfig,
    activeMatrixSet,
    openProfileSetSelector,
    language,
    tr,
  } = useContactWays();

  const activeSetLabel =
    language !== 'he' && language !== 'en' && activeMatrixSet.name?.[language]
      ? activeMatrixSet.name[language]!
      : tr(activeMatrixSet.nameHe, activeMatrixSet.nameEn);

  const taglineText = tr(
    siteConfig.brandTaglineHe,
    siteConfig.brandTaglineEn || siteConfig.brandTaglineHe,
  );
  const isLatinTagline = /^[A-Za-z0-9\s\-·–—&/().,'!]+$/.test(taglineText.trim());

  const [quoteIndex, setQuoteIndex] = useState<number>(
    () => Math.floor(Date.now() / 60000) % HERE_AND_NOW_QUOTES.length,
  );

  // Rotate Here & Now quote cleanly once every 60 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % HERE_AND_NOW_QUOTES.length);
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const currentQuote = HERE_AND_NOW_QUOTES[quoteIndex] || HERE_AND_NOW_QUOTES[0];

  const handleTakeToJam = () => {
    setReflectionModePreset('quick');
    setActiveTab('reflection');
  };

  const focusPrompts: Array<{
    id: string;
    labelHe: string;
    labelEn: string;
    onClick: () => void;
  }> = [
    {
      id: 'weight-transfer',
      labelHe: 'העברת משקל',
      labelEn: 'Weight Transfer',
      onClick: () => {
        setReflectionModePreset('quick');
        setActiveTab('reflection');
      },
    },
    {
      id: 'touch-listening',
      labelHe: 'מגע וקשב',
      labelEn: 'Touch & Listening',
      onClick: () => setActiveTab('inquiries'),
    },
    {
      id: 'here-and-now-breath',
      labelHe: 'כאן ועכשיו — נשימה ומיקוד',
      labelEn: 'Here & Now — Breath & Presence',
      onClick: () => setActiveTab('progress'),
    },
  ];

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-10rem)] max-w-2xl flex-col items-center justify-center px-3 py-6 text-center sm:px-6 sm:py-10">
      {/* Breathing Central Brand Focal Point */}
      <div className="flex flex-col items-center gap-1.5">
        <BrandLogo
          alt={siteConfig.brandName || 'EYE-on-CI — Digital Learning Companion'}
          className="h-44 w-44 object-contain sm:h-52 sm:w-52"
        />
        {((siteConfig.brandName &&
          siteConfig.brandName.trim().toLowerCase() !== 'eye-on-ci') ||
          !isLatinTagline) && (
          <div className="space-y-0.5">
            {siteConfig.brandName &&
              siteConfig.brandName.trim().toLowerCase() !== 'eye-on-ci' && (
                <div className="font-display text-lg font-bold tracking-wide text-[#264653] sm:text-xl">
                  {siteConfig.brandName}
                </div>
              )}
            {!isLatinTagline && taglineText && (
              <div className="text-xs font-medium text-[#3B6978]/90 sm:text-sm">
                {taglineText}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Discreet Watercolor Active Set Pill */}
      <button
        type="button"
        onClick={openProfileSetSelector}
        className="mt-4 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#3B6978]/15 bg-[#EBF1F3]/75 px-3.5 py-1 text-[11px] font-medium leading-snug text-[#3B6978] transition-colors hover:bg-[#D8E4E8]/85"
        title={tr(
          'לחץ להחלפת סט הצירים והפרמטרים בפרופיל',
          'Click to switch Axis & Parameter Set in Profile',
        )}
      >
        <Layers className="h-3 w-3 shrink-0 text-[#3B6978]/80" />
        <span>{activeSetLabel}</span>
      </button>

      {/* Central Watercolor "Here & Now" Card */}
      <section className="ci-watercolor-card mt-5 w-full max-w-xl rounded-[2rem] px-6 py-7 sm:mt-6 sm:px-9 sm:py-9">
        <div className="flex flex-col items-center space-y-4">
          {/* Rounded Here & Now Pill Tag */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6978]/15 bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#3B6978] shadow-2xs">
            <span>{tr('כאן ועכשיו', 'Here & Now')}</span>
            <InfoBubbleButton
              size="sm"
              align="center"
              title={tr('כאן ועכשיו — השראה סומטית', 'Here & Now — Somatic Inspiration')}
              description={tr(
                'בכל דקה מתחלפת כאן תזכורת סומטית רכה מתוך עקרונות הקונטקט אימפרוביזציה (כבידה, הריקוד הקטן, חישת עור 360°, שני הנהרות וקילוף התפוז) כדי לתמוך בנוכחות קשובה לפני או אחרי תנועה.',
                'Every minute, a gentle somatic reminder rotates here to support mindful presence before or after movement.',
              )}
              prompt={tr(currentQuote.quoteHe, currentQuote.quoteEn)}
              onOpenFullGuide={() => openGuideTopic('GUIDE_APP_OVERVIEW')}
              fullGuideLabel={tr('למדריך המלא ←', 'Open Full Guide →')}
            />
          </div>

          <h1 className="font-display text-balance text-xl font-bold text-[#264653] sm:text-2xl">
            {tr(currentQuote.titleHe, currentQuote.titleEn)}
          </h1>

          <blockquote className="font-quote not-italic max-w-lg text-lg font-normal leading-relaxed text-[#2F3E46] sm:text-xl sm:leading-relaxed">
            “{tr(currentQuote.quoteHe, currentQuote.quoteEn)}”
          </blockquote>

          {/* Primary Rounded Ocean-Slate CTA */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleTakeToJam}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3B6978] px-7 py-3 text-sm font-semibold text-white shadow-sm shadow-[#3B6978]/25 transition-all hover:bg-[#2C525E] active:scale-[0.98] whitespace-nowrap"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#F7EFE1]" />
              <span>{tr('אני לוקח/ת את זה לג׳אם', 'Take this to the jam')}</span>
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* Soft Focus & Movement Prompt Chips */}
      <div className="mt-6 w-full max-w-xl space-y-2.5">
        <div className="text-xs font-medium text-[#5C6B70]">
          {tr('הצעות למיקוד ותנועה', 'Focus & Movement Prompts')}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {focusPrompts.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={prompt.onClick}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#3B6978]/15 bg-[#EBF1F3]/85 px-4 py-2 text-xs font-medium text-[#264653] transition-colors hover:border-[#3B6978]/30 hover:bg-[#D8E4E8]/90 whitespace-nowrap"
            >
              {tr(prompt.labelHe, prompt.labelEn)}
            </button>
          ))}
        </div>
      </div>

      {/* Gentle Onboarding Guide Link + Subtle Bottom Install Text Link */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => setOnboardingGuideOpen(true)}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[#D8A458]/35 bg-[#F7EFE1]/80 px-5 py-2 text-xs font-semibold text-[#6D4C1D] transition-colors hover:bg-[#F7EFE1] whitespace-nowrap"
        >
          <Compass className="h-3.5 w-3.5 shrink-0 text-[#B07C34]" />
          <span>{tr('איך מתחילים? הדרכה קצרה', 'How to Begin? Quick Guide')}</span>
        </button>

        <PWAInstallShortcut variant="link" />
      </div>
    </div>
  );
};
