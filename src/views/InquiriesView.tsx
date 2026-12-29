import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlipHorizontal2,
  Lightbulb,
  Link2,
  ListChecks,
  MessageSquare,
  Plus,
  Send,
  Sparkles,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import {
  appendLangQuery,
  pickCuratedList,
  pickCuratedString,
} from '../i18n/languages';
import {
  ConversationViewMode,
  MASTER_MATRIX_FULLSCREEN_URL,
  SOMATIC_MATRIX_FULLSCREEN_URL,
} from '../types/contactWays';
import { MinimalDisclosureBox } from '../components/MinimalDisclosureBox';
import { InfoBubbleButton } from '../components/InfoBubbleButton';
import { getNextSuggestionForNode } from '../utils/graphResolver';
import { EcosystemNodeRef } from '../types/graphLayer';

function resolveInquiryGraphNode(
  title: string,
  principle: string,
  fallbackIndex: number,
): EcosystemNodeRef {
  const text = `${title} ${principle}`.toLowerCase();
  if (/משקל|weight|counterbalance|שיווי משקל|העברת/.test(text)) {
    return 'param:mechanics_weight_sharing';
  }
  if (/החזק|מאמץ|small dance|הריקוד הקטן|holding|effort|unwind|נשימ|עור/.test(text)) {
    return 'param:somatic_unwinding_effort';
  }
  if (/כביד|קרקע|רצפ|gravity|ground|floor/.test(text)) {
    return 'param:mechanics_grounding';
  }
  const stage1Nodes: EcosystemNodeRef[] = [
    'param:mechanics_grounding',
    'param:mechanics_weight_sharing',
    'param:somatic_unwinding_effort',
  ];
  return stage1Nodes[fallbackIndex % stage1Nodes.length];
}

const DRAFT_STORAGE_KEY = 'eye_on_ci_inquiry_draft_v1';

const CONNECTED_RESEARCH_APPS = [
  {
    id: 'ci-research-app-1',
    titleHe: 'מאגר ידע',
    titleEn: 'Knowledge Base',
    url: SOMATIC_MATRIX_FULLSCREEN_URL,
    accentBg: 'bg-[#3B6978]/[0.06] hover:bg-[#3B6978]/12 border-[#3B6978]/20 text-[#264653]',
  },
  {
    id: 'ci-research-app-2',
    titleHe: 'מטריצה סומטית',
    titleEn: 'Somatic Matrix',
    url: MASTER_MATRIX_FULLSCREEN_URL,
    accentBg: 'bg-[#FBF5EA] hover:bg-[#F5E7CE] border-[#D8A458]/35 text-[#6D4C1D]',
  },
];

export const InquiriesView: React.FC = () => {
  const {
    inquiries,
    selectedInquiry,
    setSelectedInquiry,
    conversationViewMode,
    setConversationViewMode,
    sendInquiryMessage,
    sendingInquiryId,
    openGuideTopic,
    language,
    tr,
  } = useContactWays();

  const [isDeepToolsOpen, setIsDeepToolsOpen] = useState(false);
  const [visibleItemsCount, setVisibleItemsCount] = useState(3);
  const [openAccordionIdx, setOpenAccordionIdx] = useState<number | null>(null);
  const [flippedCard, setFlippedCard] = useState(false);
  const [draft, setDraft] = useState(() => {
    try {
      return localStorage.getItem(DRAFT_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const handleDraftChange = (value: string) => {
    setDraft(value);
    try {
      if (value.trim()) {
        localStorage.setItem(DRAFT_STORAGE_KEY, value);
      } else {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or private-mode errors
    }
  };

  const modes: Array<{
    id: ConversationViewMode;
    labelHe: string;
    labelEn: string;
    Icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'chat', labelHe: 'שיחה חיה', labelEn: 'Chat', Icon: MessageSquare },
    { id: 'accordion', labelHe: 'שאלות', labelEn: 'Q&A', Icon: ListChecks },
    { id: 'insights', labelHe: 'תובנות', labelEn: 'Insights', Icon: Lightbulb },
    { id: 'flashcards', labelHe: 'כרטיסייה', labelEn: 'Card', Icon: FlipHorizontal2 },
  ];

  const activeIndex = Math.max(
    0,
    inquiries.findIndex((i) => i.id === selectedInquiry?.id),
  );
  const currentInquiry = inquiries[activeIndex] || inquiries[0] || null;

  const handleNextInquiry = () => {
    if (inquiries.length === 0) return;
    const nextIdx = (activeIndex + 1) % inquiries.length;
    const nextInq = inquiries[nextIdx];
    setSelectedInquiry(nextInq);
    setVisibleItemsCount(3);
    setOpenAccordionIdx(null);
    setFlippedCard(false);
  };

  const handleOpenDeepMode = (modeId: ConversationViewMode) => {
    if (currentInquiry && selectedInquiry?.id !== currentInquiry.id) {
      setSelectedInquiry(currentInquiry);
    }
    setConversationViewMode(modeId);
    setVisibleItemsCount(3);
    setIsDeepToolsOpen(true);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInquiry || !draft.trim() || sendingInquiryId) return;
    const text = draft;
    handleDraftChange('');
    await sendInquiryMessage(currentInquiry.id, text);
  };

  const inqTrans = currentInquiry?.translations as
    | Partial<Record<typeof language, Record<string, unknown>>>
    | undefined;
  const title = currentInquiry
    ? pickCuratedString(language, currentInquiry.title, currentInquiry.titleEn, inqTrans, 'title')
    : '';
  const studyQuestion = currentInquiry
    ? pickCuratedString(
        language,
        currentInquiry.relatedStudyQuestion,
        currentInquiry.relatedStudyQuestionEn,
        inqTrans,
        'relatedStudyQuestion',
      )
    : '';
  const principle = currentInquiry
    ? pickCuratedString(
        language,
        currentInquiry.somaticPrinciple,
        currentInquiry.somaticPrincipleEn,
        inqTrans,
        'somaticPrinciple',
      )
    : '';
  const insights = currentInquiry
    ? pickCuratedList(
        language,
        currentInquiry.summaryInsights,
        currentInquiry.summaryInsightsEn,
        inqTrans,
        'summaryInsights',
      )
    : [];

  const nextGraphSuggestion = currentInquiry
    ? getNextSuggestionForNode(resolveInquiryGraphNode(title, principle, activeIndex))
    : null;

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-24">
      {/* Breathable Header */}
      <section className="flex items-center justify-between gap-3 border-b border-[#3B6978]/10 bg-transparent px-1 py-3 sm:px-2">
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="font-display truncate text-xl font-bold text-[#264653] sm:text-2xl">
            {tr('חקר והצעות למיקוד', 'Inquiries & Focus')}
          </h1>
          <InfoBubbleButton
            size="md"
            align="start"
            title={tr('חקר והצעות למיקוד', 'Inquiries & Focus')}
            description={tr(
              'קלף מיקוד אחד נגיש לרגע הזה, עם מעבר קל להצעה הבאה ואפשרות להעמיק בשיחה חיה, שאלות, תובנות וכרטיסייה מתהפכת.',
              'One calm focus card at a time, with quick cycling to the next prompt and optional deep modes below (Live Chat, Q&A, Insights, and Flashcard).',
            )}
            onOpenFullGuide={() => openGuideTopic('GUIDE_INQUIRIES_MODES')}
          />
        </div>
        {inquiries.length > 0 && (
          <span className="font-mono-tabular shrink-0 rounded-full border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-1 text-xs font-semibold text-[#5C6B70]">
            {activeIndex + 1} / {inquiries.length}
          </span>
        )}
      </section>

      {/* Single Open Focus Prompt Card */}
      {currentInquiry && (
        <article className="ci-watercolor-card rounded-[2rem] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8A458]/35 bg-[#FBF5EA]/90 px-3 py-1 text-xs font-semibold text-[#8A6024]">
              <Sparkles className="h-3.5 w-3.5 text-[#D8A458]" />
              <span>{tr('הצעת מיקוד לרגע זה', 'Focus Prompt')}</span>
            </span>
            <InfoBubbleButton
              size="sm"
              align="end"
              title={title}
              description={`${principle} (${currentInquiry.authorReference})`}
              prompt={studyQuestion}
              onOpenFullGuide={() => openGuideTopic('GUIDE_INQUIRIES_MODES')}
            />
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold leading-snug text-[#264653] sm:text-2xl">
              {title}
            </h2>
            <p className="font-quote not-italic text-base leading-relaxed text-[#222B2E] sm:text-lg">
              “{studyQuestion}”
            </p>
            <p className="border-t border-[#3B6978]/10 pt-3 text-xs leading-relaxed text-[#5C6B70] sm:text-sm">
              {principle}
              {currentInquiry.authorReference ? ` · ${currentInquiry.authorReference}` : ''}
            </p>
          </div>

          {/* Primary Action: Advance to Next Prompt */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleNextInquiry}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#3B6978] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#3B6978]/20 transition-all hover:bg-[#2C525E] active:scale-[0.99]"
            >
              <span>{tr('עבור להצעה הבאה', 'Next Focus Prompt')}</span>
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
            </button>
          </div>
        </article>
      )}

      {/* Subtle Single Next-Step Suggestion (Stage 1 Graph Layer) */}
      {nextGraphSuggestion && (
        <aside
          aria-label={tr('הצעד הבא האפשרי', 'Possible next step')}
          className="rounded-2xl border border-[#3B6978]/12 bg-white/75 px-4 py-3.5"
        >
          <div className="text-[11px] font-semibold text-[#9E6F2B]">
            {tr('הצעד הבא האפשרי', 'Possible next step')}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#264653]">
            {tr(nextGraphSuggestion.labelHe, nextGraphSuggestion.labelEn)}
          </p>
        </aside>
      )}

      {/* Secondary Deep Modes Below the Focus Card */}
      {currentInquiry && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3B6978]/10 pb-2">
            <div className="flex flex-wrap items-center gap-4">
              {modes.map(({ id, labelHe, labelEn, Icon }) => {
                const active = isDeepToolsOpen && conversationViewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleOpenDeepMode(id)}
                    className={`-mb-[9px] inline-flex items-center gap-1.5 border-b-2 px-1 pb-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#D8A458] text-[#264653]'
                        : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#3B6978]' : 'text-[#5C6B70]'}`} />
                    <span>{tr(labelHe, labelEn)}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsDeepToolsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#3B6978] hover:text-[#264653]"
            >
              <span>{isDeepToolsOpen ? tr('כווץ עומק', 'Hide') : tr('העמק בנושא', 'Explore deeper')}</span>
              {isDeepToolsOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {isDeepToolsOpen && (
            <div className="rounded-3xl border border-[#3B6978]/15 bg-white/85 p-4 sm:p-5 space-y-4">
              {conversationViewMode === 'chat' && (
                <div className="space-y-3">
                  <div className="max-h-72 space-y-2.5 overflow-y-auto pe-1">
                    {currentInquiry.messages.slice(-visibleItemsCount).map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${msg.isGuide ? 'items-start' : 'items-end'}`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                            msg.isGuide
                              ? 'border-[#3B6978]/12 bg-[#FCFBF8] text-[#222B2E]'
                              : 'border-[#3B6978] bg-[#3B6978] text-white'
                          }`}
                        >
                          <p className="leading-relaxed">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {visibleItemsCount < currentInquiry.messages.length && (
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleItemsCount((c) => Math.min(currentInquiry.messages.length, c + 3))
                      }
                      className="flex w-full items-center justify-center gap-1 rounded-full border border-dashed border-[#3B6978]/30 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.05] transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{tr('עוד הודעות (+3)', 'More (+3)')}</span>
                    </button>
                  )}
                  <form
                    onSubmit={handleSend}
                    className="flex items-center gap-2 border-t border-[#3B6978]/10 pt-3"
                  >
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => handleDraftChange(e.target.value)}
                      disabled={Boolean(sendingInquiryId)}
                      placeholder={tr('שתף מחשבה או שאל...', 'Share or ask...')}
                      className="flex-1 rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#222B2E] focus:border-[#3B6978] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim() || Boolean(sendingInquiryId)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] disabled:opacity-50 whitespace-nowrap transition-colors"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{tr('שלח', 'Send')}</span>
                    </button>
                  </form>
                </div>
              )}

              {conversationViewMode === 'accordion' && (
                <div>
                  {currentInquiry.messages.slice(0, visibleItemsCount).map((msg, idx) => (
                    <MinimalDisclosureBox
                      key={msg.id}
                      title={msg.senderName}
                      isOpen={openAccordionIdx === idx}
                      onToggle={() => setOpenAccordionIdx(openAccordionIdx === idx ? null : idx)}
                      infoTitle={msg.senderName}
                      infoText={msg.text}
                      accentColor="#3B6978"
                      dimmed={openAccordionIdx !== null && openAccordionIdx !== idx}
                    >
                      <p className="text-xs sm:text-sm leading-relaxed text-[#5C6B70]">{msg.text}</p>
                    </MinimalDisclosureBox>
                  ))}
                  {visibleItemsCount < currentInquiry.messages.length && (
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleItemsCount((c) => Math.min(currentInquiry.messages.length, c + 3))
                      }
                      className="mt-3 flex w-full items-center justify-center gap-1 rounded-full border border-dashed border-[#3B6978]/30 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.05] transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{tr('עוד (+3)', 'More (+3)')}</span>
                    </button>
                  )}
                </div>
              )}

              {conversationViewMode === 'insights' && (
                <div className="space-y-3">
                  <p className="font-quote not-italic rounded-2xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06] p-4 text-sm font-medium text-[#264653]">
                    {principle}
                  </p>
                  <ul className="divide-y divide-[#3B6978]/10">
                    {insights.slice(0, visibleItemsCount).map((ins, i) => (
                      <li
                        key={i}
                        className="py-3 text-xs sm:text-sm leading-relaxed text-[#222B2E] first:pt-1 last:pb-1"
                      >
                        {ins}
                      </li>
                    ))}
                  </ul>
                  {visibleItemsCount < insights.length && (
                    <button
                      type="button"
                      onClick={() => setVisibleItemsCount((c) => Math.min(insights.length, c + 3))}
                      className="flex w-full items-center justify-center gap-1 rounded-full border border-dashed border-[#3B6978]/30 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.05] transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{tr('עוד (+3)', 'More (+3)')}</span>
                    </button>
                  )}
                </div>
              )}

              {conversationViewMode === 'flashcards' && (
                <button
                  type="button"
                  onClick={() => setFlippedCard((f) => !f)}
                  className={`flex min-h-[180px] w-full flex-col items-center justify-center rounded-3xl border p-6 text-center transition-all ${
                    flippedCard
                      ? 'border-[#D8A458]/40 bg-[#FBF5EA]'
                      : 'border-[#3B6978]/15 bg-[#FCFBF8] hover:border-[#3B6978]/35'
                  }`}
                >
                  <p className="font-quote not-italic text-base sm:text-lg font-medium leading-relaxed text-[#264653]">
                    {flippedCard ? principle : studyQuestion}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#5C6B70]">
                    <FlipHorizontal2 className="h-3.5 w-3.5" />
                    {tr('לחץ להפיכה', 'Flip')}
                  </span>
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {/* Connected External Research & Archive Applications (Secondary) */}
      <section className="border-t border-[#3B6978]/10 pt-5">
        <div className="mb-3 flex items-center gap-2 min-w-0">
          <Link2 className="h-4 w-4 text-[#3B6978] shrink-0" />
          <h2 className="font-display text-base font-bold text-[#264653]">
            {tr('להעמקה נוספת: מאגר ידע ומטריצה סומטית', 'Explore Further: Knowledge Base & Somatic Matrix')}
          </h2>
          <InfoBubbleButton
            size="sm"
            align="start"
            title={tr('אפליקציות חקר וארכיון משלימות', 'Connected Research & Archive Apps')}
            description={tr(
              '• מאגר ידע: ספריית מחקר, מקורות השראה ותכנים להעמקת הידע התיאורטי והמעשי בקונטקט אימפרוביזציה.\n• מטריצה סומטית: כלי מיפוי וחקירה מובנה של 4 הצירים ו־120 מושגי התנועה (היכרות, מתקדם וחקר) לאורך מנעד Under ↔ Flow ↔ Over.',
              '• Knowledge Base: A study library of articles, references, and resources for deepening theoretical and practical Contact Improvisation knowledge.\n• Somatic Matrix: A structured mapping and exploration tool for the 4 axes and 120 movement concepts (Intro, Advanced, and Research) across Under ↔ Flow ↔ Over.',
            )}
          />
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {CONNECTED_RESEARCH_APPS.map((app) => (
            <a
              key={app.id}
              href={appendLangQuery(app.url, language)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors ${app.accentBg}`}
            >
              <span className="min-w-0 text-start text-xs font-bold truncate">
                {tr(app.titleHe, app.titleEn)}
              </span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
