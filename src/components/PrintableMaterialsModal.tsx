import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Grid2x2,
  Layers,
  Palette,
  Plus,
  Printer,
  Quote,
  Rows2,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';
import {
  ATTACHED_PRINTABLE_PDF_DECKS,
  AXIS_PRINT_COLOR_PALETTES,
  AxisPrintPalette,
  BW_PRINT_PALETTE,
  PRINTABLE_QUOTATION_CARDS,
  PrintableQuotationCard,
} from '../data/printableQuotesData';
import { MatrixParameter, ReflectionAxisId, ResolvedMatrixAxis } from '../types/contactWays';

interface PrintableMaterialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'builder' | 'attached';
}

type DeckContentMode = 'reflection' | 'quotes' | 'combined';
type PrintColorMode = 'simple_color' | 'bw';
type PrintPageLayout = '2_per_page' | '4_per_page';

interface BuiltPrintCard {
  id: string;
  kind: 'reflection' | 'quote';
  indexNumber: number;
  axisId: ReflectionAxisId;
  axis: ResolvedMatrixAxis;
  param?: MatrixParameter;
  quote?: PrintableQuotationCard;
}

/**
 * Delicate single-line somatic vector motifs per axis.
 * Clean monochrome/tinted linework that prints crisply in both simple color AND pure B&W.
 */
const AxisLineArtMotif: React.FC<{
  axisId: ReflectionAxisId;
  stroke: string;
  compact?: boolean;
}> = ({ axisId, stroke, compact = false }) => {
  const sizeClass = compact ? 'h-16 w-16' : 'h-28 w-28';

  if (axisId === 'mechanics') {
    // Balance & gravity arc with figure/center of gravity
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M14 96 C38 76, 82 76, 106 96"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M24 102 C46 88, 74 88, 96 102"
          stroke={stroke}
          strokeWidth="1"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="60" cy="26" r="8" stroke={stroke} strokeWidth="1.5" />
        <path
          d="M60 34 C58 50, 62 64, 60 80"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M32 50 C44 42, 76 42, 88 50"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="60" cy="58" r="3.5" fill={stroke} fillOpacity="0.2" stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  }

  if (axisId === 'perception') {
    // Tactile skin listening waves & rolling point of contact
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M22 92 C32 54, 48 34, 60 60 C72 86, 88 66, 98 28"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="10" stroke={stroke} strokeWidth="1.3" />
        <circle cx="60" cy="60" r="22" stroke={stroke} strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.7" />
        <circle cx="60" cy="60" r="34" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.45" />
        <circle cx="60" cy="60" r="3" fill={stroke} />
      </svg>
    );
  }

  if (axisId === 'behavior') {
    // Spherical time spiral & quiet center of waiting
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M60 60 C60 52, 70 52, 70 60 C70 72, 50 74, 48 60 C46 42, 74 38, 78 58 C82 82, 42 88, 36 62 C30 34, 78 24, 88 54 C96 78, 74 98, 48 96"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="3" fill={stroke} />
      </svg>
    );
  }

  // Ethics: clear threshold doorway & two respectful arcs meeting at interface
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={sizeClass}
      aria-hidden="true"
    >
      <path
        d="M36 98 V30 C36 22, 44 18, 60 18 C76 18, 84 22, 84 30 V98"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line x1="22" y1="98" x2="98" y2="98" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M24 62 C38 62, 48 56, 54 62"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M96 62 C82 62, 72 56, 66 62"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="60" cy="62" r="3" stroke={stroke} strokeWidth="1.3" />
    </svg>
  );
};

function chunkArray<T>(items: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}

export const PrintableMaterialsModal: React.FC<PrintableMaterialsModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'builder',
}) => {
  const { language, tr, openProfileSetSelector } = useContactWays();
  const { activeSet, activeAxes, projectedParametersByAxis, pickText } = useActiveMatrixSet();

  const [studioTab, setStudioTab] = useState<'builder' | 'attached'>(initialTab);
  const [contentMode, setContentMode] = useState<DeckContentMode>('reflection');
  const [colorMode, setColorMode] = useState<PrintColorMode>('simple_color');
  const [pageLayout, setPageLayout] = useState<PrintPageLayout>('2_per_page');
  const [bilingualMode, setBilingualMode] = useState<boolean>(true);
  const [includeCoverIndex, setIncludeCoverIndex] = useState<boolean>(true);

  const [selectedAxisIds, setSelectedAxisIds] = useState<ReflectionAxisId[]>([
    'mechanics',
    'perception',
    'behavior',
    'ethics',
  ]);
  const [selectedParamIds, setSelectedParamIds] = useState<string[]>([]);
  const [expandedPickerAxis, setExpandedPickerAxis] = useState<ReflectionAxisId | null>(null);

  const [customQuotes, setCustomQuotes] = useState<PrintableQuotationCard[]>([]);
  const [selectedQuoteIds, setSelectedQuoteIds] = useState<string[]>(() =>
    PRINTABLE_QUOTATION_CARDS.filter((q) => q.sourceCollection === 'ci_classics').map((q) => q.id),
  );
  const [showAddCustomQuote, setShowAddCustomQuote] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customQuoteText, setCustomQuoteText] = useState('');
  const [customAuthor, setCustomAuthor] = useState('');
  const [customAxisId, setCustomAxisId] = useState<ReflectionAxisId>('mechanics');

  const [previewPdfId, setPreviewPdfId] = useState<string | null>(null);

  // Sync initialTab when reopened
  useEffect(() => {
    if (isOpen) {
      setStudioTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Default parameter selection: first 3 Intro parameters per axis from the ACTIVE Matrix Set (12 core cards)
  const defaultActiveSetIntroParamIds = useMemo(() => {
    const ids: string[] = [];
    activeAxes.forEach((ax) => {
      const list = projectedParametersByAxis[ax.type] || [];
      const count = Math.min(3, Math.max(1, activeSet.thresholds.tier1Max || 3));
      list.slice(0, count).forEach((p) => ids.push(p.id));
    });
    return ids;
  }, [activeAxes, activeSet.thresholds.tier1Max, projectedParametersByAxis]);

  useEffect(() => {
    setSelectedParamIds(defaultActiveSetIntroParamIds);
  }, [activeSet.id, defaultActiveSetIntroParamIds]);

  const allQuotes = useMemo(
    () => [...PRINTABLE_QUOTATION_CARDS, ...customQuotes],
    [customQuotes],
  );

  const axisById = useMemo(() => {
    const map: Record<ReflectionAxisId, ResolvedMatrixAxis> = {} as Record<
      ReflectionAxisId,
      ResolvedMatrixAxis
    >;
    activeAxes.forEach((ax) => {
      map[ax.type] = ax;
    });
    return map;
  }, [activeAxes]);

  const toggleAxis = (axisId: ReflectionAxisId) => {
    setSelectedAxisIds((prev) => {
      const exists = prev.includes(axisId);
      if (exists) {
        if (prev.length === 1) return prev; // keep at least 1 axis active
        return prev.filter((id) => id !== axisId);
      }
      return [...prev, axisId];
    });
  };

  const toggleParam = (paramId: string) => {
    setSelectedParamIds((prev) =>
      prev.includes(paramId) ? prev.filter((id) => id !== paramId) : [...prev, paramId],
    );
  };

  const toggleQuote = (quoteId: string) => {
    setSelectedQuoteIds((prev) =>
      prev.includes(quoteId) ? prev.filter((id) => id !== quoteId) : [...prev, quoteId],
    );
  };

  const applyParamPreset = (preset: 'intro3' | 'expansion' | 'all' | 'none') => {
    if (preset === 'none') {
      setSelectedParamIds([]);
      return;
    }
    const next: string[] = [];
    activeAxes
      .filter((ax) => selectedAxisIds.includes(ax.type))
      .forEach((ax) => {
        const list = projectedParametersByAxis[ax.type] || [];
        if (preset === 'intro3') {
          list.slice(0, 3).forEach((p) => next.push(p.id));
        } else if (preset === 'expansion') {
          list.slice(0, Math.max(8, activeSet.thresholds.tier2Max || 8)).forEach((p) => next.push(p.id));
        } else {
          list.forEach((p) => next.push(p.id));
        }
      });
    setSelectedParamIds(next);
  };

  const applyQuotePreset = (preset: 'classics' | 'all' | 'none') => {
    if (preset === 'none') {
      setSelectedQuoteIds([]);
      return;
    }
    const filtered = allQuotes.filter((q) => {
      if (!selectedAxisIds.includes(q.axisId)) return false;
      if (preset === 'classics') {
        return q.sourceCollection === 'ci_classics' || q.sourceCollection === 'custom';
      }
      return true;
    });
    setSelectedQuoteIds(filtered.map((q) => q.id));
  };

  const handleAddCustomQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuote = customQuoteText.trim();
    if (!trimmedQuote) return;
    const trimmedTitle =
      customTitle.trim() || tr('הנחיית שיעור אישית', 'Custom Class Prompt');
    const trimmedAuthor = customAuthor.trim() || tr('הנחיית מנחה', 'Facilitator Note');
    const newId = `custom-q-${Date.now()}`;
    const newCard: PrintableQuotationCard = {
      id: newId,
      numberLabel: `★${customQuotes.length + 1}`,
      axisId: customAxisId,
      sourceCollection: 'custom',
      titleHe: trimmedTitle,
      titleEn: trimmedTitle,
      quoteHe: trimmedQuote,
      quoteEn: trimmedQuote,
      authorHe: trimmedAuthor,
      authorEn: trimmedAuthor,
      sourceHe: pickText(activeSet.name),
      sourceEn: activeSet.nameEn,
    };
    setCustomQuotes((prev) => [...prev, newCard]);
    setSelectedQuoteIds((prev) => [...prev, newId]);
    if (!selectedAxisIds.includes(customAxisId)) {
      setSelectedAxisIds((prev) => [...prev, customAxisId]);
    }
    setCustomTitle('');
    setCustomQuoteText('');
    setCustomAuthor('');
    setShowAddCustomQuote(false);
  };

  // Build ordered printable card deck
  const builtCards = useMemo<BuiltPrintCard[]>(() => {
    const cards: BuiltPrintCard[] = [];
    let counter = 1;

    if (contentMode === 'reflection' || contentMode === 'combined') {
      activeAxes
        .filter((ax) => selectedAxisIds.includes(ax.type))
        .forEach((ax) => {
          const params = (projectedParametersByAxis[ax.type] || []).filter((p) =>
            selectedParamIds.includes(p.id),
          );
          params.forEach((p) => {
            cards.push({
              id: `ref-${p.id}`,
              kind: 'reflection',
              indexNumber: counter++,
              axisId: ax.type,
              axis: ax,
              param: p,
            });
          });
        });
    }

    if (contentMode === 'quotes' || contentMode === 'combined') {
      allQuotes
        .filter((q) => selectedAxisIds.includes(q.axisId) && selectedQuoteIds.includes(q.id))
        .forEach((q) => {
          const ax = axisById[q.axisId] || activeAxes[0];
          if (!ax) return;
          cards.push({
            id: `quo-${q.id}`,
            kind: 'quote',
            indexNumber: counter++,
            axisId: q.axisId,
            axis: ax,
            quote: q,
          });
        });
    }

    return cards;
  }, [
    activeAxes,
    allQuotes,
    axisById,
    contentMode,
    projectedParametersByAxis,
    selectedAxisIds,
    selectedParamIds,
    selectedQuoteIds,
  ]);

  const cardsPerPage = pageLayout === '4_per_page' ? 4 : 2;
  const paginatedCardSheets = useMemo(
    () => chunkArray(builtCards, cardsPerPage),
    [builtCards, cardsPerPage],
  );

  const getPalette = (axisId: ReflectionAxisId): AxisPrintPalette => {
    if (colorMode === 'bw') return BW_PRINT_PALETTE;
    return AXIS_PRINT_COLOR_PALETTES[axisId] || AXIS_PRINT_COLOR_PALETTES.mechanics;
  };

  const handlePrintDeck = () => {
    if (builtCards.length === 0) return;
    document.body.classList.add('ci-printing-deck');
    const cleanup = () => {
      document.body.classList.remove('ci-printing-deck');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(cleanup, 1200);
    }, 60);
  };

  if (!isOpen) return null;

  const isHe = language === 'he';
  const totalPages = paginatedCardSheets.length + (includeCoverIndex && builtCards.length > 0 ? 1 : 0);

  const renderCard = (card: BuiltPrintCard) => {
    const palette = getPalette(card.axisId);
    const isCompact = pageLayout === '4_per_page';
    const axisHeaderPrimary = `${pickText(card.axis.letter)} · ${pickText(card.axis.title)}`;
    const axisHeaderSecondary = isHe ? card.axis.titleEn : card.axis.titleHe;

    if (card.kind === 'reflection' && card.param) {
      const p = card.param;
      const primaryTitle = pickText(p.title);
      const secondaryTitle = isHe ? p.title.en : p.title.he;
      const showSecondaryTitle =
        bilingualMode && secondaryTitle && secondaryTitle.trim() !== primaryTitle.trim();

      const primaryDesc = pickText(p.detailedExplanation) || pickText(p.reflectionPrompt);
      const secondaryDesc = isHe
        ? p.detailedExplanation?.en || p.reflectionPrompt.en
        : p.detailedExplanation?.he || p.reflectionPrompt.he;

      const underPrimary = pickText(p.underDesc);
      const flowPrimary = pickText(p.flowDesc);
      const overPrimary = pickText(p.overDesc);

      return (
        <article
          key={card.id}
          style={{
            borderColor: palette.border,
            backgroundColor: '#FFFFFF',
          }}
          className={`ci-print-card flex flex-col justify-between rounded-xl border-[1.5px] overflow-hidden ${
            isCompact ? 'h-full' : 'min-h-[126mm]'
          }`}
        >
          {/* Top Axis Strip */}
          <div
            style={{
              backgroundColor: palette.headerBg,
              color: palette.headerText,
            }}
            className={`flex items-center justify-between gap-2 ${
              isCompact ? 'px-3 py-1.5 text-[10px]' : 'px-4 py-2 text-[11px]'
            } font-semibold`}
          >
            <span className="truncate">
              {axisHeaderPrimary}
              {bilingualMode && !isCompact && axisHeaderSecondary !== pickText(card.axis.title)
                ? `  |  ${axisHeaderSecondary}`
                : ''}
            </span>
            <span className="font-mono-tabular shrink-0 rounded border border-white/40 px-1.5 py-0.5 text-[10px] font-bold">
              #{String(card.indexNumber).padStart(2, '0')}
            </span>
          </div>

          {/* Card Body */}
          <div
            className={`flex flex-1 gap-3 ${
              isCompact ? 'flex-col p-3' : 'flex-row-reverse p-4'
            }`}
          >
            {/* Visual Column (Left in RTL / Right in LTR on 2-per-page) */}
            {!isCompact && (
              <div
                style={{ borderColor: `${palette.border}33` }}
                className="flex w-[30%] shrink-0 flex-col items-center justify-between border-e border-dashed pe-3 py-1 text-center"
              >
                <div
                  style={{
                    backgroundColor: palette.tintBg,
                    borderColor: `${palette.border}40`,
                  }}
                  className="flex h-32 w-full items-center justify-center rounded-xl border"
                >
                  <AxisLineArtMotif axisId={card.axisId} stroke={palette.inkStroke} />
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-bold tracking-wide text-[#111827]">
                    EYE-on-CI
                  </div>
                  <div className="text-[9px] text-[#5C6B70] leading-tight">
                    {pickText(activeSet.name)}
                  </div>
                </div>
              </div>
            )}

            {/* Content Column */}
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5 text-start">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3
                      className={`font-display font-bold text-[#264653] leading-snug ${
                        isCompact ? 'text-sm' : 'text-lg'
                      }`}
                    >
                      {primaryTitle}
                    </h3>
                    {showSecondaryTitle && (
                      <div
                        className={`font-semibold text-[#5C6B70] ${
                          isCompact ? 'text-[11px]' : 'text-xs'
                        }`}
                      >
                        {secondaryTitle}
                      </div>
                    )}
                  </div>
                  {isCompact && (
                    <div className="shrink-0 opacity-85">
                      <AxisLineArtMotif axisId={card.axisId} stroke={palette.inkStroke} compact />
                    </div>
                  )}
                </div>

                {!isCompact && primaryDesc && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#222B2E]">
                    {primaryDesc}
                  </p>
                )}
                {!isCompact &&
                  bilingualMode &&
                  secondaryDesc &&
                  secondaryDesc.trim() !== primaryDesc.trim() && (
                    <p className="mt-0.5 text-[10px] not-italic leading-snug text-[#5C6B70]">
                      {secondaryDesc}
                    </p>
                  )}
              </div>

              {/* Under / Flow / Over Check-In Box */}
              <div
                style={{ borderColor: `${palette.border}66` }}
                className={`rounded-lg border ${isCompact ? 'p-2 space-y-1' : 'p-2.5 space-y-1.5'}`}
              >
                <div
                  style={{ color: palette.accent }}
                  className="text-[10px] font-bold flex items-center justify-between"
                >
                  <span>
                    {tr('איפה אני ממוקם כרגע?', 'Where am I right now?')}
                    {bilingualMode
                      ? isHe
                        ? '  |  Where am I right now?'
                        : '  |  איפה אני ממוקם כרגע?'
                      : ''}
                  </span>
                </div>

                <div className="space-y-1 text-[10px] leading-snug text-[#111827]">
                  <div className="flex items-start gap-1.5">
                    <span className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-[2px] border border-[#111827]" />
                    <div className="min-w-0">
                      <span className="font-bold">{tr('תת-תגובה (Under):', 'Under:')} </span>
                      <span>{underPrimary}</span>
                      {bilingualMode && !isCompact && isHe && p.underDesc.en && (
                        <div className="text-[9px] text-[#5C6B70]">Under: {p.underDesc.en}</div>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: palette.tintBg,
                      borderColor: palette.border,
                    }}
                    className="flex items-start gap-1.5 rounded border px-1.5 py-1"
                  >
                    <span className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-[2px] border-[1.5px] border-[#111827]" />
                    <div className="min-w-0">
                      <span className="font-bold">
                        {tr('אינטגרטיבית (Flow):', 'Flow:')} {' '}
                      </span>
                      <span>{flowPrimary}</span>
                      {bilingualMode && !isCompact && isHe && p.flowDesc.en && (
                        <div className="text-[9px] text-[#5C6B70]">Flow: {p.flowDesc.en}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-1.5">
                    <span className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-[2px] border border-[#111827]" />
                    <div className="min-w-0">
                      <span className="font-bold">{tr('תגובת יתר (Over):', 'Over:')} </span>
                      <span>{overPrimary}</span>
                      {bilingualMode && !isCompact && isHe && p.overDesc.en && (
                        <div className="text-[9px] text-[#5C6B70]">Over: {p.overDesc.en}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Writing Lines for Personal Insight */}
              <div className="space-y-1.5 pt-0.5">
                <div className="text-[9.5px] font-semibold text-[#5C6B70]">
                  {tr('תובנה אישית:', 'Personal Insight:')}
                  {bilingualMode ? (isHe ? ' / Personal Insight' : ' / תובנה אישית') : ''}
                </div>
                {Array.from({ length: isCompact ? 2 : 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`${isCompact ? 'h-3.5' : 'h-4'} border-b border-[#A8A29E]`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div
            style={{ backgroundColor: palette.tintBg, borderColor: `${palette.border}33` }}
            className="flex items-center justify-between border-t px-3 py-1 text-[9px] text-[#5C6B70]"
          >
            <span>EYE-on-CI · {pickText(activeSet.name)}</span>
            <span>CC BY-NC-SA · zoharrb@gmail.com</span>
          </div>
        </article>
      );
    }

    // Quotation Card
    const q = card.quote!;
    const primaryTitle = isHe ? q.titleHe : q.titleEn;
    const secondaryTitle = isHe ? q.titleEn : q.titleHe;
    const primaryQuote = isHe ? q.quoteHe : q.quoteEn;
    const secondaryQuote = isHe ? q.quoteEn : q.quoteHe;
    const primaryAuthor = isHe ? q.authorHe : q.authorEn;
    const secondaryAuthor = isHe ? `${q.authorEn} · ${q.sourceEn}` : `${q.authorHe} · ${q.sourceHe}`;

    return (
      <article
        key={card.id}
        style={{
          borderColor: palette.border,
          backgroundColor: '#FFFFFF',
        }}
        className={`ci-print-card flex flex-col justify-between rounded-xl border-[1.5px] overflow-hidden ${
          isCompact ? 'h-full' : 'min-h-[126mm]'
        }`}
      >
        {/* Top Axis Strip */}
        <div
          style={{
            backgroundColor: palette.headerBg,
            color: palette.headerText,
          }}
          className={`flex items-center justify-between gap-2 ${
            isCompact ? 'px-3 py-1.5 text-[10px]' : 'px-4 py-2 text-[11px]'
          } font-semibold`}
        >
          <span className="truncate">
            {axisHeaderPrimary}
            {bilingualMode && !isCompact && axisHeaderSecondary !== pickText(card.axis.title)
              ? `  |  ${axisHeaderSecondary}`
              : ''}
          </span>
          <span className="font-mono-tabular shrink-0 rounded border border-white/40 px-1.5 py-0.5 text-[10px] font-bold">
            {q.numberLabel}
          </span>
        </div>

        {/* Body */}
        <div
          className={`flex flex-1 gap-4 ${
            isCompact ? 'flex-col p-3.5' : 'flex-row-reverse p-5'
          }`}
        >
          {!isCompact && (
            <div
              style={{ borderColor: `${palette.border}33` }}
              className="flex w-[28%] shrink-0 flex-col items-center justify-between border-e border-dashed pe-3 py-2 text-center"
            >
              <div
                style={{
                  backgroundColor: palette.tintBg,
                  borderColor: `${palette.border}40`,
                }}
                className="flex h-36 w-full items-center justify-center rounded-xl border"
              >
                <AxisLineArtMotif axisId={card.axisId} stroke={palette.inkStroke} />
              </div>
              <div className="text-[10px] font-bold text-[#111827]">EYE-on-CI · Quotes</div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 text-start">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3
                    className={`font-display font-bold text-[#264653] ${
                      isCompact ? 'text-sm' : 'text-lg'
                    }`}
                  >
                    {primaryTitle}
                  </h3>
                  {bilingualMode && secondaryTitle !== primaryTitle && (
                    <div className="text-xs font-semibold text-[#5C6B70]">{secondaryTitle}</div>
                  )}
                </div>
                {isCompact && (
                  <AxisLineArtMotif axisId={card.axisId} stroke={palette.inkStroke} compact />
                )}
              </div>

              <blockquote
                style={{
                  backgroundColor: palette.tintBg,
                  borderColor: `${palette.border}44`,
                }}
                className={`rounded-xl border ${
                  isCompact ? 'p-2.5 text-xs' : 'p-3.5 text-sm'
                } font-medium leading-relaxed text-[#111827]`}
              >
                “{primaryQuote}”
              </blockquote>

              {bilingualMode && secondaryQuote !== primaryQuote && (
                <p
                  className={`${
                    isCompact ? 'text-[10.5px]' : 'text-xs'
                  } not-italic leading-relaxed text-[#44403C]`}
                >
                  “{secondaryQuote}”
                </p>
              )}
            </div>

            <div
              style={{ borderColor: `${palette.border}40` }}
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-2 text-[10.5px]"
            >
              <span className="font-bold text-[#264653]">{primaryAuthor}</span>
              <span className="text-[#5C6B70]">{secondaryAuthor}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{ backgroundColor: palette.tintBg, borderColor: `${palette.border}33` }}
          className="flex items-center justify-between border-t px-3 py-1 text-[9px] text-[#5C6B70]"
        >
          <span>EYE-on-CI · {tr('קלפי השראה וציטוטים', 'Quotation Cards')}</span>
          <span>CC BY-NC-SA · zoharrb@gmail.com</span>
        </div>
      </article>
    );
  };

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tr('הדפסת תוצרים פיזיים לשיעור', 'Print Physical Class Materials')}
      className="ci-print-modal-root fixed inset-0 z-[9000] flex flex-col bg-[#FCFBF8]"
    >
      {/* Top Studio Toolbar (Hidden on print) */}
      <header className="ci-no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#3B6978]/15 bg-[#FCFBF8]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#3B6978] text-white">
            <Printer className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display truncate text-lg font-bold text-[#264653] sm:text-xl">
              {tr('הדפסת תוצרים פיזיים לשיעור', 'Physical Class Printables Studio')}
            </h2>
            <p className="truncate text-xs text-[#5C6B70]">
              {tr('סט פעיל:', 'Active Set:')} {pickText(activeSet.name)} ·{' '}
              {tr(
                'צבעוני פשוט המותאם גם להדפסה בשחור-לבן',
                'Simple color shades optimized for B&W printing too',
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Clean Text-Only Mode Switcher Tabs with Ochre Active Underline */}
          <div className="flex items-center gap-5 border-b border-[#3B6978]/10">
            <button
              type="button"
              onClick={() => setStudioTab('builder')}
              className={`-mb-px inline-flex items-center gap-1.5 border-b-2 px-1 pb-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                studioTab === 'builder'
                  ? 'border-[#D8A458] text-[#264653]'
                  : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#3B6978]" />
              <span>{tr('מחולל כרטיסיות לשיעור', 'Card Deck Builder')}</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioTab('attached')}
              className={`-mb-px inline-flex items-center gap-1.5 border-b-2 px-1 pb-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                studioTab === 'attached'
                  ? 'border-[#D8A458] text-[#264653]'
                  : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-[#3B6978]" />
              <span>{tr('כרטיסיות PDF מצורפות (2)', 'Attached PDF Decks (2)')}</span>
            </button>
          </div>

          {studioTab === 'builder' && (
            <button
              type="button"
              disabled={builtCards.length === 0}
              onClick={handlePrintDeck}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] disabled:opacity-45 whitespace-nowrap transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>
                {tr('הדפס / שמור כ־PDF ({pages} עמ׳)', 'Print / Save PDF ({pages} pp.)', {
                  pages: totalPages,
                })}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={tr('סגור', 'Close')}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-white text-[#5C6B70] hover:bg-[#FCFBF8] hover:text-[#264653]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {studioTab === 'attached' ? (
        <div className="ci-no-print flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-5xl space-y-5">
            <div className="rounded-2xl border border-[#3B6978]/15 bg-white p-5">
              <h3 className="font-display text-base font-bold text-[#264653]">
                {tr(
                  'חבילות כרטיסיות מוכנות להדפסה (PDF מצורף)',
                  'Ready-to-Print PDF Card Decks (Attached)',
                )}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C6B70]">
                {tr(
                  'שתי חבילות מקוריות ומעומדות להדפסה מיידית בסטודיו — כוללות איורים, קוד QR לכניסה לאפליקציה, קווי גזירה ומדריך למנחה.',
                  'Two original print-ready decks formatted for immediate studio printing — complete with illustrations, app QR code, cut lines, and facilitator notes.',
                )}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {ATTACHED_PRINTABLE_PDF_DECKS.map((deck) => {
                const isPreviewOpen = previewPdfId === deck.id;
                return (
                  <div
                    key={deck.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#3B6978]/15 bg-white p-5 space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#5C6B70]">
                        <span style={{ color: deck.accentColor }} className="font-bold">
                          PDF
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {tr('{cards} כרטיסיות', '{cards} cards', { cards: deck.cardsCount })}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {tr('{pages} עמודי A4', '{pages} A4 pages', { pages: deck.pagesCount })}
                        </span>
                      </div>

                      <h4 className="font-display text-base font-bold text-[#264653]">
                        {tr(deck.titleHe, deck.titleEn)}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#5C6B70]">
                        {tr(deck.subtitleHe, deck.subtitleEn)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#3B6978]/15">
                      <a
                        href={deck.href}
                        download={deck.downloadName}
                        style={{ backgroundColor: deck.accentColor }}
                        className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{tr('הורד PDF להדפסה', 'Download Print PDF')}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setPreviewPdfId(isPreviewOpen ? null : deck.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-2 text-xs font-semibold text-[#222B2E] hover:bg-[#3B6978]/[0.06] whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>
                          {isPreviewOpen
                            ? tr('סגור תצוגה', 'Hide Preview')
                            : tr('תצוגה מקדימה', 'Preview')}
                        </span>
                      </button>

                      <a
                        href={deck.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-medium text-[#5C6B70] hover:text-[#264653] whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{tr('פתח בלשונית', 'Open Tab')}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {previewPdfId && (() => {
              const activeDeck = ATTACHED_PRINTABLE_PDF_DECKS.find((d) => d.id === previewPdfId);
              if (!activeDeck) return null;
              return (
                <div className="rounded-2xl border border-[#3B6978]/15 bg-white overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#3B6978]/15 px-4 py-2.5 bg-[#FCFBF8]">
                    <span className="font-display text-xs font-bold text-[#264653]">
                      {tr(activeDeck.titleHe, activeDeck.titleEn)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewPdfId(null)}
                      className="rounded-lg p-1 text-[#5C6B70] hover:bg-white hover:text-[#264653]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <iframe
                    src={activeDeck.href}
                    title={tr(activeDeck.titleHe, activeDeck.titleEn)}
                    className="h-[68vh] w-full border-0"
                  />
                </div>
              );
            })()}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
          {/* Configurator Rail (Hidden on print) */}
          <aside className="ci-no-print w-full shrink-0 overflow-y-auto border-b border-[#3B6978]/15 bg-white p-4 space-y-5 lg:w-[370px] lg:border-b-0 lg:border-e">
            {/* Active Set Banner */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06] px-3 py-2.5">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#3B6978]">
                  {tr('מקור ברירת מחדל — הסט הפעיל', 'Default Source — Active Set')}
                </div>
                <div className="truncate font-display text-xs font-bold text-[#264653]">
                  {pickText(activeSet.name)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openProfileSetSelector();
                }}
                className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/35 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3B6978] hover:bg-[#3B6978]/12/40 whitespace-nowrap"
              >
                <Layers className="h-3 w-3" />
                <span>{tr('החלף סט', 'Switch Set')}</span>
              </button>
            </div>

            {/* 1. Deck Content Type */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#264653]">
                {tr('1. סוג הכרטיסיות להדפסה', '1. Card Deck Type')}
              </div>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#FCFBF8] p-1 border border-[#3B6978]/15">
                {(
                  [
                    { id: 'reflection', he: 'רפלקציה', en: 'Reflection' },
                    { id: 'quotes', he: 'ציטוטים', en: 'Quotes' },
                    { id: 'combined', he: 'משולב', en: 'Combined' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContentMode(item.id)}
                    className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      contentMode === item.id
                        ? 'bg-[#3B6978] text-white'
                        : 'text-[#5C6B70] hover:text-[#264653]'
                    }`}
                  >
                    {tr(item.he, item.en)}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Axis Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#264653]">
                  {tr('2. בחירת צירים (מתוך הסט הפעיל)', '2. Select Axes (Active Set)')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedAxisIds(activeAxes.map((a) => a.type))}
                  className="text-[11px] font-semibold text-[#3B6978] hover:underline"
                >
                  {tr('בחר הכל', 'Select All')}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {activeAxes.map((ax) => {
                  const selected = selectedAxisIds.includes(ax.type);
                  const pal = AXIS_PRINT_COLOR_PALETTES[ax.type];
                  return (
                    <button
                      key={ax.slotId}
                      type="button"
                      onClick={() => toggleAxis(ax.type)}
                      style={
                        selected
                          ? {
                              borderColor: pal.border,
                              backgroundColor: pal.tintBg,
                              color: pal.headerBg,
                            }
                          : undefined
                      }
                      className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-start text-xs font-semibold transition-colors ${
                        selected
                          ? ''
                          : 'border-[#3B6978]/15 bg-white text-[#5C6B70] hover:bg-[#FCFBF8]'
                      }`}
                    >
                      <span className="truncate">
                        {pickText(ax.letter)}. {pickText(ax.shortLabel)}
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Parameters Picker (for Reflection / Combined) */}
            {(contentMode === 'reflection' || contentMode === 'combined') && (
              <div className="space-y-2.5 border-t border-[#3B6978]/15 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#264653]">
                    {tr('3. בחירת פרמטרים', '3. Select Parameters')} ({selectedParamIds.length})
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyParamPreset('intro3')}
                    className="rounded-lg border border-[#3B6978]/35/50 bg-[#3B6978]/[0.06] px-2.5 py-1 text-[11px] font-semibold text-[#3B6978] hover:bg-[#3B6978]/12"
                  >
                    {tr('היכרות (3 לציר)', 'Intro (3 / axis)')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyParamPreset('expansion')}
                    className="rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] px-2.5 py-1 text-[11px] font-medium text-[#222B2E] hover:bg-[#F0F9FF]"
                  >
                    {tr('כולל הרחבה', '+ Expansion')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyParamPreset('all')}
                    className="rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] px-2.5 py-1 text-[11px] font-medium text-[#222B2E] hover:bg-[#F0F9FF]"
                  >
                    {tr('כל הסט', 'All')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyParamPreset('none')}
                    className="rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1 text-[11px] font-medium text-[#5C6B70] hover:text-[#BE123C]"
                  >
                    {tr('נקה', 'Clear')}
                  </button>
                </div>

                <div className="space-y-1.5">
                  {activeAxes
                    .filter((ax) => selectedAxisIds.includes(ax.type))
                    .map((ax) => {
                      const list = projectedParametersByAxis[ax.type] || [];
                      const pickedCount = list.filter((p) => selectedParamIds.includes(p.id)).length;
                      const isExpanded = expandedPickerAxis === ax.type;
                      return (
                        <div
                          key={ax.slotId}
                          className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8]/60 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPickerAxis(isExpanded ? null : ax.type)
                            }
                            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-xs font-semibold text-[#222B2E] hover:bg-white"
                          >
                            <span className="truncate">
                              {pickText(ax.letter)}. {pickText(ax.shortLabel)}
                            </span>
                            <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-[#5C6B70] tabular-nums">
                              <span>
                                {pickedCount}/{list.length}
                              </span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                          </button>

                          {isExpanded && (
                            <div className="max-h-44 overflow-y-auto border-t border-[#3B6978]/15 bg-white p-2 space-y-1">
                              {list.map((p, idx) => {
                                const checked = selectedParamIds.includes(p.id);
                                return (
                                  <label
                                    key={p.id}
                                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-xs hover:bg-[#FCFBF8]"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleParam(p.id)}
                                      className="h-3.5 w-3.5 rounded accent-[#3B6978]"
                                    />
                                    <span className="font-mono-tabular text-[10px] text-[#5C6B70]/80 w-5">
                                      {idx + 1}.
                                    </span>
                                    <span className="truncate text-[#222B2E]">
                                      {pickText(p.title)}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* 4. Quotations Picker (for Quotes / Combined) */}
            {(contentMode === 'quotes' || contentMode === 'combined') && (
              <div className="space-y-2.5 border-t border-[#3B6978]/15 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#264653]">
                    {tr('ציטוטים והשראה לשיעור', 'Class Quotations')} ({selectedQuoteIds.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAddCustomQuote((s) => !s)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B6978] hover:underline"
                  >
                    <Plus className="h-3 w-3" />
                    <span>{tr('הוסף ציטוט אישי', 'Add Custom')}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyQuotePreset('classics')}
                    className="rounded-lg border border-[#0EA5E9]/45 bg-[#F0F9FF] px-2.5 py-1 text-[11px] font-semibold text-[#0369A1]"
                  >
                    {tr('12 ציטוטי הליבה', '12 Core Quotes')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyQuotePreset('all')}
                    className="rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] px-2.5 py-1 text-[11px] font-medium text-[#222B2E]"
                  >
                    {tr('+ כאן ועכשיו', '+ Here & Now')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyQuotePreset('none')}
                    className="rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1 text-[11px] font-medium text-[#5C6B70]"
                  >
                    {tr('נקה', 'Clear')}
                  </button>
                </div>

                {showAddCustomQuote && (
                  <form
                    onSubmit={handleAddCustomQuote}
                    className="space-y-2 rounded-xl border border-[#3B6978]/35/45 bg-[#3B6978]/[0.06] p-3"
                  >
                    <select
                      value={customAxisId}
                      onChange={(e) => setCustomAxisId(e.target.value as ReflectionAxisId)}
                      className="w-full rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1.5 text-xs text-[#222B2E]"
                    >
                      {activeAxes.map((ax) => (
                        <option key={ax.slotId} value={ax.type}>
                          {pickText(ax.letter)}. {pickText(ax.shortLabel)}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder={tr('כותרת קצרה לקלף...', 'Short card title...')}
                      className="w-full rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1.5 text-xs text-[#222B2E]"
                    />
                    <textarea
                      rows={2}
                      value={customQuoteText}
                      onChange={(e) => setCustomQuoteText(e.target.value)}
                      placeholder={tr('טקסט הציטוט או ההנחיה לשיעור...', 'Quote or class prompt text...')}
                      className="w-full rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1.5 text-xs text-[#222B2E]"
                    />
                    <input
                      type="text"
                      value={customAuthor}
                      onChange={(e) => setCustomAuthor(e.target.value)}
                      placeholder={tr('מחבר/ת או מקור (אופציונלי)...', 'Author or source (optional)...')}
                      className="w-full rounded-lg border border-[#3B6978]/15 bg-white px-2.5 py-1.5 text-xs text-[#222B2E]"
                    />
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setShowAddCustomQuote(false)}
                        className="rounded-lg px-2.5 py-1 text-xs text-[#5C6B70]"
                      >
                        {tr('ביטול', 'Cancel')}
                      </button>
                      <button
                        type="submit"
                        disabled={!customQuoteText.trim()}
                        className="rounded-lg bg-[#3B6978] px-3 py-1 text-xs font-semibold text-white disabled:opacity-45"
                      >
                        {tr('הוסף לסט', 'Add Card')}
                      </button>
                    </div>
                  </form>
                )}

                <div className="max-h-48 overflow-y-auto space-y-1 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8]/60 p-2">
                  {allQuotes
                    .filter((q) => selectedAxisIds.includes(q.axisId))
                    .map((q) => {
                      const checked = selectedQuoteIds.includes(q.id);
                      return (
                        <label
                          key={q.id}
                          className="flex cursor-pointer items-start gap-2 rounded-lg bg-white px-2.5 py-1.5 text-xs hover:bg-[#F0F9FF]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleQuote(q.id)}
                            className="mt-0.5 h-3.5 w-3.5 rounded accent-[#0369A1]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-semibold text-[#222B2E]">
                              {isHe ? q.titleHe : q.titleEn}
                            </div>
                            <div className="truncate text-[10px] text-[#5C6B70]">
                              {isHe ? q.authorHe : q.authorEn}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                </div>
              </div>
            )}

            {/* 5. Print Appearance & Layout */}
            <div className="space-y-3 border-t border-[#3B6978]/15 pt-4">
              <div className="text-xs font-bold text-[#264653]">
                {tr('עיצוב ופריסת הדפסה (A4)', 'Print Palette & A4 Layout')}
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setColorMode('simple_color')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    colorMode === 'simple_color'
                      ? 'border-[#3B6978] bg-[#3B6978]/[0.06] text-[#3B6978]'
                      : 'border-[#3B6978]/15 bg-white text-[#5C6B70]'
                  }`}
                >
                  <Palette className="h-3.5 w-3.5" />
                  <span>{tr('צבעוני פשוט', 'Simple Color')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('bw')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    colorMode === 'bw'
                      ? 'border-[#18181B] bg-[#18181B] text-white'
                      : 'border-[#3B6978]/15 bg-white text-[#5C6B70]'
                  }`}
                >
                  <Quote className="h-3.5 w-3.5" />
                  <span>{tr('שחור-לבן (B&W)', 'Black & White')}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPageLayout('2_per_page')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    pageLayout === '2_per_page'
                      ? 'border-[#0369A1] bg-[#F0F9FF] text-[#0369A1]'
                      : 'border-[#3B6978]/15 bg-white text-[#5C6B70]'
                  }`}
                >
                  <Rows2 className="h-3.5 w-3.5" />
                  <span>{tr('2 בעמוד (גדול)', '2 / page (Full)')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPageLayout('4_per_page')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    pageLayout === '4_per_page'
                      ? 'border-[#0369A1] bg-[#F0F9FF] text-[#0369A1]'
                      : 'border-[#3B6978]/15 bg-white text-[#5C6B70]'
                  }`}
                >
                  <Grid2x2 className="h-3.5 w-3.5" />
                  <span>{tr('4 בעמוד (כיס)', '4 / page (Pocket)')}</span>
                </button>
              </div>

              <div className="space-y-1.5 text-xs text-[#222B2E]">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={bilingualMode}
                    onChange={(e) => setBilingualMode(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#3B6978]"
                  />
                  <span>{tr('טקסט דו-לשוני על הקלף', 'Bilingual card text')}</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={includeCoverIndex}
                    onChange={(e) => setIncludeCoverIndex(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#3B6978]"
                  />
                  <span>
                    {tr('כלול עמוד הנחיה ואינדקס למנחה', 'Include Facilitator Guide & Index page')}
                  </span>
                </label>
              </div>
            </div>
          </aside>

          {/* Live A4 Print Preview Stage */}
          <div className="flex-1 overflow-y-auto bg-[#ECEAE4] p-4 sm:p-6">
            {builtCards.length === 0 ? (
              <div className="ci-no-print mx-auto mt-12 max-w-md rounded-2xl border border-dashed border-[#A8A29E] bg-white p-8 text-center space-y-3">
                <p className="font-display text-sm font-bold text-[#264653]">
                  {tr('לא נבחרו כרטיסיות להדפסה', 'No cards selected for printing')}
                </p>
                <p className="text-xs text-[#5C6B70]">
                  {tr(
                    'בחר לפחות ציר אחד ופרמטרים או ציטוטים מהתפריט כדי ליצור גיליונות A4 מוכנים להדפסה.',
                    'Select at least one axis and parameters or quotations to generate print-ready A4 sheets.',
                  )}
                </p>
              </div>
            ) : (
              <div className="mx-auto max-w-[210mm] space-y-6">
                <div className="ci-no-print flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C6B70]">
                  <span>
                    {tr(
                      'תצוגה מקדימה להדפסה: {cards} כרטיסיות · {pages} עמודי A4',
                      'Print preview: {cards} cards · {pages} A4 pages',
                      { cards: builtCards.length, pages: totalPages },
                    )}
                  </span>
                  <span>
                    {colorMode === 'simple_color'
                      ? tr(
                          'גוונים פשוטים — קריאים וברורים גם במדפסת שחור-לבן',
                          'Simple shades — crisp contrast even on B&W printers',
                        )
                      : tr('מצב שחור-לבן מלא', 'Pure Black & White mode')}
                  </span>
                </div>

                {/* Optional Page 1: Facilitator Cover & Card Index */}
                {includeCoverIndex && (
                  <section className="ci-print-sheet rounded-xl border border-[#3B6978]/15 bg-white p-7 shadow-sm space-y-5">
                    <div className="border-b-2 border-[#18181B] pb-3 flex items-end justify-between gap-4">
                      <div>
                        <div className="text-[10px] font-semibold tracking-wider text-[#5C6B70]">
                          EYE-on-CI · {pickText(activeSet.name)}
                        </div>
                        <h1 className="font-display text-xl font-bold text-[#264653] mt-0.5">
                          {tr(
                            'ערכה פיזית לשיעור: קלפי רפלקציה והשראה',
                            'Physical Class Deck: Reflection & Quotation Cards',
                          )}
                        </h1>
                      </div>
                      <div className="text-end text-xs font-semibold text-[#5C6B70] tabular-nums">
                        {tr('{cards} קלפים', '{cards} cards', { cards: builtCards.length })}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-1.5 text-xs leading-relaxed text-[#222B2E]">
                      <div className="font-display font-bold text-[#264653]">
                        {tr('הנחיה למנחה ואופני שימוש', 'Facilitator Guide & Class Formats')}
                      </div>
                      <p>
                        {tr(
                          '• התבוננות שקטה: הציעו לרוקדים לבחור קלף לפני, במהלך או בסיום סבב (20–30 דקות), להביט במושג או בציטוט ולשאול ללא שיפוטיות: "איפה אני ממוקם כרגע?"',
                          '• Silent anchor: Invite dancers to draw a card before, during, or after a 20–30 min round and ask without judgment: "Where am I right now?"',
                        )}
                      </p>
                      <p>
                        {tr(
                          '• סימון וכתיבה: סמנו בעט על הרצף שבין Under, Flow ו־Over, ונסחו תובנה אישית בשורות שבתחתית הקלף.',
                          '• Pen check-in: Mark Under, Flow, or Over with a pen and note a brief personal insight on the bottom lines.',
                        )}
                      </p>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-[#3B6978]/15">
                      <table className="w-full text-start text-[11px]">
                        <thead className="bg-[#18181B] text-white">
                          <tr>
                            <th className="px-2.5 py-1.5 font-semibold w-10">#</th>
                            <th className="px-2.5 py-1.5 font-semibold">
                              {tr('ציר', 'Axis')}
                            </th>
                            <th className="px-2.5 py-1.5 font-semibold">
                              {tr('קלף / נושא', 'Card / Topic')}
                            </th>
                            <th className="px-2.5 py-1.5 font-semibold">
                              {tr('מוקד / מקור', 'Flow Anchor / Author')}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E7E5E4]">
                          {builtCards.map((c) => {
                            const pal = getPalette(c.axisId);
                            return (
                              <tr key={c.id} className="even:bg-[#FCFBF8]">
                                <td className="px-2.5 py-1.5 font-mono-tabular font-bold text-[#111827]">
                                  {c.indexNumber}
                                </td>
                                <td className="px-2.5 py-1.5 font-semibold" style={{ color: pal.accent }}>
                                  {pickText(c.axis.letter)}. {pickText(c.axis.shortLabel)}
                                </td>
                                <td className="px-2.5 py-1.5 font-semibold text-[#264653]">
                                  {c.kind === 'reflection' && c.param
                                    ? pickText(c.param.title)
                                    : c.quote
                                      ? isHe
                                        ? c.quote.titleHe
                                        : c.quote.titleEn
                                      : ''}
                                </td>
                                <td className="px-2.5 py-1.5 text-[#5C6B70]">
                                  {c.kind === 'reflection' && c.param
                                    ? pickText(c.param.flowDesc)
                                    : c.quote
                                      ? isHe
                                        ? c.quote.authorHe
                                        : c.quote.authorEn
                                      : ''}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="pt-2 text-center text-[10px] text-[#5C6B70]">
                      CC BY-NC-SA · Zohar Rabinovitch · zoharrb@gmail.com
                    </div>
                  </section>
                )}

                {/* Paginated A4 Card Sheets */}
                {paginatedCardSheets.map((sheetCards, sheetIdx) => (
                  <section
                    key={sheetIdx}
                    className="ci-print-sheet rounded-xl border border-[#3B6978]/15 bg-white p-5 shadow-sm"
                  >
                    {pageLayout === '2_per_page' ? (
                      <div className="flex flex-col justify-between gap-3">
                        {sheetCards.map((card, idx) => (
                          <React.Fragment key={card.id}>
                            {idx > 0 && (
                              <div className="flex items-center gap-2 py-1 text-[10px] text-[#5C6B70]/80">
                                <div className="h-px flex-1 border-t border-dashed border-[#A8A29E]" />
                                <Scissors className="h-3 w-3 shrink-0" />
                                <span>{tr('גזירה / CUT HERE', 'CUT HERE')}</span>
                                <div className="h-px flex-1 border-t border-dashed border-[#A8A29E]" />
                              </div>
                            )}
                            {renderCard(card)}
                          </React.Fragment>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3.5">
                        {sheetCards.map((card) => (
                          <div key={card.id} className="min-h-[126mm]">
                            {renderCard(card)}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return createPortal(modalContent, document.body);
};
