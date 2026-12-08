import React, { useEffect, useState } from 'react';
import { Compass, Layers, PlusCircle } from 'lucide-react';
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

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-11rem)] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center sm:py-20">
      {/* Large Enlarged Logo with Generous Breathing Space */}
      <div className="flex flex-col items-center gap-2">
        <BrandLogo
          alt={siteConfig.brandName || 'EYE-on-CI'}
          className="h-28 w-28 object-contain sm:h-36 sm:w-36"
        />
        <div className="space-y-0.5">
          <div className="font-display text-base font-bold tracking-wide text-[#0C0A09]">
            {siteConfig.brandName}
          </div>
          <div className="text-xs font-medium text-[#0F766E]">
            {tr(
              siteConfig.brandTaglineHe,
              siteConfig.brandTaglineEn || siteConfig.brandTaglineHe,
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={openProfileSetSelector}
          className="mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA]/90 px-3 py-1 text-[11px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1]/70 transition-colors"
          title={tr('לחץ להחלפת סט הצירים והפרמטרים בפרופיל', 'Click to switch Axis & Parameter Set in Profile')}
        >
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
          <span className="truncate">
            {tr('סט פעיל:', 'Active Set:')} {activeSetLabel}
          </span>
        </button>
      </div>

      {/* Rotating Every-Minute "Here & Now" Topic + Soft Quote */}
      <div className="my-12 max-w-xl space-y-4 sm:my-16">
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0F766E]">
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

        <h1 className="font-display text-lg font-bold text-[#0C0A09] sm:text-xl">
          {tr(currentQuote.titleHe, currentQuote.titleEn)}
        </h1>

        <blockquote className="text-xl font-normal italic leading-relaxed text-[#1C1917] sm:text-2xl">
          “{tr(currentQuote.quoteHe, currentQuote.quoteEn)}”
        </blockquote>
      </div>

      {/* Calm Invitation to Add a Log + Onboarding Guide + Install Shortcut Button */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xs">
        <button
          type="button"
          onClick={() => {
            setReflectionModePreset('quick');
            setActiveTab('reflection');
          }}
          className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0F766E] whitespace-nowrap"
        >
          <PlusCircle className="h-4 w-4" />
          <span>{tr('הזמנה להוספת תיעוד', 'Add Movement Reflection')}</span>
        </button>

        <button
          type="button"
          onClick={() => setOnboardingGuideOpen(true)}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#14B8A6] bg-[#F0FDFA] px-4 py-2.5 text-xs font-semibold text-[#0F766E] shadow-2xs transition-colors hover:bg-[#CCFBF1]/60 whitespace-nowrap"
        >
          <Compass className="h-4 w-4 shrink-0" />
          <span>{tr('איך מתחילים? הדרכה קצרה', 'How to Begin? Quick Guide')}</span>
        </button>

        <PWAInstallShortcut />
      </div>
    </div>
  );
};
