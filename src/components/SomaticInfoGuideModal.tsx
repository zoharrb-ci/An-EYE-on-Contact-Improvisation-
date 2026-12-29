import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Info,
  Layers,
  ListTree,
  PlusCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import {
  AppNavTab,
  GuideSectionKey,
  MASTER_MATRIX_APP_URL,
  ReflectionAxisId,
  SomaticGuideTopicId,
} from '../types/contactWays';
import { useActiveMatrixSet } from '../hooks/useActiveMatrixSet';
import { appendLangQuery, pickCuratedList, pickCuratedString } from '../i18n/languages';
import { SomaticAxisVisual } from './SomaticAxisVisual';

type SectionFilter = 'all' | GuideSectionKey;
type GuideHubMode = 'landing' | 'overview' | 'quickstart' | 'full_index';

const SECTION_TABS: Array<{
  id: SectionFilter;
  labelHe: string;
  labelEn: string;
}> = [
  { id: 'all', labelHe: 'הכל', labelEn: 'All' },
  { id: 'philosophy', labelHe: 'תפיסה, מסכים ומסלולים', labelEn: 'Philosophy & Screens' },
  { id: 'axes_matrix', labelHe: '4 צירים ו-120 מושגים', labelEn: '4 Axes & 120 Concepts' },
  { id: 'scores', labelHe: 'ספריית התרגולים (Scores)', labelEn: 'Guided Scores' },
  { id: 'manager', labelHe: 'סטודיו מנהל', labelEn: 'Manager Studio' },
];

const TAB_LABELS: Record<AppNavTab, { he: string; en: string }> = {
  home: { he: 'ראשי', en: 'Home' },
  reflection: { he: '+תעוד', en: '+Log' },
  records: { he: 'יומן תנועה', en: 'Journal' },
  inquiries: { he: 'חקר', en: 'Inquiries' },
  progress: { he: 'כאן ועכשיו', en: 'Here & Now' },
  profile: { he: 'פרופיל', en: 'Profile' },
  manager: { he: 'סטודיו מנהל', en: 'Manager Studio' },
};

const QUICK_START_TOTAL_STEPS = 3;

export const SomaticInfoGuideModal: React.FC = () => {
  const {
    activeGuideTopic,
    openGuideTopic,
    closeGuideTopic,
    executeGuideAction,
    guideTopics,
    activeTab,
    setActiveTab,
    setReflectionModePreset,
    openProfileSetSelector,
    isActiveManager,
    language,
    pickText,
    tr,
  } = useContactWays();

  const { activeSet, activeAxes, projectedParameters, projectedParametersByAxis } =
    useActiveMatrixSet();

  const [hubMode, setHubMode] = useState<GuideHubMode>('landing');
  const [quickStartStep, setQuickStartStep] = useState(0);
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isHe = language === 'he';

  useEffect(() => {
    if (!activeGuideTopic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeGuideTopic();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGuideTopic, closeGuideTopic]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guideTopics.filter((t) => {
      const section = t.guideSection || 'philosophy';
      const matchesSection = sectionFilter === 'all' || section === sectionFilter;
      if (!matchesSection) return false;
      if (!q) return true;
      const haystack = [
        t.titleHe,
        t.titleEn,
        t.subtitleHe,
        t.subtitleEn,
        t.goalHe || '',
        t.goalEn || '',
        t.mechanismHe || '',
        t.mechanismEn || '',
        t.explanationHe,
        t.explanationEn,
        ...t.practicalTipsHe,
        ...t.practicalTipsEn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [guideTopics, searchQuery, sectionFilter]);

  // When activeGuideTopic opens or changes:
  // - If opened via 'GUIDE_APP_OVERVIEW' (main header / home guide button), open the Landing Hub selector ("פתיח המדריך")
  // - If opened via a specific screen or axis info button, jump directly to that topic in the Full Guide while keeping the top mode selector available
  useEffect(() => {
    if (!activeGuideTopic) return;
    if (activeGuideTopic === 'GUIDE_APP_OVERVIEW') {
      setHubMode('landing');
    } else {
      setHubMode('full_index');
    }
    const targetExists = filteredTopics.some((t) => t.id === activeGuideTopic);
    if (!targetExists) {
      setSectionFilter('all');
      setSearchQuery('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGuideTopic]);

  if (!activeGuideTopic) return null;

  const topic = guideTopics.find((t) => t.id === activeGuideTopic) || guideTopics[0];
  const activeScreenLabel = tr(TAB_LABELS[activeTab].he, TAB_LABELS[activeTab].en);
  const activeSectionMeta =
    SECTION_TABS.find((s) => s.id === (topic.guideSection || 'philosophy')) || SECTION_TABS[1];

  const getSectionCount = (id: SectionFilter) =>
    id === 'all'
      ? guideTopics.length
      : guideTopics.filter((t) => (t.guideSection || 'philosophy') === id).length;

  const handleStartReflectionNow = () => {
    setReflectionModePreset('quick');
    setActiveTab('reflection');
    closeGuideTopic();
  };

  const handleOpenHereAndNow = () => {
    setActiveTab('progress');
    closeGuideTopic();
  };

  const handleSelectTopicInFullGuide = (topicId: SomaticGuideTopicId) => {
    openGuideTopic(topicId);
    setHubMode('full_index');
  };

  const modePills: Array<{
    id: GuideHubMode;
    labelHe: string;
    labelEn: string;
    Icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'landing', labelHe: 'פתיח ובחירה', labelEn: 'Guide Hub', Icon: Compass },
    { id: 'overview', labelHe: '1. הקדמה ותפקיד האפליקציה', labelEn: '1. App Overview & Role', Icon: Info },
    { id: 'quickstart', labelHe: '2. מדריך מהיר להתחלה', labelEn: '2. Quick-Start Guide', Icon: Sparkles },
    { id: 'full_index', labelHe: '3. מדריך מלא (אינדקס וחיפוש)', labelEn: '3. Full Guide & Search', Icon: ListTree },
  ];

  const quickStartStepLabels = [
    tr('1. רגע להקשיב', '1. Pause & Notice'),
    tr('2. 4 צירים בקצב שלך', '2. 4 Axes at Your Pace'),
    tr('3. מתחילים ברפלקציה', '3. Begin Reflecting'),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#264653]/35 p-3 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr('מדריך ועזרה — EYE-on-CI', 'EYE-on-CI Guide & Help')}
      onClick={closeGuideTopic}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#3B6978]/15 bg-[#FCFBF8] shadow-[0_24px_60px_rgba(38,70,83,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hub Header with 3-Path Mode Selector */}
        <div className="border-b border-[#3B6978]/10 bg-[#FCFBF8] px-5 pt-4 pb-0 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#3B6978]/20 bg-[#3B6978]/[0.06] text-[#3B6978]">
                <Compass className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6B70]">
                  <span className="font-semibold text-[#3B6978]">
                    {tr('מדריך ועזרה — EYE-on-CI', 'EYE-on-CI Guide & Help Center')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {tr('מסך נוכחי:', 'Current view:')}{' '}
                    <strong className="text-[#264653]">{activeScreenLabel}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={appendLangQuery(MASTER_MATRIX_APP_URL, language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2D6A8F] hover:underline"
                  >
                    <span>{tr('מאגר ידע', 'Knowledge Base')}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <h2 className="font-display truncate text-base font-bold text-[#264653] sm:text-lg">
                  {tr(
                    'בחר מסלול הדרכה: הקדמה קצרה · מדריך מהיר להתחלה · מדריך מלא עם אינדקס וחיפוש',
                    'Choose Guide Path: Short Intro · Quick-Start Guide · Full Guide with Index & Search',
                  )}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={closeGuideTopic}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#3B6978]/15 bg-white/80 text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:text-[#264653]"
              aria-label={tr('סגור', 'Close')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Always-accessible Guide Path Switcher — Clean Text-Only Tabs */}
          <div className="flex flex-wrap items-center gap-5">
            {modePills.map(({ id, labelHe, labelEn, Icon }) => {
              const active = hubMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setHubMode(id)}
                  className={`inline-flex items-center gap-1.5 pb-2.5 text-xs transition-colors whitespace-nowrap border-b-2 -mb-px ${
                    active
                      ? 'border-[#D8A458] font-bold text-[#264653]'
                      : 'border-transparent font-medium text-[#5C6B70] hover:text-[#264653]'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#D8A458]' : ''}`} />
                  <span>{tr(labelHe, labelEn)}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Section Filter Bar (shown when in Full Guide mode) */}
          {hubMode === 'full_index' && (
            <div className="flex flex-col gap-2.5 pt-2 pb-3 border-t border-[#3B6978]/10 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative min-w-[220px] lg:w-72">
                <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#5C6B70]/70" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tr(
                    'חיפוש במדריך (צירים, מושגים, תרגולים, מסכים)...',
                    'Search guide topics...',
                  )}
                  className="w-full rounded-2xl border border-[#3B6978]/15 bg-white/80 py-1.5 ps-8 pe-7 text-xs text-[#222B2E] focus:border-[#3B6978] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute top-1/2 end-2 -translate-y-1/2 text-[#5C6B70] hover:text-[#264653]"
                    aria-label={tr('נקה חיפוש', 'Clear search')}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {SECTION_TABS.map((sec) => {
                  const active = sectionFilter === sec.id;
                  const count = getSectionCount(sec.id);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setSectionFilter(sec.id)}
                      className={`inline-flex items-center gap-1 pb-1 text-xs transition-colors whitespace-nowrap border-b-2 ${
                        active
                          ? 'border-[#D8A458] text-[#264653] font-bold'
                          : 'border-transparent text-[#5C6B70] font-medium hover:text-[#264653]'
                      }`}
                    >
                      <span>{tr(sec.labelHe, sec.labelEn)}</span>
                      <span className="font-mono-tabular text-[11px] opacity-75">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ============================================================
            MODE 0: LANDING HUB ("פתיח למדריך") — Choose between 3 paths
           ============================================================ */}
        {hubMode === 'landing' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-white">
            <div className="rounded-2xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-4 sm:p-5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B6978]">
                <Compass className="h-4 w-4" />
                <span>{tr('פתיח למדריך EYE-on-CI', 'Welcome to the EYE-on-CI Guide')}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#264653] sm:text-xl">
                {tr(
                  'איך תרצה להכיר או להעמיק באפליקציה היום?',
                  'How would you like to explore the application today?',
                )}
              </h3>
              <p className="text-sm leading-relaxed text-[#222B2E]">
                {tr(
                  'בחר אחת משלוש האפשרויות שלפניך — החל מהקדמה קצרה על מהות הכלי, דרך הדרכה מהירה ומזמינה להתחלת רפלקציה, ועד למדריך המלא הכולל אינדקס נושאים וחיפוש.',
                  'Choose one of the three paths below — from a short overview of the app and its purpose, to an inviting quick-start reflection guide, or the full searchable reference guide.',
                )}
              </p>
            </div>

            {/* 3 Selection Cards */}
            <div className="grid gap-4 md:grid-cols-3">
              {/* Option 1: Short General Introduction */}
              <button
                type="button"
                onClick={() => setHubMode('overview')}
                className="group flex flex-col justify-between rounded-2xl border-2 border-[#0EA5E9] bg-[#F0F9FF] p-5 text-start transition-all hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0EA5E9] bg-white text-[#0369A1]">
                      <Info className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tabular rounded-lg bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0369A1]">
                      {tr('אפשרות 1', 'Option 1')}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-[#264653]">
                    {tr('הקדמה כללית וקצרה על האפליקציה ותפקידה', 'Short General Introduction & App Role')}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#5C6B70]">
                    {tr(
                      'מהי EYE-on-CI, למי היא מיועדת, מודל הוויסות Under ↔ Flow ↔ Over ללא ציונים, וסקירה תמציתית של 4 צירי המטריצה ו־6 מסכי האפליקציה.',
                      'What EYE-on-CI is, its non-judgmental Under ↔ Flow ↔ Over compass, the 4 Matrix axes, and a clear map of the app screens.',
                    )}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0369A1] group-hover:underline">
                  <span>{tr('קרא הקדמה קצרה', 'Read Short Introduction')}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </div>
              </button>

              {/* Option 2: Quick-Start Guide */}
              <button
                type="button"
                onClick={() => {
                  setQuickStartStep(0);
                  setHubMode('quickstart');
                }}
                className="group flex flex-col justify-between rounded-2xl border-2 border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-5 text-start transition-all hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#3B6978]/35 bg-white text-[#3B6978]">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tabular rounded-lg bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#3B6978]">
                      {tr('אפשרות 2 · מומלץ להתחלה', 'Option 2 · Recommended')}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-[#264653]">
                    {tr('מדריך מהיר להתחלה', 'Quick-Start Guide to Begin')}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#5C6B70]">
                    {tr(
                      'הדרכה קצרה ומזמינה ב־3 צעדים פשוטים שמראה איך לבחור ציר אחד, לפתוח את רמת "היכרות", להזיז מחוון ולהתחיל ברפלקציה ראשונה תוך דקה.',
                      'An inviting 3-step walkthrough showing how to pick one axis, open the Intro tier, slide gently, and log your first reflection in one minute.',
                    )}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#3B6978] group-hover:underline">
                  <span>{tr('פתח מדריך מהיר להתחלה', 'Open Quick-Start Guide')}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </div>
              </button>

              {/* Option 3: Full Guide with Index & Search */}
              <button
                type="button"
                onClick={() => setHubMode('full_index')}
                className="group flex flex-col justify-between rounded-2xl border-2 border-[#D8A458]/45 bg-[#FBF5EA] p-5 text-start transition-all hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D8A458]/45 bg-white text-[#9E6F2B]">
                      <ListTree className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tabular rounded-lg bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#9E6F2B]">
                      {tr('אפשרות 3 · {count} פרקים', 'Option 3 · {count} Topics', {
                        count: guideTopics.length,
                      })}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-[#264653]">
                    {tr('מדריך מלא עם אינדקס וחיפוש', 'Full Guide with Index & Search')}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#5C6B70]">
                    {tr(
                      'אינדקס מפורט וחיפוש חופשי בכל פרקי המדריך: 4 צירי המטריצה ו־120 המושגים (היכרות · מתקדם · חקר), 6 תרגולי ה־Scores, כל מסכי האפליקציה וסטודיו המנהל.',
                      'Full searchable reference index across all 4 Matrix axes & 120 concepts (Intro · Advanced · Research), 6 Guided Scores, app screens, and Manager Studio.',
                    )}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#9E6F2B] group-hover:underline">
                  <span>{tr('עבור למדריך המלא ולאינדקס', 'Open Full Guide & Index')}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </div>
              </button>
            </div>

            {/* Quick Search Shortcut directly from Landing */}
            <div className="rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-[#264653]">
                  {tr('רוצה לקפוץ ישר לתיעוד או לחפש מושג ספציפי?', 'Want to jump straight to logging or search a specific topic?')}
                </div>
                <div className="text-xs text-[#5C6B70]">
                  {tr(
                    'כל שינוי או עדכון באפליקציה ובמטריצת 4 הצירים (120 מושגים) מעודכן כאן בזמן אמת.',
                    'Every structural or content update across the 4-axis / 120-concept Matrix is reflected here automatically.',
                  )}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleStartReflectionNow}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>{tr('התחל רפלקציה (+תעוד)', 'Start Reflection (+Log)')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHubMode('full_index')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#264653] hover:bg-[#3B6978]/[0.06] whitespace-nowrap"
                >
                  <Search className="h-3.5 w-3.5 text-[#3B6978]" />
                  <span>{tr('חיפוש באינדקס המלא', 'Search Full Index')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            MODE 1: SHORT GENERAL INTRODUCTION ("הקדמה כללית וקצרה על האפליקציה ותפקידה")
           ============================================================ */}
        {hubMode === 'overview' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-white">
            <div className="rounded-2xl border border-[#0EA5E9] bg-[#F0F9FF] p-5 space-y-2">
              <span className="text-xs font-bold text-[#0369A1]">
                {tr('הקדמה כללית וקצרה', 'Short General Introduction')}
              </span>
              <h3 className="font-display text-lg font-bold text-[#264653] sm:text-xl">
                {tr(
                  'מהי EYE-on-CI ומה תפקידה?',
                  'What is EYE-on-CI and what is its role?',
                )}
              </h3>
              <p className="text-sm leading-relaxed text-[#222B2E]">
                {tr(
                  'EYE-on-CI היא מלווה למידה דיגיטלי לרקדנים, מתרגלים ומנחים של קונטקט אימפרוביזציה. תפקידה להעניק מרחב שקט, רך ולא-שיפוטי לעצור לרגע לפני או אחרי מפגש תנועה — ולהתבונן במה שהגוף חווה במגע, במשקל, בזמן ובגבולות.',
                  'EYE-on-CI is a digital learning companion for Contact Improvisation dancers, practitioners, and teachers. Its role is to offer a quiet, non-judgmental space before or after a dance session to observe what your body experienced across weight, touch, time, and boundaries.',
                )}
              </p>
            </div>

            {/* Core Role & Tri-Polar Principle */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-2.5">
                <h4 className="font-display text-sm font-bold text-[#264653]">
                  {tr('ויסות תלת-קוטבי במקום ציונים (Under ↔ Flow ↔ Over)', 'Tri-Polar Regulation Instead of Grades (Under ↔ Flow ↔ Over)')}
                </h4>
                <p className="text-xs leading-relaxed text-[#222B2E]">
                  {tr(
                    'במקום לדרג את עצמך בציון מ־1 עד 10, האפליקציה מזהה שכל קושי בתנועה נוטה לאחד משני קטבים: תת-תגובה (Under — החזקה עצמית, קפיאה, היסוס או ויתור על גבול) או תגובת יתר (Over — קריסת משקל, דחיפה, הצפה או נוקשות). במרכז נמצא ה־Flow (0) — נוכחות קשובה, מגיבה וזורמת.',
                    'Rather than scoring yourself 1–10, the app recognizes two natural polar tendencies: Under-response (holding back, bracing, appeasement) and Over-response (dumping weight, pushing, flooding). In the center lives Flow (0) — responsive, poised presence.',
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-[#264653]">
                    {tr(
                      'הסט הפעיל: {setName} (4 צירים · {count} פרמטרים)',
                      'Active Set: {setName} (4 Axes · {count} Concepts)',
                      {
                        setName: pickText(activeSet.name),
                        count: projectedParameters.length,
                      },
                    )}
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      closeGuideTopic();
                      openProfileSetSelector();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/35 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.06]"
                  >
                    <Layers className="h-3 w-3" />
                    <span>{tr('החלף סט בפרופיל', 'Switch Set in Profile')}</span>
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-[#222B2E]">
                  {tr(
                    'האפליקציה תומכת בסטים מרובים של 4 צירים מתוך מאגר פרמטרים אחוד (Schema v2). בסט הפעיל כעת מכסות הרמות לכל ציר הן: היכרות (עד {tier1}), הרחבה (עד {tier2}) וחקר (עד {tier3}). מעבר בין סטים בפרופיל שומר במלואו על כל ההיסטוריה והיומנים שלך.',
                    'The app supports multiple 4-axis sets drawn from a unified parameter pool (Schema v2). In the active set, tier quotas per axis are Intro (up to {tier1}), Expansion (up to {tier2}), and Research (up to {tier3}). Switching sets in Profile preserves 100% of your journal history.',
                    {
                      tier1: activeSet.thresholds.tier1Max,
                      tier2: activeSet.thresholds.tier2Max,
                      tier3: activeSet.thresholds.tier3Max,
                    },
                  )}
                </p>
              </div>
            </div>

            {/* The 4 Matrix Axes at a Glance */}
            <div className="space-y-2.5">
              <h4 className="font-display text-sm font-bold text-[#264653]">
                {tr('4 צירי הליבה בסט הפעיל (לחץ על ציר לפירוט המלא במדריך):', 'The 4 Core Axes in the Active Set (tap any axis for its guide chapter):')}
              </h4>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {activeAxes.map((axis) => {
                  const cleanTitleHe = axis.titleHe
                    .replace(/^ציר\s+/, '')
                    .replace(/\s*\([^)]*\)\s*$/, '');
                  const axisCount = (projectedParametersByAxis[axis.type] || []).length;
                  return (
                    <button
                      key={axis.type}
                      type="button"
                      onClick={() => handleSelectTopicInFullGuide(axis.guideTopicId)}
                      style={{
                        borderColor: axis.borderColor,
                        backgroundColor: axis.bgColor,
                      }}
                      className="flex flex-col items-start rounded-xl border p-3.5 text-start transition-opacity hover:opacity-90 space-y-1"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <span
                            className="inline-flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-bold text-white shrink-0"
                            style={{ backgroundColor: axis.accentColor }}
                          >
                            {pickText(axis.letter)}
                          </span>
                          <span
                            className="font-display text-sm font-bold truncate"
                            style={{ color: axis.accentColor }}
                          >
                            {isHe ? cleanTitleHe : pickText(axis.title)}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          <span className="font-mono-tabular text-[11px] font-semibold text-[#5C6B70]">
                            {axisCount}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                            style={{ color: axis.accentColor }}
                          />
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#5C6B70]">
                        {pickText(axis.subtitle)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Screens Summary */}
            <div className="rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-2.5">
              <h4 className="font-display text-sm font-bold text-[#264653]">
                {tr('תפקיד המסכים המרכזיים באפליקציה', 'Role of Each Main Screen')}
              </h4>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3">
                  <div className="font-bold text-[#3B6978]">{tr('+תעוד', '+Log')}</div>
                  <p className="mt-1 text-[#5C6B70]">
                    {tr(
                      'רפלקציה על ציר אחד בכל פעם (היכרות · מתקדם · חקר) ושילוב הפרמטרים בלחיצה בתוך שלב ההערות.',
                      'Single-axis reflection (Intro · Advanced · Research) with clickable parameter chips in the notes step.',
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3">
                  <div className="font-bold text-[#0369A1]">{tr('כאן ועכשיו', 'Here & Now')}</div>
                  <p className="mt-1 text-[#5C6B70]">
                    {tr(
                      'בחירת הטון הגופני ברגע זה, הפעלת אחד מ־6 תרגולי ה־Scores המודרכים ומפת הנוכחות.',
                      'Select your current bodily tone, launch one of 6 Guided Scores, and view your 4-Axis Map.',
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3">
                  <div className="font-bold text-[#9E6F2B]">{tr('יומן תנועה', 'Movement Journal')}</div>
                  <p className="mt-1 text-[#5C6B70]">
                    {tr(
                      'היסטוריית הרפלקציות ב־4 תצוגות וזיהוי 3 מושגים חוזרים ב־30 הימים האחרונים.',
                      'Saved reflection history across 4 views and Top 3 Recurring Concepts over 30 days.',
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3">
                  <div className="font-bold text-[#BE123C]">{tr('חקר', 'Inquiries')}</div>
                  <p className="mt-1 text-[#5C6B70]">
                    {tr(
                      'חיבור ישיר ל"מאגר ידע" ול"מטריצה סומטית" לצד דיאלוגים וכרטיסיות לימוד.',
                      'Direct buttons to the Knowledge Base and Somatic Matrix alongside study dialogues & flashcards.',
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Copyright & License Terms Summary */}
            <div className="rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5 text-xs">
                <div className="font-bold text-[#264653]">
                  {tr(
                    'תנאי רישיון וזכויות יוצרים (CC BY-NC-ND 4.0)',
                    'License & Copyright Terms (CC BY-NC-ND 4.0)',
                  )}
                </div>
                <p className="text-[#5C6B70]">
                  {tr(
                    '© EYE-on-CI · זוהר רבינוביץ׳ — ניתן לשתף עם קרדיט, ללא מסחור וללא שינוי ונגזרות.',
                    '© EYE-on-CI · Zohar Rabinovitch — Shareable with attribution, Non-Commercial, No Derivatives.',
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectTopicInFullGuide('GUIDE_ABOUT_APP')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.06] whitespace-nowrap"
              >
                <span>{tr('אודות ותנאי הרישיון המלאים', 'Full About & License')}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </button>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3B6978]/15 pt-4">
              <button
                type="button"
                onClick={() => setHubMode('landing')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#5C6B70] hover:text-[#264653]"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                <span>{tr('חזרה לפתיח המדריך', 'Back to Guide Hub')}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuickStartStep(0);
                    setHubMode('quickstart');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] px-3.5 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/12"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{tr('למדריך המהיר להתחלה', 'Quick-Start Guide')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHubMode('full_index')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E]"
                >
                  <ListTree className="h-3.5 w-3.5" />
                  <span>{tr('למדריך המלא ולאינדקס', 'Full Guide & Index')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            MODE 2: QUICK-START GUIDE ("מדריך מהיר להתחלה")
           ============================================================ */}
        {hubMode === 'quickstart' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-white">
            {/* 3 Step Tabs — Clean Text-Only Tabs */}
            <div className="flex items-center gap-6 border-b border-[#3B6978]/10">
              {quickStartStepLabels.map((label, idx) => {
                const active = quickStartStep === idx;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setQuickStartStep(idx)}
                    className={`pb-2.5 text-xs transition-colors border-b-2 -mb-px ${
                      active
                        ? 'border-[#D8A458] font-bold text-[#264653]'
                        : 'border-transparent font-medium text-[#5C6B70] hover:text-[#264653]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {quickStartStep === 0 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-4 sm:p-5 space-y-2">
                  <span className="text-xs font-bold text-[#3B6978]">
                    {tr('צעד 1 מתוך 3 · רפלקציה ללא שיפוטיות', 'Step 1 of 3 · Non-Judgmental Reflection')}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#264653]">
                    {tr('עוצרים לרגע ומקשיבים למה שפגש את הגוף', 'Pause for a Moment and Listen to the Body')}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#222B2E]">
                    {tr(
                      'אין כאן ציונים ואין חובה למלא הכל. אחרי ג׳אם, שיעור או דואט — בוחרים רגע אחד שהשאיר רושם בגוף ובודקים היכן הוא נע על המנעד התלת-קוטבי:',
                      'There are no grades and no obligation to fill everything out. After a jam, class, or duet — notice one moment that stayed in your body along the tri-polar slider:',
                    )}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3.5">
                    <div className="font-mono-tabular text-sm font-bold text-[#9E6F2B]">Under (-5..-1)</div>
                    <div className="mt-1 font-semibold text-[#264653]">
                      {tr('תת-תגובה / החזקה', 'Under-Response / Holding')}
                    </div>
                    <p className="mt-1 text-[#5C6B70]">
                      {tr('מעט מדי — היסוס, נוקשות, ריחוק או ויתור שקט על גבול.', 'Too little — hesitation, stiffness, distance, or silent compliance.')}
                    </p>
                  </div>
                  <div className="rounded-xl border-2 border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-3.5">
                    <div className="font-mono-tabular text-sm font-bold text-[#3B6978]">Flow (0)</div>
                    <div className="mt-1 font-semibold text-[#264653]">
                      {tr('נקודת האמצע המווסתת', 'Regulated Center Flow')}
                    </div>
                    <p className="mt-1 text-[#222B2E]">
                      {tr('נוכחות ערה, משקל רספונסיבי, קשב הדדי וגבולות בהירים.', 'Alert presence, responsive weight, mutual listening, and clear boundaries.')}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3.5">
                    <div className="font-mono-tabular text-sm font-bold text-[#BE123C]">Over (+1..+5)</div>
                    <div className="mt-1 font-semibold text-[#264653]">
                      {tr('תגובת יתר / עודף', 'Over-Response / Excess')}
                    </div>
                    <p className="mt-1 text-[#5C6B70]">
                      {tr('יותר מדי — הפלת משקל, דחיפה, פזיזות או הצפה רגשית.', 'Too much — dumping weight, pushing, rushing, or emotional flooding.')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {quickStartStep === 1 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#0EA5E9] bg-[#F0F9FF] p-4 sm:p-5 space-y-2">
                  <span className="text-xs font-bold text-[#0369A1]">
                    {tr('צעד 2 מתוך 3 · ציר אחד ורמת היכרות', 'Step 2 of 3 · One Axis & Intro Tier')}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#264653]">
                    {tr('בוחרים ציר אחד ופותחים את חץ רמת "היכרות"', 'Pick One Axis and Tap the Blinking "Intro" Arrow')}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#222B2E]">
                    {tr(
                      'במסך +תעוד מופיע בכל פעם ציר אחד מתוך 4 צירי המטריצה. כשאף רמה אינה פתוחה, חץ הפתיחה של רמת "היכרות" מהבהב בעדינות — לחץ עליו כדי לחשוף 3 מושגי יסוד ראשונים:',
                      'In +Log, one axis appears at a time. When no tier is open, the "Intro" arrow gently pulses — tap it to reveal 3 foundational concepts:',
                    )}
                  </p>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {activeAxes.map((axis) => {
                    const cleanTitleHe = axis.titleHe
                      .replace(/^ציר\s+/, '')
                      .replace(/\s*\([^)]*\)\s*$/, '');
                    const introConcepts = (projectedParametersByAxis[axis.type] || [])
                      .slice(0, Math.min(3, activeSet.thresholds.tier1Max))
                      .map((p) => pickText(p.title))
                      .join(' · ');
                    return (
                      <div
                        key={axis.type}
                        style={{
                          borderColor: axis.borderColor,
                          backgroundColor: axis.bgColor,
                        }}
                        className="rounded-xl border p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-bold text-white shrink-0"
                            style={{ backgroundColor: axis.accentColor }}
                          >
                            {pickText(axis.letter)}
                          </span>
                          <span
                            className="font-display text-sm font-bold"
                            style={{ color: axis.accentColor }}
                          >
                            {isHe ? cleanTitleHe : pickText(axis.title)}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-[#264653]">
                          {tr('מושגי היכרות:', 'Intro concepts:')} {introConcepts}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {quickStartStep === 2 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] p-4 sm:p-5 space-y-2">
                  <span className="text-xs font-bold text-[#3B6978]">
                    {tr('צעד 3 מתוך 3 · הערות ושמירה', 'Step 3 of 3 · Notes & Saving')}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#264653]">
                    {tr('משלבים את המושגים בהערות בלחיצה אחת ומתחילים!', 'Tap Parameter Chips into Your Notes and Begin!')}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#222B2E]">
                    {tr(
                      'בתחתית מסך התיעוד תמצא את תיבת "פרטי מפגש ותובנות". כל הפרמטרים שנגעת בהם יופיעו שם כתגיות מוכנות — לחיצה על כל תגית מוסיפה את שם המושג ישירות לתוך הערות הרפלקציה שלך.',
                      'At the bottom of +Log, open "Session Details & Insights". Every concept you touched appears as a clickable chip — tap it to insert its name straight into your reflection notes.',
                    )}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleStartReflectionNow}
                    className="flex flex-col items-start gap-1.5 rounded-2xl border-2 border-[#3B6978] bg-[#3B6978] p-4 text-start text-white shadow-xs transition-colors hover:bg-[#2C525E]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                      <PlusCircle className="h-4 w-4" />
                      <span>{tr('התחל רפלקציה ראשונה עכשיו (+תעוד)', 'Start Your First Reflection Now (+Log)')}</span>
                    </span>
                    <span className="text-xs text-white/90">
                      {tr(
                        'מעבר ישיר למסך התיעוד לבחירת ציר ומושג ראשון.',
                        'Jump straight to +Log to pick an axis and log your first insight.',
                      )}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenHereAndNow}
                    className="flex flex-col items-start gap-1.5 rounded-2xl border border-[#0EA5E9] bg-[#F0F9FF] p-4 text-start text-[#264653] transition-colors hover:bg-[#E0F2FE]/70"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1]">
                      <Compass className="h-4 w-4" />
                      <span>{tr('כוונון קצר לפני (כאן ועכשיו)', 'Quick Somatic Check-In First (Here & Now)')}</span>
                    </span>
                    <span className="text-xs text-[#5C6B70]">
                      {tr(
                        'בחירת טון הנוכחות בגוף והפעלת תרגול Score קצר.',
                        'Sense your current bodily tone and launch a short Guided Score.',
                      )}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Quick-Start Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3B6978]/15 pt-4">
              <button
                type="button"
                onClick={() =>
                  quickStartStep > 0
                    ? setQuickStartStep((s) => s - 1)
                    : setHubMode('landing')
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#5C6B70] hover:text-[#264653]"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                <span>
                  {quickStartStep > 0
                    ? tr('לצעד הקודם', 'Previous Step')
                    : tr('חזרה לפתיח המדריך', 'Back to Guide Hub')}
                </span>
              </button>

              <div className="flex items-center gap-2">
                {quickStartStep < QUICK_START_TOTAL_STEPS - 1 ? (
                  <button
                    type="button"
                    onClick={() => setQuickStartStep((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E]"
                  >
                    <span>{tr('הצעד הבא', 'Next Step')}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStartReflectionNow}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E]"
                  >
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span>{tr('התחל רפלקציה', 'Start Reflecting')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            MODE 3: FULL GUIDE WITH INDEX & SEARCH ("מדריך מלא עם אינדקס וחיפוש")
           ============================================================ */}
        {hubMode === 'full_index' && (
          <div className="grid flex-1 min-h-0 md:grid-cols-12">
            {/* Mobile Compact Topic Switcher */}
            <div className="border-b border-[#3B6978]/15 bg-[#FCFBF8] px-4 py-2.5 md:hidden">
              <label className="sr-only" htmlFor="mobile-guide-topic-select">
                {tr('בחר פרק באינדקס המדריך', 'Select guide topic')}
              </label>
              <select
                id="mobile-guide-topic-select"
                value={topic.id}
                onChange={(e) => openGuideTopic(e.target.value as typeof topic.id)}
                className="w-full rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-semibold text-[#264653]"
              >
                {(filteredTopics.length > 0 ? filteredTopics : guideTopics).map((t) => (
                  <option key={t.id} value={t.id}>
                    {pickCuratedString(language, t.titleHe, t.titleEn, t.translations, 'title')}
                  </option>
                ))}
              </select>
            </div>

            {/* Left Index Pane (Desktop / Tablet) */}
            <aside className="hidden md:flex md:col-span-4 flex-col border-e-2 border-[#3B6978]/15 bg-[#FCFBF8] overflow-y-auto">
              <div className="border-b border-[#3B6978]/15 bg-white px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-[#264653]">
                  {tr('אינדקס פרקי המדריך', 'Guide Topics Index')}
                </span>
                <span className="font-mono-tabular text-[11px] text-[#5C6B70]">
                  {filteredTopics.length} / {guideTopics.length}
                </span>
              </div>

              {filteredTopics.length === 0 ? (
                <div className="p-6 text-center space-y-3">
                  <p className="text-xs font-medium text-[#5C6B70]">
                    {tr('לא נמצאו נושאים התואמים לחיפוש.', 'No guide topics match your search.')}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSectionFilter('all');
                    }}
                    className="rounded-lg border border-[#3B6978]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.06]"
                  >
                    {tr('נקה חיפוש', 'Clear Search')}
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#E7E5E4]">
                  {filteredTopics.map((t) => {
                    const active = t.id === topic.id;
                    const secMeta =
                      SECTION_TABS.find((s) => s.id === (t.guideSection || 'philosophy')) ||
                      SECTION_TABS[1];
                    const axisMeta = t.axisType
                      ? activeAxes.find((a) => a.type === t.axisType)
                      : undefined;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => openGuideTopic(t.id)}
                        style={
                          active && axisMeta
                            ? {
                                borderInlineStartColor: axisMeta.accentColor,
                                backgroundColor: axisMeta.bgColor,
                              }
                            : undefined
                        }
                        className={`w-full px-4 py-3 text-start transition-colors ${
                          active
                            ? 'bg-[#3B6978]/[0.06] border-s-4 border-s-[#3B6978]'
                            : 'hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#5C6B70]">
                          <span
                            className="inline-flex items-center gap-1.5"
                            style={
                              active && axisMeta
                                ? { color: axisMeta.accentColor, fontWeight: 700 }
                                : undefined
                            }
                          >
                            {axisMeta && (
                              <span
                                className="h-2 w-2 rounded-full shrink-0"
                                style={{ backgroundColor: axisMeta.accentColor }}
                              />
                            )}
                            <span>{tr(secMeta.labelHe, secMeta.labelEn)}</span>
                          </span>
                          {t.quickActions && t.quickActions.length > 0 && (
                            <span className="font-mono-tabular text-[10px] text-[#3B6978]">
                              {t.quickActions.length} {tr('קישורים', 'links')}
                            </span>
                          )}
                        </div>
                        <div
                          className={`mt-0.5 text-xs font-semibold leading-snug ${
                            active ? 'text-[#264653]' : 'text-[#264653]'
                          }`}
                        >
                          {pickCuratedString(language, t.titleHe, t.titleEn, t.translations, 'title')}
                        </div>
                        <div className="mt-0.5 line-clamp-1 text-[11px] text-[#5C6B70]">
                          {pickCuratedString(language, t.subtitleHe, t.subtitleEn, t.translations, 'subtitle')}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </aside>

            {/* Right Detail Pane */}
            <main className="md:col-span-8 overflow-y-auto p-5 sm:p-6 space-y-5 bg-white">
              {/* Topic Heading */}
              {(() => {
                const activeAxisMeta = topic.axisType
                  ? activeAxes.find((a) => a.type === topic.axisType)
                  : undefined;
                return (
                  <div className="flex items-start gap-3.5 border-b border-[#3B6978]/15 pb-4">
                    {topic.axisType ? (
                      <SomaticAxisVisual axisType={topic.axisType} size={46} />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06] text-[#3B6978]">
                        <BookOpen className="h-5 w-5" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C6B70]">
                        <span
                          className="inline-flex items-center gap-1 font-semibold"
                          style={{ color: activeAxisMeta?.accentColor || '#3B6978' }}
                        >
                          <Layers className="h-3.5 w-3.5" />
                          {tr(activeSectionMeta.labelHe, activeSectionMeta.labelEn)}
                        </span>
                        {topic.isCurated && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#3B6978] font-semibold">
                              {tr('מעודכן מסטודיו המנהל', 'Curated Studio Topic')}
                            </span>
                          </>
                        )}
                      </div>
                      <h3
                        className="font-display mt-1 text-lg font-bold sm:text-xl"
                        style={{ color: activeAxisMeta?.accentColor || '#0C0A09' }}
                      >
                        {pickCuratedString(language, topic.titleHe, topic.titleEn, topic.translations, 'title')}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5C6B70]">
                        {pickCuratedString(language, topic.subtitleHe, topic.subtitleEn, topic.translations, 'subtitle')}
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Goal -> Mechanism Rationale Strip */}
              {(() => {
                const goalText = pickCuratedString(language, topic.goalHe, topic.goalEn, topic.translations, 'goal');
                const mechanismText = pickCuratedString(language, topic.mechanismHe, topic.mechanismEn, topic.translations, 'mechanism');
                if (!goalText && !mechanismText) return null;
                return (
                  <div className="grid gap-3 sm:grid-cols-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4">
                    {goalText && (
                      <div>
                        <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B6978]">
                          <Sparkles className="h-3.5 w-3.5" />
                          {tr('המטרה והרעיון', 'Goal & Rationale')}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#222B2E]">
                          {goalText}
                        </p>
                      </div>
                    )}
                    {mechanismText && (
                      <div className="sm:border-s sm:border-[#3B6978]/15 sm:ps-3">
                        <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0369A1]">
                          <Info className="h-3.5 w-3.5" />
                          {tr('איך זה בנוי במטריצה', 'How It Works in the Matrix')}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#222B2E]">
                          {mechanismText}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Main Explanation */}
              <div className="text-sm leading-relaxed text-[#222B2E] whitespace-pre-line">
                {pickCuratedString(language, topic.explanationHe, topic.explanationEn, topic.translations, 'explanation')}
              </div>

              {/* Live Matrix Tier Breakdown for Axis Topics */}
              {topic.axisType &&
                (['mechanics', 'perception', 'behavior', 'ethics'] as ReflectionAxisId[]).includes(
                  topic.axisType as ReflectionAxisId,
                ) &&
                (() => {
                  const axisId = topic.axisType as ReflectionAxisId;
                  const axisMeta = activeAxes.find((a) => a.type === axisId);
                  const axisParams = projectedParametersByAxis[axisId] || [];
                  const introParams = axisParams.filter((p) => p.tierLevel === 1);
                  const expansionParams = axisParams.filter((p) => p.tierLevel === 2);
                  const researchAllParams = axisParams.filter((p) => p.tierLevel === 3);
                  const researchSample = researchAllParams.slice(0, 10);
                  const researchRemaining = Math.max(0, researchAllParams.length - researchSample.length);
                  return (
                    <div
                      className="rounded-xl border p-4 space-y-3"
                      style={{
                        borderColor: axisMeta?.borderColor || '#E7E5E4',
                        backgroundColor: axisMeta?.bgColor || '#F7FAF9',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className="text-xs font-bold"
                          style={{ color: axisMeta?.accentColor || '#3B6978' }}
                        >
                          {tr(
                            'מושגי הציר בסט "{setName}" לפי רמות',
                            'Axis Concepts in "{setName}" by Tier',
                            { setName: pickText(activeSet.name) },
                          )}
                        </h4>
                        <span className="font-mono-tabular text-[11px] text-[#5C6B70]">
                          {tr('{count} מושגים', '{count} Concepts', { count: axisParams.length })}
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div>
                          <div className="font-semibold text-[#264653] mb-1">
                            {tr(
                              'רמה 1 · היכרות ({count} מושגים · עד {max})',
                              'Tier 1 · Intro ({count} concepts · up to {max})',
                              { count: introParams.length, max: activeSet.thresholds.tier1Max },
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {introParams.map((p) => (
                              <span
                                key={p.id}
                                className="rounded-lg border bg-white px-2.5 py-1 text-[11px] font-medium text-[#222B2E]"
                                style={{ borderColor: axisMeta?.borderColor || '#E7E5E4' }}
                              >
                                {pickText(p.title)}
                              </span>
                            ))}
                          </div>
                        </div>

                        {expansionParams.length > 0 && (
                          <div className="border-t border-[#3B6978]/15/80 pt-2">
                            <div className="font-semibold text-[#264653] mb-1">
                              {tr(
                                'רמה 2 · הרחבה ({count} מושגים · עד {max})',
                                'Tier 2 · Expansion ({count} concepts · up to {max})',
                                { count: expansionParams.length, max: activeSet.thresholds.tier2Max },
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {expansionParams.map((p) => (
                                <span
                                  key={p.id}
                                  className="rounded-lg border border-[#3B6978]/15 bg-white/90 px-2 py-0.5 text-[11px] text-[#5C6B70]"
                                >
                                  {pickText(p.title)}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {researchAllParams.length > 0 && (
                          <div className="border-t border-[#3B6978]/15/80 pt-2">
                            <div className="font-semibold text-[#264653] mb-1">
                              {tr(
                                'רמה 3 · חקר ({count} מושגים · עד {max})',
                                'Tier 3 · Research ({count} concepts · up to {max})',
                                { count: researchAllParams.length, max: activeSet.thresholds.tier3Max },
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {researchSample.map((p) => (
                                <span
                                  key={p.id}
                                  className="rounded-lg border border-[#3B6978]/15 bg-white/80 px-2 py-0.5 text-[11px] text-[#5C6B70]"
                                >
                                  {pickText(p.title)}
                                </span>
                              ))}
                              {researchRemaining > 0 && (
                                <span className="px-1.5 py-0.5 text-[11px] font-medium text-[#5C6B70]">
                                  {tr('+ עוד {count} בחקר', '+ {count} more in Research', {
                                    count: researchRemaining,
                                  })}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

              {/* Tri-Polar Regulation Guide */}
              {topic.ratingLevels.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-[#5C6B70]">
                    {tr(
                      'מודל ויסות תלת-קוטבי (Under ↔ Flow ↔ Over)',
                      'Tri-Polar Regulation Model (Under ↔ Flow ↔ Over)',
                    )}
                  </h4>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {topic.ratingLevels.map((lvl) => (
                      <div
                        key={lvl.range}
                        className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3"
                      >
                        <span
                          className="font-mono-tabular text-xs font-bold"
                          style={{ color: lvl.color }}
                        >
                          {lvl.range}
                        </span>
                        <div className="mt-1 text-xs font-semibold text-[#264653]">
                          {tr(lvl.labelHe, lvl.labelEn)}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C6B70]">
                          {tr(lvl.descriptionHe, lvl.descriptionEn)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Practical Prompts */}
              {pickCuratedList(language, topic.practicalTipsHe, topic.practicalTipsEn, topic.translations, 'practicalTips').length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-[#5C6B70]">
                    {tr('עקרונות ונקודות מפתח לעבודה', 'Practical Prompts & Key Notes')}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#222B2E]">
                    {pickCuratedList(language, topic.practicalTipsHe, topic.practicalTipsEn, topic.translations, 'practicalTips').map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B6978]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Reflection Question */}
              {pickCuratedString(language, topic.reflectionQuestionHe, topic.reflectionQuestionEn, topic.translations, 'reflectionQuestion') && (
                <div className="rounded-xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06] p-4">
                  <div className="text-xs font-semibold text-[#3B6978]">
                    {tr('שאלת התבוננות', 'Reflection Question')}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#264653]">
                    {pickCuratedString(language, topic.reflectionQuestionHe, topic.reflectionQuestionEn, topic.translations, 'reflectionQuestion')}
                  </p>
                </div>
              )}

              {/* Live Deep-Link Jump Actions */}
              {topic.quickActions && topic.quickActions.length > 0 && (
                <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#264653]">
                      {tr('מעבר ישיר למסכים ולכלים הרלוונטיים', 'Live Deep Links to Relevant Screens')}
                    </span>
                    {topic.quickActions.some((a) => a.target === 'manager') && !isActiveManager && (
                      <span className="text-[11px] text-[#5C6B70]">
                        {tr(
                          'סטודיו המנהל דורש התחברות כחשבון מנהל מורשה',
                          'Manager Studio requires an authorized manager account',
                        )}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {topic.quickActions.map((action, idx) => (
                      <button
                        key={`${action.target}-${idx}`}
                        type="button"
                        onClick={() => executeGuideAction(action)}
                        style={
                          action.accentColor
                            ? { backgroundColor: action.accentColor, borderColor: action.accentColor }
                            : undefined
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978] bg-[#3B6978] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                      >
                        <span>{tr(action.labelHe, action.labelEn)}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  );
};
