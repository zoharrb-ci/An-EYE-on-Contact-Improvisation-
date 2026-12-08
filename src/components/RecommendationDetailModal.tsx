import React, { useEffect, useState } from 'react';
import { Info, Play, Plus, X } from 'lucide-react';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';
import { getAxisMeta, mapLegacyAxisToV2 } from '../data/seedData';
import { pickCuratedList, pickCuratedString } from '../i18n/languages';
import { GuidedScoreId, SomaticGuideTopicId } from '../types/contactWays';
import { MinimalDisclosureBox } from './MinimalDisclosureBox';
import { InfoBubbleButton } from './InfoBubbleButton';

export const RecommendationDetailModal: React.FC = () => {
  const {
    selectedRecommendation,
    setSelectedRecommendation,
    openScoreTimer,
    openGuideTopic,
    personalJourney,
    language,
    tr,
  } = useContactWays();

  const { getAxisTitle } = useActiveMatrixSet();
  const [stepsOpen, setStepsOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [stepsVisible, setStepsVisible] = useState(3);

  useEffect(() => {
    setStepsOpen(false);
    setQuoteOpen(false);
    setStepsVisible(3);
  }, [selectedRecommendation?.id]);

  if (!selectedRecommendation) return null;

  const meta = getAxisMeta(selectedRecommendation.axisType);
  const recTranslations = selectedRecommendation.translations as
    | Partial<Record<typeof language, Record<string, unknown>>>
    | undefined;

  const shortTitle = pickCuratedString(
    language,
    selectedRecommendation.shortTitle,
    selectedRecommendation.shortTitleEn,
    recTranslations,
    'shortTitle',
  );
  const fullExplanation = pickCuratedString(
    language,
    selectedRecommendation.fullExplanation,
    selectedRecommendation.fullExplanationEn,
    recTranslations,
    'fullExplanation',
  );
  const steps = pickCuratedList(
    language,
    selectedRecommendation.practicalSteps,
    selectedRecommendation.practicalStepsEn,
    recTranslations,
    'practicalSteps',
  );
  const quote = pickCuratedString(
    language,
    selectedRecommendation.quoteText,
    selectedRecommendation.quoteTextEn,
    recTranslations,
    'quoteText',
  );
  const quoteAuthor = pickCuratedString(
    language,
    selectedRecommendation.quoteAuthor,
    selectedRecommendation.quoteAuthorEn,
    recTranslations,
    'quoteAuthor',
  );

  const axisGuideId = `AXIS_${mapLegacyAxisToV2(selectedRecommendation.axisType).toUpperCase()}` as SomaticGuideTopicId;

  const resolveScoreId = (): GuidedScoreId => {
    if (selectedRecommendation.scoreId) return selectedRecommendation.scoreId;
    if (selectedRecommendation.axisType === 'emotion') return 'keluf';
    const axis = mapLegacyAxisToV2(selectedRecommendation.axisType);
    if (axis === 'mechanics') return 'small_dance';
    if (axis === 'perception') return 'sensory_tuning';
    if (axis === 'behavior') return 'lma_resiliency';
    return 'two_rivers';
  };

  const launchScore = () => {
    const scoreId = resolveScoreId();
    setSelectedRecommendation(null);
    openScoreTimer(scoreId, personalJourney.hereAndNowTone);
  };

  const anyInnerOpen = stepsOpen || quoteOpen;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0A09]/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={() => setSelectedRecommendation(null)}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border-2 border-[#D6D3D1] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b-2 border-[#D6D3D1] bg-[#F7FAF9] px-5 py-4">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="font-display truncate text-base font-bold sm:text-lg" style={{ color: meta.accentColor }}>
              {shortTitle}
            </h3>
            <InfoBubbleButton
              size="md"
              align="start"
              title={shortTitle}
              description={`${getAxisTitle(selectedRecommendation.axisType)}: ${tr(meta.subtitleHe, meta.subtitleEn)}`}
              onOpenFullGuide={() => openGuideTopic(axisGuideId)}
            />
          </div>

          <button
            type="button"
            onClick={() => setSelectedRecommendation(null)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-white text-[#57534E] hover:bg-[#F7FAF9] hover:text-[#0C0A09]"
            aria-label={tr('סגור', 'Close')}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          <p className={`text-sm leading-relaxed text-[#1C1917] transition-all duration-300 ${anyInnerOpen ? 'ci-bg-dim-blur' : ''}`}>
            {fullExplanation}
          </p>

          {steps.length > 0 && (
            <MinimalDisclosureBox
              title={tr('שלבי תרגול מעשיים', 'Practice Steps')}
              isOpen={stepsOpen}
              dimmed={anyInnerOpen && !stepsOpen}
              onToggle={() => setStepsOpen((o) => !o)}
              infoTitle={tr('שלבי תרגול מעשיים', 'Practice Steps')}
              infoText={tr(
                'הנחיות הדרגתיות לתרגול עצמי או עם פרטנר בסטודיו. מומלץ לקרוא שלב אחד בכל פעם ולתרגל בקצב הנשימה.',
                'Step-by-step instructions for solo or partner studio practice.',
              )}
              onInfoClick={() => openGuideTopic(axisGuideId)}
              accentColor={meta.accentColor}
              accentBorderColor={meta.borderColor}
              accentBgColor={meta.bgColor}
              className="rounded-xl"
            >
              <ol className="space-y-2 text-xs sm:text-sm text-[#1C1917]">
                {steps.slice(0, stepsVisible).map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono-tabular font-semibold" style={{ color: meta.accentColor }}>{idx + 1}.</span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              {stepsVisible < steps.length && (
                <button
                  type="button"
                  onClick={() => setStepsVisible((c) => Math.min(steps.length, c + 3))}
                  className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#0D9488]/50 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#F0FDFA]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{tr('עוד (+3)', 'More (+3)')}</span>
                </button>
              )}
            </MinimalDisclosureBox>
          )}

          {quote && (
            <MinimalDisclosureBox
              title={tr('מקור והשראה', 'Quote & Inspiration')}
              isOpen={quoteOpen}
              dimmed={anyInnerOpen && !quoteOpen}
              onToggle={() => setQuoteOpen((o) => !o)}
              infoTitle={tr('מקור והשראה', 'Quote & Inspiration')}
              infoText={`“${quote}”`}
              accentColor={meta.accentColor}
              accentBorderColor={meta.borderColor}
              accentBgColor={meta.bgColor}
              className="rounded-xl"
            >
              <p className="text-xs sm:text-sm font-medium italic text-[#1C1917]">“{quote}”</p>
              {quoteAuthor && (
                <p className="text-xs text-[#57534E]">
                  — {quoteAuthor}
                </p>
              )}
            </MinimalDisclosureBox>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#D6D3D1] bg-[#F7FAF9] px-5 py-3.5">
          {(selectedRecommendation.hasInteractivePractice || selectedRecommendation.scoreId) && (
            <button
              type="button"
              onClick={launchScore}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" />
              <span>{tr('הפעל תרגול', 'Launch Score')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setSelectedRecommendation(null)}
            className="rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#042F2E] whitespace-nowrap"
          >
            {tr('סיים', 'Done')}
          </button>
        </div>
      </div>
    </div>
  );
};
