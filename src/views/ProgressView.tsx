import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronUp,
  Download,
  FileText,
  HeartHandshake,
  Home,
  Play,
  Plus,
  Printer,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';
import { pickCuratedString } from '../i18n/languages';
import {
  CURIOSITY_CARDS,
  HERE_AND_NOW_TONES,
  INTENTION_HORIZONS,
  SUPPORT_NEED_OPTIONS,
} from '../data/seedData';
import { GUIDED_SCORES, getToneMatchedPracticeSuggestion } from '../data/matrixData';
import { ATTACHED_PRINTABLE_PDF_DECKS } from '../data/printableQuotesData';
import { GuidedScoreId, SomaticGuideTopicId } from '../types/contactWays';
import { SomaticRadarChart } from '../components/SomaticRadarChart';
import { WeeklyActivityChart } from '../components/WeeklyActivityChart';
import { MinimalDisclosureBox } from '../components/MinimalDisclosureBox';
import { InfoBubbleButton } from '../components/InfoBubbleButton';
import { PrintableMaterialsModal } from '../components/PrintableMaterialsModal';

type ProgressSectionId =
  | 'tone'
  | 'scores'
  | 'printables'
  | 'curiosity'
  | 'intention'
  | 'map'
  | 'moments';

const SECTION_ORDER: ProgressSectionId[] = [
  'tone',
  'scores',
  'printables',
  'curiosity',
  'intention',
  'map',
  'moments',
];

const EXTENDED_SECTION_IDS: ProgressSectionId[] = [
  'curiosity',
  'intention',
  'map',
  'moments',
];

const QUICK_SCORE_IDS: GuidedScoreId[] = [
  'small_dance',
  'sensory_tuning',
  'two_rivers',
  'keluf',
  'lma_resiliency',
  'clinic_1on1',
];

export const ProgressView: React.FC = () => {
  const {
    personalJourney,
    updatePersonalJourney,
    somaticProgress,
    recommendations,
    setSelectedRecommendation,
    openScoreTimer,
    openGuideTopic,
    setActiveTab,
    language,
    localeTag,
    tr,
  } = useContactWays();

  const { activeSet, pickText } = useActiveMatrixSet();

  // Collapsed by default to prevent cognitive overload
  const [openSection, setOpenSection] = useState<ProgressSectionId | null>(null);
  const [showExtendedCards, setShowExtendedCards] = useState(false);
  const [isPrintStudioOpen, setIsPrintStudioOpen] = useState(false);
  const [printStudioInitialTab, setPrintStudioInitialTab] = useState<'builder' | 'attached'>('builder');
  const [scoresVisible, setScoresVisible] = useState(3);
  const [expandedScoreId, setExpandedScoreId] = useState<GuidedScoreId | null>(null);
  const [curiosityVisible, setCuriosityVisible] = useState(3);
  const [expandedCuriosityId, setExpandedCuriosityId] = useState<string | null>(null);
  const [matchedRecsVisible, setMatchedRecsVisible] = useState(3);
  const [momentsVisible, setMomentsVisible] = useState(3);

  const [hereAndNowNoteDraft, setHereAndNowNoteDraft] = useState(personalJourney.hereAndNowNote);
  const [statementDraft, setStatementDraft] = useState(personalJourney.statement);
  const [newMomentText, setNewMomentText] = useState('');
  const [savingSection, setSavingSection] = useState<'note' | 'intention' | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const openPrintStudio = (tab: 'builder' | 'attached' = 'builder') => {
    setPrintStudioInitialTab(tab);
    setIsPrintStudioOpen(true);
  };

  useEffect(() => {
    setHereAndNowNoteDraft(personalJourney.hereAndNowNote);
    setStatementDraft(personalJourney.statement);
  }, [personalJourney.hereAndNowNote, personalJourney.statement]);

  const activeTone =
    HERE_AND_NOW_TONES.find((t) => t.id === personalJourney.hereAndNowTone) || HERE_AND_NOW_TONES[0];
  const toneSuggestion = getToneMatchedPracticeSuggestion(personalJourney.hereAndNowTone);

  const selectedCuriosities = CURIOSITY_CARDS.filter((c) =>
    personalJourney.curiosityIds.includes(c.id),
  );
  const matchedRecommendations = recommendations.filter((rec) =>
    selectedCuriosities.some((c) => c.axisType === rec.axisType),
  );
  const supportRecommendations =
    matchedRecommendations.length > 0 ? matchedRecommendations : recommendations;

  const showToast = (msg: string) => {
    setSavedFeedback(msg);
    setTimeout(() => setSavedFeedback(null), 2600);
  };

  const toggleSection = (id: ProgressSectionId) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const handleNextSection = () => {
    if (!openSection) {
      setOpenSection(SECTION_ORDER[0]);
      return;
    }
    const idx = SECTION_ORDER.indexOf(openSection);
    const next = SECTION_ORDER[(idx + 1) % SECTION_ORDER.length];
    if (EXTENDED_SECTION_IDS.includes(next)) {
      setShowExtendedCards(true);
    }
    setOpenSection(next);
  };

  const handleSelectTone = async (toneId: (typeof HERE_AND_NOW_TONES)[number]['id']) => {
    await updatePersonalJourney({ hereAndNowTone: toneId });
  };

  const handleSaveHereAndNowNote = async () => {
    setSavingSection('note');
    try {
      await updatePersonalJourney({ hereAndNowNote: hereAndNowNoteDraft.trim() });
      showToast(tr('תמונת הכאן ועכשיו נשמרה ברכות.', 'Here & Now check-in saved.'));
    } finally {
      setSavingSection(null);
    }
  };

  const handleToggleCuriosity = async (cardId: string) => {
    const exists = personalJourney.curiosityIds.includes(cardId);
    const nextIds = exists
      ? personalJourney.curiosityIds.filter((id) => id !== cardId)
      : [...personalJourney.curiosityIds, cardId];
    await updatePersonalJourney({ curiosityIds: nextIds });
  };

  const handleAdoptCuriositySeed = async (seedText: string, cardId: string) => {
    const nextIds = personalJourney.curiosityIds.includes(cardId)
      ? personalJourney.curiosityIds
      : [...personalJourney.curiosityIds, cardId];
    setStatementDraft(seedText);
    await updatePersonalJourney({ curiosityIds: nextIds, statement: seedText });
    showToast(tr('ההשראה אומצה ככוונה הקרובה שלך.', 'Adopted as your near-term intention.'));
  };

  const handleToggleSupportNeed = async (needText: string) => {
    const exists = personalJourney.supportNeeds.includes(needText);
    const nextNeeds = exists
      ? personalJourney.supportNeeds.filter((n) => n !== needText)
      : [...personalJourney.supportNeeds, needText];
    await updatePersonalJourney({ supportNeeds: nextNeeds });
  };

  const handleSaveIntention = async () => {
    setSavingSection('intention');
    try {
      await updatePersonalJourney({ statement: statementDraft.trim() });
      showToast(tr('הכוונה הקרובה והתמיכה נשמרו.', 'Near-term intention & support saved.'));
    } finally {
      setSavingSection(null);
    }
  };

  const handleAddSupportMoment = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newMomentText.trim();
    if (!trimmed) return;
    const todayStr = new Date().toLocaleDateString(localeTag, {
      day: 'numeric',
      month: 'short',
    });
    const nextMoments = [
      { id: `sup-${Date.now()}`, text: trimmed, dateStr: todayStr },
      ...personalJourney.supportMoments,
    ].slice(0, 30);
    await updatePersonalJourney({ supportMoments: nextMoments });
    setNewMomentText('');
    showToast(tr('נוסף רגע תומך למסע שלך.', 'Supportive moment added.'));
  };

  const handleRemoveSupportMoment = async (id: string) => {
    const nextMoments = personalJourney.supportMoments.filter((m) => m.id !== id);
    await updatePersonalJourney({ supportMoments: nextMoments });
  };

  const renderSectionFooter = () => (
    <>
      <button
        type="button"
        onClick={handleNextSection}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6978]/20 bg-[#3B6978]/[0.06] px-4 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/12 whitespace-nowrap transition-colors"
      >
        <span>{tr('המשך לנושא הבא', 'Continue to Next')}</span>
        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('home')}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6978]/15 bg-white px-4 py-2 text-xs font-medium text-[#5C6B70] hover:bg-[#3B6978]/[0.06] whitespace-nowrap transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
      </button>
    </>
  );

  const anySectionOpen = openSection !== null;

  return (
    <div className="mx-auto max-w-3xl space-y-2 pb-24">
      {/* Breathable Header */}
      <section
        className={`flex flex-wrap items-center justify-between gap-3 border-b border-[#3B6978]/10 bg-transparent px-1 py-3.5 sm:px-2 ${
          anySectionOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="min-w-0">
            <h1 className="font-display truncate text-xl font-bold text-[#264653] sm:text-2xl">
              {tr('כאן ועכשיו · תרגול וסקרנות', 'Here & Now · Practice & Curiosity')}
            </h1>
            <p className="text-xs font-semibold" style={{ color: activeTone.color }}>
              {tr(activeTone.labelHe, activeTone.labelEn)}
            </p>
          </div>
          <InfoBubbleButton
            size="md"
            align="start"
            title={tr('כאן ועכשיו · תרגול וסקרנות', 'Here & Now · Practice & Curiosity')}
            description={tr(
              'דף זה מתאים תרגולים מונחים (Scores) וכרטיסיות סקרנות לתדר הנוכחות שלך כרגע, ללא ציונים או שיפוטיות. לחץ על סמל ה-i ליד כל סעיף או תרגול לבועת הסבר.',
              'Matches guided practice Scores and curiosity cards to your present-moment tone without numeric ratings. Click the i icon next to any section for an explanation bubble.',
            )}
            onOpenFullGuide={() => openGuideTopic('GUIDE_PROGRESS_RADAR')}
          />
        </div>

        <button
          type="button"
          onClick={() => openScoreTimer(toneSuggestion.scoreId, personalJourney.hereAndNowTone)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#2C525E] whitespace-nowrap transition-colors"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{tr('תרגול מותאם עכשיו', 'Matched Score')}</span>
        </button>
      </section>

      {savedFeedback && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#3B6978]/20 bg-[#3B6978]/[0.07] px-4 py-2.5 text-xs font-medium text-[#264653]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3B6978]" />
          <span>{savedFeedback}</span>
        </div>
      )}

      {/* 1. Here & Now Tone */}
      <MinimalDisclosureBox
        title={tr('איך הגוף והתחושה פוגשים את הרגע הזה?', 'Here & Now Presence Tone')}
        isOpen={openSection === 'tone'}
        onToggle={() => toggleSection('tone')}
        infoTitle={tr('איך הגוף והתחושה פוגשים את הרגע הזה?', 'Here & Now Presence Tone')}
        infoText={tr(
          'בחירת הטון העכשווי של הגוף (למשל: קרקוע ושקט, סקרנות לתנופה, או צורך בבהירות גבולות) מתאימה עבורך מיד הצעת תרגול מונחה (Score) שתומכת בוויסות שלך ברגע זה.',
          'Selecting your current bodily tone immediately tailors a guided practice Score to support your regulation right now.',
        )}
        infoPrompt={tr(toneSuggestion.reasonHe, toneSuggestion.reasonEn)}
        onInfoClick={() => openGuideTopic('GUIDE_PROGRESS_RADAR')}
        accentColor="#3B6978"
        accentBgColor="#F2F6F7"
        accentBorderColor="#3B6978"
        dimmed={anySectionOpen && openSection !== 'tone'}
        footerActions={renderSectionFooter()}
      >
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {HERE_AND_NOW_TONES.map((tone) => {
            const selected = personalJourney.hereAndNowTone === tone.id;
            return (
              <button
                key={tone.id}
                type="button"
                onClick={() => handleSelectTone(tone.id)}
                className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-start transition-colors ${
                  selected
                    ? 'border-[#3B6978] bg-[#F0F7FF]'
                    : 'border-[#3B6978]/15 bg-[#FCFBF8] hover:bg-[#F0F7FF]/60'
                }`}
              >
                <span className="text-xs font-bold" style={{ color: tone.color }}>
                  {tr(tone.labelHe, tone.labelEn)}
                </span>
                {selected && <Check className="h-3.5 w-3.5 shrink-0" style={{ color: tone.color }} />}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3.5">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-[#1E293B]">
              {tr(toneSuggestion.titleHe, toneSuggestion.titleEn)}
            </div>
            <p className="mt-0.5 text-xs text-[#475569]">
              {tr(toneSuggestion.reasonHe, toneSuggestion.reasonEn)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openScoreTimer(toneSuggestion.scoreId, personalJourney.hereAndNowTone)}
            style={{ backgroundColor: toneSuggestion.accentColor }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{tr('הפעל תרגול', 'Launch Score')}</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={hereAndNowNoteDraft}
            onChange={(e) => setHereAndNowNoteDraft(e.target.value)}
            placeholder={tr('מילה או תחושה מהרגע הזה...', 'A brief word from this moment...')}
            className="flex-1 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#3B6978] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            disabled={savingSection === 'note'}
            onClick={handleSaveHereAndNowNote}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#264653] disabled:opacity-50 whitespace-nowrap"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{tr('עדכן', 'Save')}</span>
          </button>
        </div>
      </MinimalDisclosureBox>

      {/* 2. Guided Scores Library (3 initially + More (+3)) */}
      <MinimalDisclosureBox
        title={tr('הצעות תרגול מונחות (Scores)', 'Guided Practice Scores')}
        isOpen={openSection === 'scores'}
        onToggle={() => toggleSection('scores')}
        infoTitle={tr('הצעות תרגול מונחות (Scores)', 'Guided Practice Scores')}
        infoText={tr(
          'ספריית 6 תרגולי ה-Scores של EYE-on-CI (הריקוד הקטן, כיול חושי 360°, שני הנהרות, קילוף התפוז, גמישות לאבאן וקליניקה 1-על-1) עם טיימר שלבים מובנה.',
          'Library of 6 guided Contact Improvisation Scores with a built-in step timer.',
        )}
        onInfoClick={() => openGuideTopic('SCORE_SMALL_DANCE')}
        accentColor="#0369A1"
        accentBgColor="#F0F9FF"
        accentBorderColor="#0EA5E9"
        dimmed={anySectionOpen && openSection !== 'scores'}
        footerActions={renderSectionFooter()}
      >
        <div className="space-y-2.5">
          {QUICK_SCORE_IDS.slice(0, scoresVisible).map((sid) => {
            const sc = GUIDED_SCORES[sid];
            const scoreGuideId = `SCORE_${sid.toUpperCase()}` as SomaticGuideTopicId;
            return (
              <MinimalDisclosureBox
                key={sid}
                title={tr(sc.titleHe, sc.titleEn)}
                isOpen={expandedScoreId === sid}
                onToggle={() => setExpandedScoreId((prev) => (prev === sid ? null : sid))}
                infoTitle={tr(sc.titleHe, sc.titleEn)}
                infoText={tr(sc.subtitleHe, sc.subtitleEn)}
                onInfoClick={() => openGuideTopic(scoreGuideId)}
                accentColor={sc.accentColor}
                dimmed={expandedScoreId !== null && expandedScoreId !== sid}
                className="rounded-xl"
              >
                <p className="text-xs leading-relaxed text-[#475569]">
                  {tr(sc.subtitleHe, sc.subtitleEn)}
                </p>
                <button
                  type="button"
                  onClick={() => openScoreTimer(sid, personalJourney.hereAndNowTone)}
                  style={{ backgroundColor: sc.accentColor }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>{tr('הפעל טיימר תרגול', 'Launch Score Timer')}</span>
                </button>
              </MinimalDisclosureBox>
            );
          })}
        </div>

        {scoresVisible < QUICK_SCORE_IDS.length && (
          <button
            type="button"
            onClick={() => setScoresVisible((c) => Math.min(QUICK_SCORE_IDS.length, c + 3))}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#4F46E5]/45 py-2 text-xs font-semibold text-[#4F46E5] hover:bg-[#F0F7FF]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tr('עוד (+3)', 'More (+3)')}</span>
          </button>
        )}
      </MinimalDisclosureBox>

      {/* 3. Physical Class Printables (Attached PDFs + Custom Active-Set Card Builder) */}
      <MinimalDisclosureBox
        title={tr('הדפסת תוצרים פיזיים לשיעור', 'Print Physical Class Materials')}
        isOpen={openSection === 'printables'}
        onToggle={() => toggleSection('printables')}
        infoTitle={tr('הדפסת תוצרים פיזיים לשיעור', 'Print Physical Class Materials')}
        infoText={tr(
          'כאן ניתן להוריד ולהדפיס את חבילות הקלפים המצורפות (קלפי רפלקציה וציטוטים ב-PDF), או ליצור סט כרטיסיות מותאם לשיעור מתוך הצירים והפרמטרים של הסט הפעיל — בצבעוניות פשוטה שמתאימה גם להדפסה בשחור-לבן.',
          'Download and print the attached PDF card decks (Reflection & Quotation cards), or build a custom class deck from your active set axes, parameters, and quotes — styled in simple colors that also print crisply in B&W.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_APP_OVERVIEW')}
        accentColor="#3B6978"
        accentBgColor="#F2F6F7"
        accentBorderColor="#3B6978"
        dimmed={anySectionOpen && openSection !== 'printables'}
        footerActions={renderSectionFooter()}
      >
        <div className="space-y-4">
          {/* Primary Launch Card for Active-Set Card Builder */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#3B6978]/35/45 bg-[#3B6978]/[0.06] p-4">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="font-display text-sm font-bold text-[#264653]">
                {tr('מחולל כרטיסיות לשיעור (מתוך הסט הפעיל)', 'Class Card Deck Builder (Active Set)')}
              </div>
              <p className="text-xs leading-relaxed text-[#222B2E]">
                {tr(
                  'סט פעיל: {setName} · בחירת צירים, פרמטרים וציטוטים, פריסת 2 או 4 קלפים בעמוד A4, צבעוני פשוט המותאם גם לשחור-לבן.',
                  'Active set: {setName} · Choose axes, parameters, and quotes, 2 or 4 cards per A4 sheet, simple print-safe color & B&W modes.',
                  { setName: pickText(activeSet.name) },
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openPrintStudio('builder')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{tr('פתח מחולל כרטיסיות להדפסה', 'Open Print Card Builder')}</span>
            </button>
          </div>

          {/* Attached Ready-to-Print PDF Decks */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#264653]">
                {tr('כרטיסיות מצורפות מוכנות להדפסה (PDF)', 'Attached Ready-to-Print Decks (PDF)')}
              </span>
              <button
                type="button"
                onClick={() => openPrintStudio('attached')}
                className="text-[11px] font-semibold text-[#0369A1] hover:underline whitespace-nowrap"
              >
                {tr('תצוגה מקדימה ל־PDF', 'Preview PDFs')}
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {ATTACHED_PRINTABLE_PDF_DECKS.map((deck) => (
                <div
                  key={deck.id}
                  className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#5C6B70]">
                      <FileText className="h-3.5 w-3.5 shrink-0" style={{ color: deck.accentColor }} />
                      <span className="tabular-nums">
                        {tr('{cards} כרטיסיות', '{cards} cards', { cards: deck.cardsCount })} ·{' '}
                        {tr('{pages} עמודי A4', '{pages} A4 pages', { pages: deck.pagesCount })}
                      </span>
                    </div>
                    <div className="font-display text-xs font-bold text-[#264653]">
                      {tr(deck.titleHe, deck.titleEn)}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <a
                      href={deck.href}
                      download={deck.downloadName}
                      style={{ backgroundColor: deck.accentColor }}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-white hover:opacity-90 whitespace-nowrap"
                    >
                      <Download className="h-3 w-3" />
                      <span>{tr('הורד PDF', 'Download PDF')}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => openPrintStudio('attached')}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#222B2E] hover:bg-[#3B6978]/[0.06] whitespace-nowrap"
                    >
                      <span>{tr('צפייה', 'View')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </MinimalDisclosureBox>

      {/* Compact Expansion Toggle in the Right Corner (reveals secondary Here & Now cards on demand) */}
      {!showExtendedCards && (
        <div
          className={`flex items-center justify-start pt-0.5 ${
            anySectionOpen ? 'ci-bg-dim-blur' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => setShowExtendedCards(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3B6978] hover:border-[#3B6978]/35 hover:bg-[#3B6978]/[0.06] transition-colors whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tr('הרחבה', 'Expand')}</span>
          </button>
        </div>
      )}

      {showExtendedCards && (
        <>
          {/* 4. Curiosity Cards (3 initially + More (+3)) */}
          <MinimalDisclosureBox
            title={tr('כרטיסיות סקרנות — מה מזמין אותי?', 'Curiosity Cards')}
            isOpen={openSection === 'curiosity'}
            onToggle={() => toggleSection('curiosity')}
        infoTitle={tr('כרטיסיות סקרנות — מה מזמין אותי?', 'Curiosity Cards')}
        infoText={tr(
          'כרטיסיות סקרנות מזמינות אותך לבחור שאלות מחקר גופניות שמעניינות אותך בתקופה זו ולאמץ אותן ככוונה רכה למפגש הקרוב.',
          'Curiosity cards invite you to choose somatic research questions that interest you and adopt them as a gentle intention for your next session.',
        )}
        onInfoClick={() => openGuideTopic('AXIS_MECHANICS')}
        accentColor="#9E6F2B"
        accentBgColor="#FBF5EA"
        accentBorderColor="#D8A458"
        isDone={personalJourney.curiosityIds.length > 0}
        dimmed={anySectionOpen && openSection !== 'curiosity'}
        footerActions={renderSectionFooter()}
      >
        <div className="space-y-2.5">
          {CURIOSITY_CARDS.slice(0, curiosityVisible).map((card) => {
            const isSelected = personalJourney.curiosityIds.includes(card.id);
            const seed = tr(card.sampleIntentionHe, card.sampleIntentionEn);
            const cardTitle = tr(card.titleHe, card.titleEn);
            const cardInvite = tr(card.inviteHe, card.inviteEn);
            const axisGuide = `AXIS_${card.axisType.toUpperCase()}` as SomaticGuideTopicId;
            return (
              <MinimalDisclosureBox
                key={card.id}
                title={cardTitle}
                isOpen={expandedCuriosityId === card.id}
                onToggle={() =>
                  setExpandedCuriosityId((prev) => (prev === card.id ? null : card.id))
                }
                infoTitle={cardTitle}
                infoText={cardInvite}
                infoPrompt={seed}
                onInfoClick={() => openGuideTopic(axisGuide)}
                accentColor={card.accentColor}
                isDone={isSelected}
                dimmed={expandedCuriosityId !== null && expandedCuriosityId !== card.id}
                className="rounded-xl"
              >
                <p className="text-xs leading-relaxed text-[#475569]">
                  {cardInvite}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleCuriosity(card.id)}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#2A82C5] bg-[#2A82C5] text-white'
                        : 'border-[#3B6978]/15 bg-[#FCFBF8] text-[#1E293B] hover:bg-[#F0F7FF]'
                    }`}
                  >
                    {isSelected ? tr('מסומן כסקרנות פעילה', 'Selected') : tr('סמן כסקרנות', 'Select Interest')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAdoptCuriositySeed(seed, card.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{tr('אמץ לכוונה', 'Use as Intention')}</span>
                  </button>
                </div>
              </MinimalDisclosureBox>
            );
          })}
        </div>

        {curiosityVisible < CURIOSITY_CARDS.length && (
          <button
            type="button"
            onClick={() => setCuriosityVisible((c) => Math.min(CURIOSITY_CARDS.length, c + 3))}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#2A82C5]/45 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#F0F7FF]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tr('עוד (+3)', 'More (+3)')}</span>
          </button>
        )}
      </MinimalDisclosureBox>

      {/* 4. Near-Term Intention & Tailored Practices (3 initially + More (+3)) */}
      <MinimalDisclosureBox
        title={tr('הכוונה הקרובה ותמיכה מותאמת', 'Near-Term Intention & Matched Practices')}
        isOpen={openSection === 'intention'}
        onToggle={() => toggleSection('intention')}
        infoTitle={tr('הכוונה הקרובה ותמיכה מותאמת', 'Near-Term Intention & Matched Practices')}
        infoText={tr(
          'כאן תוכל לנסח כוונה קרובה לתרגול (למפגש הבא או לשבועות הקרובים), לסמן אילו איכויות תומכות בך במרחב, ולקבל הצעות תרגול מותאמות.',
          'Formulate a near-term practice intention, mark what supports you in the space, and receive tailored practice suggestions.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_PROFILE_INTENTIONS')}
        accentColor="#BE123C"
        accentBgColor="#FFF1F2"
        accentBorderColor="#F43F5E"
        isDone={Boolean(personalJourney.statement.trim())}
        dimmed={anySectionOpen && openSection !== 'intention'}
        footerActions={renderSectionFooter()}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {INTENTION_HORIZONS.map((h) => {
              const active = personalJourney.horizon === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => updatePersonalJourney({ horizon: h.id })}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                      : 'border-[#3B6978]/15 bg-[#FCFBF8] text-[#475569] hover:bg-[#F0F7FF]'
                  }`}
                >
                  {tr(h.labelHe, h.labelEn)}
                </button>
              );
            })}
          </div>

          <textarea
            rows={2}
            value={statementDraft}
            onChange={(e) => setStatementDraft(e.target.value)}
            placeholder={tr('ניסוח קצר ורך לכוונה הקרובה...', 'Short gentle intention...')}
            className="w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3 text-sm text-[#1E293B] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
          />

          <div className="flex flex-wrap gap-2">
            {SUPPORT_NEED_OPTIONS.map((opt) => {
              const label = tr(opt.he, opt.en);
              const active = personalJourney.supportNeeds.includes(label);
              return (
                <button
                  key={opt.en}
                  type="button"
                  onClick={() => handleToggleSupportNeed(label)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors text-start ${
                    active
                      ? 'border-[#3B6978] bg-[#3B6978] text-white'
                      : 'border-[#3B6978]/15 bg-[#FCFBF8] text-[#475569] hover:bg-[#F0F7FF]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={savingSection === 'intention'}
              onClick={handleSaveIntention}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3730A3] disabled:opacity-50 whitespace-nowrap"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{tr('שמור כוונה', 'Save Intention')}</span>
            </button>
          </div>

          <div className="border-t border-[#3B6978]/15 pt-3 space-y-2">
            <div className="text-xs font-semibold text-[#C2410C]">
              {tr('הצעות תרגול מותאמות', 'Matched Practice Suggestions')}
            </div>
            {supportRecommendations.slice(0, matchedRecsVisible).map((rec) => {
              const recTrans = rec.translations as
                | Partial<Record<typeof language, Record<string, unknown>>>
                | undefined;
              const recTitle = pickCuratedString(
                language,
                rec.shortTitle,
                rec.shortTitleEn,
                recTrans,
                'shortTitle',
              );
              const recExplanation = pickCuratedString(
                language,
                rec.fullExplanation,
                rec.fullExplanationEn,
                recTrans,
                'fullExplanation',
              );
              const recQuote = pickCuratedString(
                language,
                rec.quoteText,
                rec.quoteTextEn,
                recTrans,
                'quoteText',
              );
              return (
                <div
                  key={rec.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedRecommendation(rec)}
                    className="min-w-0 flex-1 text-start text-xs font-semibold text-[#9A3412] hover:underline truncate"
                  >
                    {recTitle}
                  </button>
                  <InfoBubbleButton
                    size="sm"
                    align="end"
                    title={recTitle}
                    description={recExplanation}
                    prompt={recQuote}
                    onOpenFullGuide={() => setSelectedRecommendation(rec)}
                    fullGuideLabel={tr('לשלבי התרגול המלאים ←', 'Open Practice Steps →')}
                  />
                </div>
              );
            })}
            {matchedRecsVisible < supportRecommendations.length && (
              <button
                type="button"
                onClick={() =>
                  setMatchedRecsVisible((c) => Math.min(supportRecommendations.length, c + 3))
                }
                className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#C2410C]/45 py-2 text-xs font-semibold text-[#C2410C] hover:bg-orange-50/40"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{tr('עוד (+3)', 'More (+3)')}</span>
              </button>
            )}
          </div>
        </div>
      </MinimalDisclosureBox>

      {/* 5. Presence Compass & Weekly Rhythm */}
      <MinimalDisclosureBox
        title={tr('מפת הנוכחות (4 צירים) וקצב שבועי', '4-Axis Presence Map & Weekly Rhythm')}
        isOpen={openSection === 'map'}
        onToggle={() => toggleSection('map')}
        infoTitle={tr('מפת הנוכחות (4 צירים) וקצב שבועי', '4-Axis Presence Map & Weekly Rhythm')}
        infoText={tr(
          'מציג את מצפן 4 הצירים המצטבר שלך (Under ↔ Flow ↔ Over) לצד התפלגות מפגשי התרגול השבועיים.',
          'Displays your cumulative 4-axis presence compass (Under ↔ Flow ↔ Over) alongside your weekly session rhythm.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_PROGRESS_WEEKLY')}
        accentColor="#0369A1"
        accentBgColor="#F0F9FF"
        accentBorderColor="#0EA5E9"
        dimmed={anySectionOpen && openSection !== 'map'}
        footerActions={renderSectionFooter()}
      >
        <div className="space-y-4">
          <SomaticRadarChart progress={somaticProgress} />
          <WeeklyActivityChart weeklyData={somaticProgress.weeklySessions} />
        </div>
      </MinimalDisclosureBox>

      {/* 6. Supportive Moments (3 initially + More (+3)) */}
      <MinimalDisclosureBox
        title={tr('רגעים שתמכו בי בדרך', 'Supportive Moments')}
        isOpen={openSection === 'moments'}
        onToggle={() => toggleSection('moments')}
        infoTitle={tr('רגעים שתמכו בי בדרך', 'Supportive Moments')}
        infoText={tr(
          'רשימה אישית של רגעים קטנים, מחוות או תובנות שתמכו בך בסטודיו ובג׳אמים — כדי לזכור מה מזין את הבטחון והסקרנות שלך בתנועה.',
          'A personal collection of small moments, gestures, or insights that supported you in jams and classes.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_APP_OVERVIEW')}
        accentColor="#3B6978"
        accentBgColor="#F2F6F7"
        accentBorderColor="#3B6978"
        dimmed={anySectionOpen && openSection !== 'moments'}
        footerActions={renderSectionFooter()}
      >
        <form onSubmit={handleAddSupportMoment} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newMomentText}
            onChange={(e) => setNewMomentText(e.target.value)}
            placeholder={tr('הוסף רגע קטן שתמך בך...', 'Add a small supportive moment...')}
            className="flex-1 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#3B6978] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={!newMomentText.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#264653] disabled:opacity-45 whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tr('הוסף', 'Add')}</span>
          </button>
        </form>

        <div className="space-y-2">
          {personalJourney.supportMoments.slice(0, momentsVisible).map((moment) => (
            <div
              key={moment.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3"
            >
              <div className="flex items-start gap-2 min-w-0">
                <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-[#3B6978]" />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#2A82C5]">{moment.dateStr}</div>
                  <p className="text-xs leading-relaxed text-[#1E293B]">{moment.text}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveSupportMoment(moment.id)}
                className="shrink-0 rounded-lg p-1 text-[#94A3B8] hover:bg-red-50 hover:text-red-600"
                aria-label={tr('הסר', 'Remove')}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {momentsVisible < personalJourney.supportMoments.length && (
          <button
            type="button"
            onClick={() =>
              setMomentsVisible((c) => Math.min(personalJourney.supportMoments.length, c + 3))
            }
            className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#3B6978]/45 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.06]/40"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tr('עוד (+3)', 'More (+3)')}</span>
          </button>
        )}
      </MinimalDisclosureBox>

          <div
            className={`flex items-center justify-start pt-0.5 ${
              anySectionOpen ? 'ci-bg-dim-blur' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setShowExtendedCards(false);
                if (openSection && EXTENDED_SECTION_IDS.includes(openSection)) {
                  setOpenSection(null);
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-transparent px-2.5 py-1 text-xs font-medium text-[#5C6B70]/80 hover:bg-white hover:text-[#3B6978] transition-colors whitespace-nowrap"
            >
              <ChevronUp className="h-3.5 w-3.5" />
              <span>{tr('צמצם', 'Show less')}</span>
            </button>
          </div>
        </>
      )}

      {/* Always-Visible Step Navigation Bar */}
      <div
        className={`sticky bottom-16 z-20 mt-4 flex flex-wrap items-center justify-between gap-2 rounded-full border border-[#3B6978]/15 bg-[#FCFBF8]/92 px-3.5 py-2.5 shadow-sm backdrop-blur-md transition-all duration-300 lg:bottom-4 ${
          anySectionOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={handleNextSection}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6978]/20 bg-[#3B6978]/[0.06] px-4 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/12 whitespace-nowrap transition-colors"
        >
          <span>{tr('המשך לנושא הבא', 'Continue to Next')}</span>
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap transition-colors"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
        </button>
      </div>

      {/* Physical Class Printables Studio Modal */}
      <PrintableMaterialsModal
        isOpen={isPrintStudioOpen}
        onClose={() => setIsPrintStudioOpen(false)}
        initialTab={printStudioInitialTab}
      />
    </div>
  );
};
