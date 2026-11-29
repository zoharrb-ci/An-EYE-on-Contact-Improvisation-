import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  Layers,
  PlusCircle,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import { AppNavTab } from '../types/contactWays';

interface TelemetryRow {
  dimensionHe: string;
  dimensionEn: string;
  promptHe: string;
  promptEn: string;
  markersHe: string;
  markersEn: string;
}

const TELEMETRY_ROWS: TelemetryRow[] = [
  {
    dimensionHe: 'משקל ותנופה (Weight & Momentum)',
    dimensionEn: 'Weight & Momentum',
    promptHe: 'היכן המשקל זרם ללא מאמץ, והיכן הוא נתקע או נעצר?',
    promptEn: 'Where did weight flow effortlessly, and where did it snag or plateau?',
    markersHe: 'כוחות דחיסה מול גזירה; נקודת מגע מתגלגלת וחלקה מול הרמה סטטית.',
    markersEn: 'Compression vs. shear forces; smooth rolling point vs. static lifting.',
  },
  {
    dimensionHe: 'כבידה ורצפה (Gravity & Floor)',
    dimensionEn: 'Gravity & Floor',
    promptHe: 'באיזו מידה נשענתי על הרצפה כפרטנר שלישי במפגש?',
    promptEn: 'How much did I rely on the floor as a third partner?',
    markersHe: 'ריכוך מפרקים, שימוש במסלולי ספירלה לירידה ועלייה, ובלימת זעזועים רכה.',
    markersEn: 'Softening of joints, use of spiral pathways to descend/ascend, shock absorption.',
  },
  {
    dimensionHe: 'מרכז וקצוות (Center & Periphery)',
    dimensionEn: 'Center & Periphery',
    promptHe: 'האם התנועה התחילה ממרכז הכובד (אגן / דאן-טיאן) או מהושטת גפיים?',
    promptEn: 'Did movement initiate from my center of gravity (pelvis/dan tien) or from reaching limbs?',
    markersHe: 'הושטת יתר של זרועות וידיים, מתח בצוואר מול חיבור ואינטגרציה של הליבה.',
    markersEn: 'Over-reaching with arms/hands, neck tension, core integration.',
  },
  {
    dimensionHe: 'נשימה ומקצב (Breath & Rhythm)',
    dimensionEn: 'Breath & Rhythm',
    promptHe: 'מתי הנשימה שלי נעצרה, התקצרה, או הסתנכרנה עם הפרטנר?',
    promptEn: 'When did my breath hold, shorten, or synchronize with a partner?',
    markersHe: 'עצירת נשימה בזמן הרמות והיפוכים; סנכרון מקצב טבעי עם תנועת הפרטנר.',
    markersEn: "Breath-holding during lifts/inversions; rhythmic entrainment with a partner's cadence.",
  },
];

const PART_TABS = [
  { index: 0, shortHe: '1. הגעה וכוונה', shortEn: '1. Arrival' },
  { index: 1, shortHe: '2. טלמטריה סומטית', shortEn: '2. Telemetry' },
  { index: 2, shortHe: '3. מיפוי דיאדי', shortEn: '3. Dyadic Map' },
  { index: 3, shortHe: '4. סינתזה תקופתית', shortEn: '4. Synthesis' },
  { index: 4, shortHe: '5. עבודה שוטפת', shortEn: '5. Workflow' },
];

export const AppOnboardingGuideModal: React.FC = () => {
  const {
    isOnboardingGuideOpen,
    setOnboardingGuideOpen,
    setActiveTab,
    setReflectionModePreset,
    language,
    tr,
  } = useContactWays();

  const [step, setStep] = useState(0);
  const isHe = language === 'he';

  useEffect(() => {
    if (!isOnboardingGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOnboardingGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOnboardingGuideOpen, setOnboardingGuideOpen]);

  if (!isOnboardingGuideOpen) return null;

  const totalSteps = PART_TABS.length;

  const jumpToScreen = (tab: AppNavTab, mode?: 'quick' | 'deep') => {
    if (mode) setReflectionModePreset(mode);
    setOnboardingGuideOpen(false);
    setActiveTab(tab);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0A09]/40 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr('הדרכה ראשונית על האפליקציה', 'App Onboarding Guide')}
      onClick={() => setOnboardingGuideOpen(false)}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-[#D6D3D1] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="border-b-2 border-[#D6D3D1] bg-[#F7FAF9] px-5 py-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#0F766E]">
                <Compass className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-semibold text-[#0F766E]">
                    {tr('הדרכה ראשונית · EYE-on-CI', 'Onboarding Guide · EYE-on-CI')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">
                    {tr(`חלק ${step + 1} מתוך ${totalSteps}`, `Part ${step + 1} of ${totalSteps}`)}
                  </span>
                </div>
                <h2 className="font-display text-base font-bold text-[#0C0A09] sm:text-lg text-balance">
                  {tr(
                    'מדריך הרפלקציה והמחקר הדיאדי בקונטקט אימפרוביזציה',
                    'CI Reflection & Dyadic Inquiry Field Guide',
                  )}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOnboardingGuideOpen(false)}
              className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#57534E] hover:text-[#0C0A09]"
              aria-label={tr('סגור הדרכה', 'Close guide')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Stepper Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E7E5E4] bg-white p-1">
            {PART_TABS.map((tab) => {
              const active = step === tab.index;
              return (
                <button
                  key={tab.index}
                  type="button"
                  onClick={() => setStep(tab.index)}
                  className={`flex-1 min-w-[105px] rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0D9488] text-white shadow-2xs'
                      : 'text-[#57534E] hover:bg-[#F0FDFA] hover:text-[#0C0A09]'
                  }`}
                >
                  {isHe ? tab.shortHe : tab.shortEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-start bg-white">
          {/* PART 1: Intro + Pre-Session Grounding & Intention */}
          {step === 0 && (
            <div className="space-y-5">
              {/* Framework Intro */}
              <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-2">
                <div className="text-xs font-semibold text-[#4F46E5]">
                  {tr('מטרת המערכת והמבנה המודולרי', 'Purpose & 4-Phase Modular Framework')}
                </div>
                <p className="text-sm leading-relaxed text-[#1E293B]">
                  {tr(
                    'מלווה הרפלקציה והמסע לקונטקט אימפרוביזציה (CI) ולאינטראקציה גופנית בזוגות מחבר בין החוויה הסומטית הלא-מילולית לבין אינטגרציה קוגניטיבית מסודרת לאחר המפגש. כדי שההתבוננות תהיה ישימה מיד כיומן תרגול אישי וככלי מחקר דיאדי, המהלך בנוי מארבעה שלבים ברורים:',
                    'A reflection and journey assistant for Contact Improvisation (CI) and physical dyadic interaction bridges the gap between non-verbal somatic experience and structured post-session cognitive integration across four phases:',
                  )}
                </p>
                <div className="grid gap-2 pt-1 sm:grid-cols-2 text-xs text-[#334155]">
                  <div className="rounded-lg border border-[#DCE8F5] bg-white px-3 py-2">
                    <strong className="text-[#0F766E]">1. {tr('כוונה לפני הג׳אם', 'Pre-Jam Intention')}</strong>
                    <span className="mx-1.5 text-[#94A3B8]">·</span>
                    <span>{tr('קרקוע ומיקוד לפני עלייה למזרן', 'Arrival baseline & micro-focus')}</span>
                  </div>
                  <div className="rounded-lg border border-[#DCE8F5] bg-white px-3 py-2">
                    <strong className="text-[#2A82C5]">2. {tr('טלמטריה סומטית ומבנית', 'Somatic & Structural Telemetry')}</strong>
                    <span className="mx-1.5 text-[#94A3B8]">·</span>
                    <span>{tr('תיעוד מכניקה, כבידה ונשימה', 'Mechanics, floor, center & breath')}</span>
                  </div>
                  <div className="rounded-lg border border-[#DCE8F5] bg-white px-3 py-2">
                    <strong className="text-[#6D28D9]">3. {tr('מיפוי יחסים דיאדי', 'Dyadic Relational Mapping')}</strong>
                    <span className="mx-1.5 text-[#94A3B8]">·</span>
                    <span>{tr('יוזמה, הקשבה, גבולות ותיקון', 'Listening, boundaries & repair')}</span>
                  </div>
                  <div className="rounded-lg border border-[#DCE8F5] bg-white px-3 py-2">
                    <strong className="text-[#D97706]">4. {tr('סינתזת דפוסים לאורך זמן', 'Longitudinal Pattern Synthesis')}</strong>
                    <span className="mx-1.5 text-[#94A3B8]">·</span>
                    <span>{tr('סקירה כל 4–6 מפגשים', 'Periodic review every 4–6 sessions')}</span>
                  </div>
                </div>
              </div>

              {/* Phase 1 Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F766E] sm:text-lg">
                    {tr(
                      'שלב 1: קרקוע וכוונה לפני מפגש (The "Arrival")',
                      '1. Pre-Session Grounding & Intention (The "Arrival")',
                    )}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {tr(
                      'רגע לפני שעולים למזרן, קביעת קו בסיס (Baseline) עוזרת להבחין בין הרגלים אוטומטיים לבין נוכחות חיה ואמיתית.',
                      'Before stepping onto the floor, establishing a baseline helps distinguish between habitual patterns and genuine presence.',
                    )}
                  </p>
                </div>

                {/* Somatic Baseline */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                    <div className="text-xs font-bold text-[#1E293B]">
                      {tr('טונוס וזמינות (סולם 1–5)', 'Tone & Availability (1–5 Scale)')}
                    </div>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {tr(
                        'האם אני מגיע/ה משוריין/ת ודרוך/ה (טונוס גבוה), מרוקן/ת ועייף/ה (טונוס נמוך), או קפיצי/ת וקשוב/ה?',
                        'Am I arriving armored/guarded (high tone), collapsed/fatigued (low tone), or buoyant and responsive?',
                      )}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                    <div className="text-xs font-bold text-[#1E293B]">
                      {tr('מצב מערכת העצבים', 'Nervous System State')}
                    </div>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {tr(
                        'סימפתטי (חסר מנוחה, מהיר, מחפש תנופה) מול וגאלי-גחוני / Ventral Vagal (סקרן, מקורקע, פתוח לשקט).',
                        'Sympathetic (restless, fast, seeking momentum) vs. Ventral Vagal (curious, grounded, open to stillness).',
                      )}
                    </p>
                  </div>
                </div>

                {/* Micro-Focus / Constraint */}
                <div className="rounded-xl border border-[#DCE8F5] bg-white p-4 space-y-2.5">
                  <div className="text-xs font-bold text-[#0F766E]">
                    {tr('מיקוד זעיר / אילוץ (Micro-Focus / Constraint)', 'Micro-Focus / Constraint')}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'בחרו עדשה טכנית או תפיסתית אחת בלבד למפגש, במקום לנסות "לעשות הכל". דוגמאות:',
                      'Pick a single technical or perceptual lens for the session rather than trying to "do everything." Examples:',
                    )}
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E293B]">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                      <span>
                        {tr(
                          'מעקב אחר נקודת המגע המשתנה ללא אחיזה (Tracking the shifting point of contact without gripping).',
                          'Tracking the shifting point of contact without gripping.',
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                      <span>
                        {tr(
                          'מסירת משקל לרצפה לפני העברתו לפרטנר (Yielding weight into the floor before giving it to a partner).',
                          'Yielding weight into the floor before giving it to a partner.',
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                      <span>
                        {tr(
                          'שמירה על מודעות מרחבית היקפית בזמן ספירלות מהירות (Peripheral spatial awareness during fast spirals).',
                          'Maintaining peripheral spatial awareness during fast spirals.',
                        )}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => jumpToScreen('progress')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F766E]/35 bg-[#F0FDFA] px-4 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1]/60 whitespace-nowrap"
                  >
                    <HeartHandshake className="h-3.5 w-3.5" />
                    <span>{tr('פתח את מסך "כאן ועכשיו" להכוונה', 'Open Here & Now Check-In')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PART 2: Post-Session Somatic & Structural Telemetry */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#2A82C5] sm:text-lg">
                  {tr(
                    'שלב 2: טלמטריה סומטית ומבנית לאחר המפגש',
                    '2. Post-Session Somatic & Structural Telemetry',
                  )}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {tr(
                    'מיד לאחר הג׳אם או המעבדה — בעוד הזיכרון הפרופריוצפטי (תחושת הגוף במרחב) עדיין טרי — תעדו את המכניקה הפיזית של הריקודים דרך ארבעת הממדים הבאים:',
                    'Immediately after a jam or lab—while the proprioceptive memory is still fresh—log the physical mechanics of your dances across these four dimensions:',
                  )}
                </p>
              </div>

              <div className="space-y-3">
                {TELEMETRY_ROWS.map((row) => (
                  <div
                    key={row.dimensionEn}
                    className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-2.5"
                  >
                    <div className="text-sm font-bold text-[#1E293B]">
                      {isHe ? row.dimensionHe : row.dimensionEn}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 text-xs leading-relaxed">
                      <div className="rounded-lg border border-[#DCE8F5] bg-white p-3">
                        <div className="font-semibold text-[#2A82C5] mb-1">
                          {tr('שאלת רפלקציה (Reflective Prompt)', 'Reflective Prompt')}
                        </div>
                        <p className="text-[#1E293B]">{isHe ? row.promptHe : row.promptEn}</p>
                      </div>
                      <div className="rounded-lg border border-[#DCE8F5] bg-white p-3">
                        <div className="font-semibold text-[#0F766E] mb-1">
                          {tr('סמנים סומטיים לתשומת לב', 'Somatic Markers to Notice')}
                        </div>
                        <p className="text-[#475569]">{isHe ? row.markersHe : row.markersEn}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => jumpToScreen('reflection', 'quick')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#2A82C5]/35 bg-[#F0F7FF] px-4 py-2 text-xs font-semibold text-[#2A82C5] hover:bg-[#DCE8F5]/60 whitespace-nowrap"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>{tr('עבור למסך +תעוד לתרגול התיעוד', 'Open +Log Reflection')}</span>
                </button>
              </div>
            </div>
          )}

          {/* PART 3: Dyadic Relational Mapping */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#6D28D9] sm:text-lg">
                  {tr('שלב 3: מיפוי יחסים דיאדי (Dyadic Relational Mapping)', '3. Dyadic Relational Mapping')}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {tr(
                    'אינטראקציה גופנית בזוג היא משא ומתן מתמשך על גבולות, סוכנות (Agency) ומרכז משותף. השתמשו בשאלות אלו לבחינת השדה הבינאישי:',
                    'Dyadic physical interaction is an ongoing negotiation of boundaries, agency, and shared center. Use these prompts to examine the interpersonal field:',
                  )}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1E293B]">
                    {tr('יוזמה מול הקשבה (Initiation vs. Listening)', 'Initiation vs. Listening')}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'בריקודים שלי היום, מה היה היחס בין הצעת תנועה לבין הקשבה וקבלת הצעות? האם מיהרתי למלא חלל ריק או רגע של שקט?',
                      'In my dances today, what was the ratio of proposing movement to following/receiving proposals? Did I rush to fill empty space or stillness?',
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1E293B]">
                    {tr('בהירות גבולות (Boundary Clarity)', 'Boundary Clarity')}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'האם הצלחתי לתקשר "לא" פיזי ברור או להטות מסלול כאשר התחושה לא הייתה בטוחה או מדויקת? ואיך קיבלתי את הגבול של הפרטנר?',
                      'Was I able to communicate a clear physical "no" or redirection when a trajectory felt unsafe or unaligned? How did I receive a partner\'s boundary?',
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1E293B]">
                    {tr('"הישות השלישית" (The "Third Entity")', 'The "Third Entity"')}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'האם היה רגע שבו קבלת ההחלטות האישית התמוססה אל תוך התנופה המשותפת של הדואט? אילו תנאים אפשרו לזה לקרות?',
                      'Was there a moment where individual decision-making dissolved into the shared momentum of the duet? What conditions allowed that to happen?',
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1E293B]">
                    {tr('חיכוך ותיקון (Friction & Repair)', 'Friction & Repair')}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'כאשר רגע הרגיש מגושם, צורם או מנותק — כיצד הדואט ניווט בתוכו? האם יצאנו בפתאומיות, קפאנו, או ריככנו ובנינו מגע מחדש?',
                      'If a moment felt awkward, jarring, or disconnected, how did the duet navigate it? Did we abruptly exit, freeze, or soften and re-establish contact?',
                    )}
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => jumpToScreen('inquiries')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#6D28D9]/35 bg-[#F5F3FF] px-4 py-2 text-xs font-semibold text-[#6D28D9] hover:bg-[#EDE9FE] whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{tr('חקור עוד במסך "חקר"', 'Explore in Inquiries')}</span>
                </button>
              </div>
            </div>
          )}

          {/* PART 4: Longitudinal Journey Synthesis */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#D97706] sm:text-lg">
                  {tr(
                    'שלב 4: סינתזת מסע ארוכת-טווח (סקירה תקופתית)',
                    '4. Longitudinal Journey Synthesis (Periodic Review)',
                  )}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {tr(
                    'אחת ל־4 עד 6 מפגשים, חזרו אל התיעודים ביומן התנועה כדי לזהות הרגלים חוזרים וקצוות צמיחה חדשים:',
                    'Every 4–6 sessions, review your entries to surface recurring habits and growth edges:',
                  )}
                </p>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-2">
                  <div className="text-sm font-bold text-[#1E293B]">
                    {tr(
                      'אסטרטגיות הישרדות ונוחות אוטומטיות',
                      'Default Survival / Comfort Strategies',
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'תחת לחץ או מהירות גבוהה, מה הנטייה הראשונה של הגוף שלך?',
                      'Under pressure or high velocity, do you tend to:',
                    )}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3 text-xs pt-1">
                    <div className="rounded-lg border border-[#DCE8F5] bg-white p-2.5">
                      <strong className="text-[#D97706]">{tr('ייצוב-יתר (Over-stabilize)', 'Over-stabilize')}</strong>
                      <p className="mt-0.5 text-[#475569]">
                        {tr('להפוך לנוקשה או כבד/ה מדי.', 'Become rigid or heavy.')}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#DCE8F5] bg-white p-2.5">
                      <strong className="text-[#2A82C5]">{tr('התחמקות (Evade)', 'Evade')}</strong>
                      <p className="mt-0.5 text-[#475569]">
                        {tr('להחליק במהירות החוצה מהמגע.', 'Slip out of contact quickly.')}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#DCE8F5] bg-white p-2.5">
                      <strong className="text-[#6D28D9]">{tr('התאמת-יתר (Over-accommodate)', 'Over-accommodate')}</strong>
                      <p className="mt-0.5 text-[#475569]">
                        {tr('לקרוס במבנה האישי כדי לתמוך בפרטנר.', 'Collapse your own structure to support the partner.')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1E293B]">
                    {tr('ארכיטיפים של פרטנרים (Partner Archetypes)', 'Partner Archetypes')}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {tr(
                      'שימו לב כיצד התנועה משתנה עם גופים שונים — פרטנרים כבדים מול קלים, מהירים ואקרובטיים מול איטיים ומיקרו-סומטיים. היכן אזור הנוחות שלך, ואיזה סוג פרטנר מזמן לך את קצה הלמידה המשמעותי ביותר?',
                      'Notice how your movement changes with different bodies—heavier vs. lighter partners, fast/acrobatic movers vs. slow/micro-somatic movers. Where is your comfort zone, and which partner type triggers your biggest learning edge?',
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCE8F5] bg-[#F0F7FF]/60 p-4 space-y-1.5">
                  <div className="text-xs font-bold text-[#1D4ED8]">
                    {tr('שאלת האינטגרציה לחיי היומיום', 'Integration Question')}
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-[#1E293B]">
                    {tr(
                      '״איזו תובנה גופנית אחת מתוך הרצפה החודש רלוונטית לאופן שבו אני מתקשר/ת, מקשיב/ה או מחזיק/ה גבולות בחיי היומיום?״',
                      '“What single physical insight from the dance floor this month is relevant to how I communicate, listen, or hold boundaries in daily life?”',
                    )}
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => jumpToScreen('records')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#1D4ED8]/35 bg-[#F0F7FF] px-4 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#DCE8F5]/60 whitespace-nowrap"
                >
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{tr('סקור את יומן התנועה ומגמות 30 יום', 'Review Journal & 30-Day Trends')}</span>
                </button>
              </div>
            </div>
          )}

          {/* PART 5: How We Can Use This Together */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#0F766E] sm:text-lg">
                  {tr('איך עובדים עם המדריך הזה ביום-יום', 'How We Can Use This Together')}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {tr(
                    'האפליקציה בנויה לשמש אותך כיומן רפלקציה אינטראקטיבי לפני, תוך כדי ואחרי מפגשים וסדנאות:',
                    'You can use this space directly as your interactive reflection log and practice lab:',
                  )}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-4 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F36523]">
                      <PlusCircle className="h-4 w-4" />
                      <span>{tr('אחרי ג׳אם או שיעור', 'After a Jam or Class')}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#334155]">
                      {tr(
                        'כתבו או הדביקו בתוך מסך "+תעוד" הערות קצרות (אפילו מהכתבה קולית או נקודות גולמיות על דואט מסוים), סמנו את הצירים שנגעו בכם, ואתרו דפוסים חוזרים וכיווני חקירה מדויקים למפגש הבא.',
                        'Capture quick notes or voice-to-text bullet points inside +Log about a specific duet, organize them across the 4 axes and dyadic framework, spot recurring patterns, and pick targeted technical explorations for your next session.',
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToScreen('reflection', 'quick')}
                    className="w-full rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E] transition-colors whitespace-nowrap"
                  >
                    {tr('פתח +תעוד מהיר עכשיו', 'Open Quick +Log Now')}
                  </button>
                </div>

                <div className="rounded-xl border border-[#E7E5E4] bg-[#F7FAF9] p-4 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1]">
                      <Layers className="h-4 w-4" />
                      <span>{tr('לפני סדנה או הנחיה', 'Before a Workshop or Facilitation')}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#57534E]">
                      {tr(
                        'היעזרו במצפן 4 הצירים, 6 תרגולי ה־Scores המונחים ושאלות ה"חקר" כדי לתכנן מראש הנחיות תרגול (Scoring Prompts), חימום סומטי מותאם ומחווני התבוננות דיאדיים לקבוצה.',
                        'Use the 4 somatic axes, 6 guided Scores in Here & Now, and Inquiries to prepare scoring prompts, somatic warm-ups, or dyadic observation rubrics tailored to your group focus.',
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToScreen('progress')}
                    className="w-full rounded-xl bg-[#0369A1] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0284C7] transition-colors whitespace-nowrap"
                  >
                    {tr('למסך כאן ועכשיו ו־Scores', 'Open Here & Now & Scores')}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE8F5] bg-teal-50/45 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#0F766E] font-medium">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>
                    {tr(
                      'אפשר לחזור אל הדרכה זו בכל עת מכפתור ההדרכה במסך הראשי או מסמל ה-i העליון.',
                      'You can reopen this 5-part guide anytime from the Home screen or top info icon.',
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOnboardingGuideOpen(false)}
                  className="rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D5F58] whitespace-nowrap"
                >
                  {tr('סיים והתחל לעבוד', 'Done & Start')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Prev / Next Stepper Footer */}
        <div className="flex items-center justify-between gap-3 border-t-2 border-[#D6D3D1] bg-[#F7FAF9] px-5 py-3.5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#57534E] hover:text-[#0C0A09] disabled:opacity-40 whitespace-nowrap"
          >
            <ArrowRight className="h-3.5 w-3.5 ltr:rotate-180" />
            <span>{tr('החלק הקודם', 'Previous Part')}</span>
          </button>

          <span className="font-mono-tabular text-xs font-medium text-[#57534E]">
            {step + 1} / {totalSteps}
          </span>

          {step < totalSteps - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(totalSteps - 1, s + 1))}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
            >
              <span>{tr('לחלק הבא', 'Next Part')}</span>
              <ArrowLeft className="h-3.5 w-3.5 ltr:rotate-180" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setOnboardingGuideOpen(false)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#042F2E] whitespace-nowrap"
            >
              <span>{tr('סיום', 'Finish')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
