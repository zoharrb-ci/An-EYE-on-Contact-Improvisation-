import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  FlipHorizontal2,
  Home,
  Info,
  Lightbulb,
  Link2,
  ListChecks,
  MessageSquare,
  Plus,
  Send,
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

const DRAFT_STORAGE_KEY = 'eye_on_ci_inquiry_draft_v1';

const CONNECTED_RESEARCH_APPS = [
  {
    id: 'ci-research-app-1',
    titleHe: 'מאגר ידע',
    titleEn: 'Knowledge Base',
    url: SOMATIC_MATRIX_FULLSCREEN_URL,
    accentBg: 'bg-[#F0F9FF] hover:bg-[#E0F2FE] border-[#0EA5E9] text-[#0369A1]',
  },
  {
    id: 'ci-research-app-2',
    titleHe: 'מטריצה סומטית',
    titleEn: 'Somatic Matrix',
    url: MASTER_MATRIX_FULLSCREEN_URL,
    accentBg: 'bg-[#F0FDFA] hover:bg-[#CCFBF1]/70 border-[#14B8A6] text-[#0F766E]',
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
    setActiveTab,
    language,
    tr,
  } = useContactWays();

  // Collapsed by default to avoid overwhelm
  const [openInquiryId, setOpenInquiryId] = useState<string | null>(null);
  const [visibleInquiriesCount, setVisibleInquiriesCount] = useState(3);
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

  const handleToggleInquiry = (inqId: string) => {
    const found = inquiries.find((i) => i.id === inqId);
    if (found) setSelectedInquiry(found);
    setOpenInquiryId((prev) => (prev === inqId ? null : inqId));
    setVisibleItemsCount(3);
    setOpenAccordionIdx(null);
    setFlippedCard(false);
  };

  const handleNextInquiry = () => {
    if (inquiries.length === 0) return;
    const currentIdx = openInquiryId
      ? inquiries.findIndex((i) => i.id === openInquiryId)
      : -1;
    const nextIdx = (currentIdx + 1) % inquiries.length;
    if (nextIdx + 1 > visibleInquiriesCount) {
      setVisibleInquiriesCount(nextIdx + 1);
    }
    const nextInq = inquiries[nextIdx];
    setSelectedInquiry(nextInq);
    setOpenInquiryId(nextInq.id);
    setVisibleItemsCount(3);
    setOpenAccordionIdx(null);
    setFlippedCard(false);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry || !draft.trim() || sendingInquiryId) return;
    const text = draft;
    handleDraftChange('');
    await sendInquiryMessage(selectedInquiry.id, text);
  };

  const anyInquiryOpen = openInquiryId !== null;

  return (
    <div className="mx-auto max-w-3xl space-y-3 pb-24">
      {/* Compact Header */}
      <section
        className={`flex items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3.5 sm:px-5 ${
          anyInquiryOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="font-display truncate text-lg font-bold text-[#0C0A09] sm:text-xl">
            {tr('חקר ודיאלוגים סומטיים', 'Somatic Inquiries')}
          </h1>
          <InfoBubbleButton
            size="md"
            align="start"
            title={tr('חקר ודיאלוגים סומטיים', 'Somatic Inquiries')}
            description={tr(
              'מרחב לחקירה מעמיקה של שאלות קונטקט אימפרוביזציה ב-4 אופני לימוד: שיחה חיה, שאלות ותשובות, תובנות ליבה וכרטיסיות מתהפכות. לחץ על סמל ה-i ליד כל נושא חקר כדי לפתוח בועת הסבר על העיקרון הסומטי שלו.',
              'Explore Contact Improvisation questions through 4 study modes: Live Chat, Q&A, Core Insights, and Flashcards. Click the i icon next to any inquiry for its somatic principle.',
            )}
            onOpenFullGuide={() => openGuideTopic('GUIDE_INQUIRIES_MODES')}
          />
        </div>
      </section>

      {/* 3 Primary Inquiries Initially + "More (+3)" */}
      {inquiries.slice(0, visibleInquiriesCount).map((inq) => {
        const isOpen = openInquiryId === inq.id;
        const inqTrans = inq.translations as
          | Partial<Record<typeof language, Record<string, unknown>>>
          | undefined;
        const title = pickCuratedString(language, inq.title, inq.titleEn, inqTrans, 'title');
        const studyQuestion = pickCuratedString(
          language,
          inq.relatedStudyQuestion,
          inq.relatedStudyQuestionEn,
          inqTrans,
          'relatedStudyQuestion',
        );
        const principle = pickCuratedString(
          language,
          inq.somaticPrinciple,
          inq.somaticPrincipleEn,
          inqTrans,
          'somaticPrinciple',
        );
        const insights = pickCuratedList(
          language,
          inq.summaryInsights,
          inq.summaryInsightsEn,
          inqTrans,
          'summaryInsights',
        );

        return (
          <MinimalDisclosureBox
            key={inq.id}
            title={title}
            isOpen={isOpen}
            onToggle={() => handleToggleInquiry(inq.id)}
            infoTitle={title}
            infoText={`${principle} (${inq.authorReference})`}
            infoPrompt={studyQuestion}
            onInfoClick={() => openGuideTopic('GUIDE_INQUIRIES_MODES')}
            accentColor="#B45309"
            accentBgColor="#FFFBEB"
            accentBorderColor="#F59E0B"
            dimmed={anyInquiryOpen && !isOpen}
            footerActions={
              <>
                <button
                  type="button"
                  onClick={handleNextInquiry}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F59E0B] bg-[#FFFBEB] px-3.5 py-2 text-xs font-semibold text-[#B45309] hover:opacity-85 whitespace-nowrap"
                >
                  <span>{tr('המשך לחקירה הבאה', 'Next Inquiry')}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('home')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-medium text-[#57534E] hover:bg-[#F7FAF9] whitespace-nowrap"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
                </button>
              </>
            }
          >
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-1 w-fit">
              {modes.map(({ id, labelHe, labelEn, Icon }) => {
                const active = conversationViewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setConversationViewMode(id);
                      setVisibleItemsCount(3);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#4F46E5] text-white'
                        : 'text-[#475569] hover:bg-white hover:text-[#1E293B]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tr(labelHe, labelEn)}</span>
                  </button>
                );
              })}
            </div>

            {conversationViewMode === 'chat' && (
              <div className="space-y-3">
                <div className="max-h-72 space-y-2.5 overflow-y-auto pe-1">
                  {inq.messages.slice(-visibleItemsCount).map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.isGuide ? 'items-start' : 'items-end'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                          msg.isGuide
                            ? 'border-[#DCE8F5] bg-[#FBFDFF] text-[#1E293B]'
                            : 'border-[#4F46E5] bg-[#4F46E5] text-white'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {visibleItemsCount < inq.messages.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleItemsCount((c) => Math.min(inq.messages.length, c + 3))
                    }
                    className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#6D28D9]/45 py-1.5 text-xs font-semibold text-[#6D28D9]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{tr('עוד הודעות (+3)', 'More (+3)')}</span>
                  </button>
                )}
                <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#DCE8F5] pt-3">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => handleDraftChange(e.target.value)}
                    disabled={Boolean(sendingInquiryId)}
                    placeholder={tr('שתף מחשבה או שאל...', 'Share or ask...')}
                    className="flex-1 rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim() || Boolean(sendingInquiryId)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3730A3] disabled:opacity-50 whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{tr('שלח', 'Send')}</span>
                  </button>
                </form>
              </div>
            )}

            {conversationViewMode === 'accordion' && (
              <div className="space-y-2">
                {inq.messages.slice(0, visibleItemsCount).map((msg, idx) => (
                  <MinimalDisclosureBox
                    key={msg.id}
                    title={msg.senderName}
                    isOpen={openAccordionIdx === idx}
                    onToggle={() => setOpenAccordionIdx(openAccordionIdx === idx ? null : idx)}
                    infoTitle={msg.senderName}
                    infoText={msg.text}
                    dimmed={openAccordionIdx !== null && openAccordionIdx !== idx}
                    className="rounded-xl"
                  >
                    <p className="text-xs sm:text-sm leading-relaxed text-[#57534E]">{msg.text}</p>
                  </MinimalDisclosureBox>
                ))}
                {visibleItemsCount < inq.messages.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleItemsCount((c) => Math.min(inq.messages.length, c + 3))
                    }
                    className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#6D28D9]/45 py-2 text-xs font-semibold text-[#6D28D9]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{tr('עוד (+3)', 'More (+3)')}</span>
                  </button>
                )}
              </div>
            )}

            {conversationViewMode === 'insights' && (
              <div className="space-y-3">
                <p className="rounded-xl border border-[#DCE8F5] bg-[#F0F7FF]/65 p-3.5 text-sm font-semibold text-[#1E293B]">
                  {principle}
                </p>
                <ul className="space-y-2">
                  {insights.slice(0, visibleItemsCount).map((ins, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-3 text-xs sm:text-sm text-[#1E293B]"
                    >
                      {ins}
                    </li>
                  ))}
                </ul>
                {visibleItemsCount < insights.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleItemsCount((c) => Math.min(insights.length, c + 3))}
                    className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#6D28D9]/45 py-2 text-xs font-semibold text-[#6D28D9]"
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
                className={`flex min-h-[180px] w-full flex-col items-center justify-center rounded-2xl border p-6 text-center transition-all ${
                  flippedCard
                    ? 'border-[#4EB8A6] bg-[#F0F7FF]'
                    : 'border-[#DCE8F5] bg-[#FBFDFF] hover:border-[#4F46E5]/50'
                }`}
              >
                <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#1E293B]">
                  {flippedCard ? principle : studyQuestion}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#475569]">
                  <FlipHorizontal2 className="h-3.5 w-3.5" />
                  {tr('לחץ להפיכה', 'Flip')}
                </span>
              </button>
            )}
          </MinimalDisclosureBox>
        );
      })}

      {visibleInquiriesCount < inquiries.length && (
        <button
          type="button"
          onClick={() =>
            setVisibleInquiriesCount((c) => Math.min(inquiries.length, c + 3))
          }
          className={`flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-[#D97706]/50 bg-white py-3 text-xs font-semibold text-[#B45309] hover:bg-[#FFFBEB] ${
            anyInquiryOpen ? 'ci-bg-dim-blur' : ''
          }`}
        >
          <Plus className="h-4 w-4" />
          <span>{tr('עוד נושאי חקר (+3)', 'More Inquiries (+3)')}</span>
        </button>
      )}

      {/* Connected External Research & Archive Applications */}
      <section
        className={`rounded-2xl border border-[#E7E5E4] bg-white p-4 sm:px-5 ${
          anyInquiryOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <Link2 className="h-4 w-4 text-[#0D9488] shrink-0" />
            <h2 className="font-display text-sm font-bold text-[#0C0A09]">
              {tr('חיבור לאפליקציות חקר וארכיון משלימות', 'Connected Research & Archive Apps')}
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
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {CONNECTED_RESEARCH_APPS.map((app) => (
            <a
              key={app.id}
              href={appendLangQuery(app.url, language)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${app.accentBg}`}
            >
              <span className="min-w-0 text-start text-xs font-bold truncate">
                {tr(app.titleHe, app.titleEn)}
              </span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Always-Visible Step Navigation Bar */}
      <div
        className={`sticky bottom-16 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E5E4] bg-white/95 p-3 shadow-sm backdrop-blur-xs transition-all duration-300 lg:bottom-4 ${
          anyInquiryOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={handleNextInquiry}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#14B8A6] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1]/60 whitespace-nowrap"
        >
          <span>{tr('המשך לנושא החקר הבא', 'Continue to Next Inquiry')}</span>
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
        </button>
      </div>
    </div>
  );
};
