import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Home,
  Layers,
  LayoutGrid,
  List,
  Play,
  Plus,
  PlusCircle,
  Search,
  StretchHorizontal,
  X,
} from 'lucide-react';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';
import { RecordViewMode } from '../types/contactWays';
import {
  getPillarColor,
  getSoftBalanceLabel,
  normalizeRecordAxes,
} from '../data/seedData';
import { MinimalDisclosureBox } from '../components/MinimalDisclosureBox';
import { InfoBubbleButton } from '../components/InfoBubbleButton';

export const RecordsView: React.FC = () => {
  const {
    records,
    filteredRecords,
    recordViewMode,
    setRecordViewMode,
    pillarFilter,
    setPillarFilter,
    searchQuery,
    setSearchQuery,
    setSelectedRecord,
    setActiveTab,
    openGuideTopic,
    openScoreTimer,
    personalJourney,
    somaticProgress,
    language,
    tr,
    pickText,
  } = useContactWays();
  const { getAxisShortLabel } = useActiveMatrixSet();

  // Everything collapsed cleanly to Title + Info icon initially
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [trendsOpen, setTrendsOpen] = useState(false);
  const [expandedRecordId, setExpandedRecordId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(3);

  const distinctPillars = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => set.add(r.pillarCategory));
    return ['ALL', ...Array.from(set)];
  }, [records]);

  const modes: Array<{
    id: RecordViewMode;
    labelHe: string;
    labelEn: string;
    Icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'cards', labelHe: 'כרטיסיות', labelEn: 'Cards', Icon: LayoutGrid },
    { id: 'timeline', labelHe: 'ציר זמן', labelEn: 'Timeline', Icon: StretchHorizontal },
    { id: 'categorized', labelHe: 'לפי ציר', labelEn: 'Pillars', Icon: Layers },
    { id: 'compact', labelHe: 'טבלה', labelEn: 'List', Icon: List },
  ];

  const getSoftPresenceSummary = (rec: (typeof records)[number]) => {
    const balances = normalizeRecordAxes(rec);
    const values = Object.values(balances);
    const avg = values.reduce((a, b) => a + b, 0) / Math.max(1, values.length);
    return getSoftBalanceLabel(avg, language);
  };

  const recurringTrends = somaticProgress.topRecurringParameters || [];
  const visibleRecords = filteredRecords.slice(0, visibleCount);
  const anyDetailOpen = filtersOpen || trendsOpen || expandedRecordId !== null;
  const hasActiveSearchOrFilter =
    Boolean(searchQuery.trim()) || pillarFilter !== 'ALL' || recordViewMode !== 'cards';

  return (
    <div className="mx-auto max-w-3xl space-y-3 pb-24">
      {/* Unified Header + Integrated Search, Filter & View Mode Menu */}
      <section
        className={`rounded-2xl border bg-white transition-all duration-300 ${
          filtersOpen
            ? 'border-[#0EA5E9] shadow-sm relative z-10'
            : anyDetailOpen
              ? 'border-[#E7E5E4] ci-bg-dim-blur'
              : 'border-[#E7E5E4]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="font-display truncate text-lg font-bold text-[#0C0A09] sm:text-xl">
              {tr('יומן התנועה', 'Movement Journal')}
            </h1>
            <InfoBubbleButton
              size="md"
              align="start"
              title={tr('יומן התנועה', 'Movement Journal')}
              description={tr(
                'כאן נשמרים כל מפגשי התרגול והרפלקציות שלך. לחץ על סמל ה-i ליד כל רשומה כדי לפתוח בועת הסבר מהירה עם תקציר המפגש ותובנת המפתח, או לחץ על שורת הרשומה לפתיחתה.',
                'All your movement logs and reflections are stored here. Click the i icon next to any record for a quick summary bubble, or click the row to expand.',
              )}
              onOpenFullGuide={() => openGuideTopic('GUIDE_RECORDS_MODES')}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              title={tr('חיפוש, סינון ומצבי תצוגה', 'Search, Filter & View Mode')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                filtersOpen
                  ? 'border-[#0369A1] bg-[#0369A1] text-white'
                  : hasActiveSearchOrFilter
                    ? 'border-[#0EA5E9] bg-[#F0F9FF] text-[#0369A1] hover:bg-[#E0F2FE]'
                    : 'border-[#E7E5E4] bg-[#F7FAF9] text-[#0369A1] hover:border-[#0EA5E9]/60 hover:bg-[#F0F9FF]'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{tr('חיפוש', 'Search')}</span>
              {hasActiveSearchOrFilter && !filtersOpen && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              )}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  filtersOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reflection')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>{tr('תיעוד חדש', 'New Log')}</span>
            </button>
          </div>
        </div>

        {/* Integrated Expandable Search, Filter & View Mode Panel */}
        {filtersOpen && (
          <div className="space-y-3 border-t border-[#E7E5E4] bg-[#FBFDFF] px-4 py-3.5 sm:px-5 rounded-b-2xl">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('חפש כותרת, פרטנר או ג׳אם...', 'Search title, partner, or jam...')}
                className="w-full rounded-xl border border-[#DCE8F5] bg-white py-2 ps-9 pe-8 text-sm text-[#1E293B] focus:border-[#0369A1] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 end-2.5 -translate-y-1/2 text-[#94A3B8] hover:text-[#1E293B]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE8F5] bg-white p-1 w-fit">
              {modes.map(({ id, labelHe, labelEn, Icon }) => {
                const active = recordViewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRecordViewMode(id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      active ? 'bg-[#0369A1] text-white' : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#1E293B]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tr(labelHe, labelEn)}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {distinctPillars.map((pillar) => {
                const active = pillarFilter === pillar;
                return (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() => setPillarFilter(pillar)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#0369A1] bg-[#0369A1] text-white'
                        : 'border-[#DCE8F5] bg-white text-[#475569] hover:bg-[#F0F9FF]'
                    }`}
                  >
                    {pillar === 'ALL' ? tr('הכל', 'All') : pillar}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Collapsed Top 3 Recurring Trends Box */}
      {recurringTrends.length > 0 && (
        <MinimalDisclosureBox
          title={tr('3 מגמות חוזרות ב־30 הימים האחרונים', 'Top 3 Recurring Trends (30 Days)')}
          isOpen={trendsOpen}
          onToggle={() => setTrendsOpen((o) => !o)}
          infoTitle={tr('3 מגמות חוזרות ב־30 הימים האחרונים', 'Top 3 Recurring Trends (30 Days)')}
          infoText={tr(
            'מציג את שלושת הפרמטרים הסומטיים שסימנת בתדירות הגבוהה ביותר ב-30 הימים האחרונים, יחד עם כפתור להפעלת תרגול Score מאזן לכל מגמה.',
            'Shows the top 3 somatic parameters you flagged most frequently over the past 30 days, with a balancing Score button for each.',
          )}
          onInfoClick={() => openGuideTopic('GUIDE_TRACKING_TYPES')}
          accentColor="#0F766E"
          accentBgColor="#F0FDFA"
          accentBorderColor="#14B8A6"
          dimmed={anyDetailOpen && !trendsOpen}
        >
          <div className="space-y-2">
            {recurringTrends.map((trend) => {
              const param = trend.param;
              return (
                <div
                  key={param.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#1E293B]">
                      {pickText(param.title)}
                    </div>
                    <div className="text-[11px] text-[#475569]">
                      {getAxisShortLabel(param.axisId)} · {trend.dominantState.toUpperCase()}
                    </div>
                  </div>
                  {param.suggestedScoreId && (
                    <button
                      type="button"
                      onClick={() =>
                        openScoreTimer(param.suggestedScoreId!, personalJourney.hereAndNowTone)
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0D9488] whitespace-nowrap"
                    >
                      <Play className="h-3 w-3" />
                      <span>{tr('תרגול מאזן', 'Score')}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </MinimalDisclosureBox>
      )}

      {/* Records List: 3 Primary Items Initially + "More (+3)" */}
      {filteredRecords.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DCE8F5] bg-white p-8 text-center">
          <p className="text-xs font-medium text-[#475569]">
            {tr('לא נמצאו רשומות תואמות.', 'No matching reflections.')}
          </p>
        </div>
      ) : recordViewMode === 'compact' ? (
        <div className="overflow-x-auto rounded-2xl border border-[#DCE8F5] bg-white">
          <table className="w-full text-start text-sm">
            <tbody className="divide-y divide-[#DCE8F5]">
              {visibleRecords.map((rec) => (
                <tr
                  key={rec.id}
                  onClick={() => setSelectedRecord(rec)}
                  className="cursor-pointer hover:bg-[#F0F7FF]/45"
                >
                  <td className="px-4 py-3 text-xs font-semibold text-[#1E293B]">{rec.title}</td>
                  <td className="px-4 py-3 text-xs text-[#475569] whitespace-nowrap">{rec.dateStr}</td>
                  <td className="px-4 py-3 text-end text-xs font-semibold text-[#0F766E]">
                    {getSoftPresenceSummary(rec)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleRecords.map((rec) => {
            const isOpen = expandedRecordId === rec.id;
            return (
              <MinimalDisclosureBox
                key={rec.id}
                title={rec.title}
                isOpen={isOpen}
                onToggle={() => setExpandedRecordId(isOpen ? null : rec.id)}
                infoTitle={`${rec.title} (${rec.dateStr})`}
                infoText={`${rec.partner} · ${rec.pillarCategory} · ${getSoftPresenceSummary(rec)} — ${rec.reflectionNotes}`}
                infoPrompt={rec.keyTakeaway}
                fullGuideLabel={tr('פתח מפה ופרטים מלאים ←', 'Open Full Details →')}
                onInfoClick={() => setSelectedRecord(rec)}
                infoAriaLabel={tr('בועת הסבר לרשומה', 'Record summary bubble')}
                accentColor={getPillarColor(rec.pillarCategory)}
                dimmed={anyDetailOpen && !isOpen}
              >
                <div className="text-xs text-[#57534E]">
                  {rec.dateStr} · {rec.partner} · {getSoftPresenceSummary(rec)}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#1C1917]">
                  {rec.reflectionNotes}
                </p>
                {rec.keyTakeaway && (
                  <p className="text-xs italic text-[#0F766E]">“{rec.keyTakeaway}”</p>
                )}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedRecord(rec)}
                    className="rounded-xl bg-[#0D9488] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
                  >
                    {tr('פתח מפה מלאה', 'Open Full Details')}
                  </button>
                </div>
              </MinimalDisclosureBox>
            );
          })}
        </div>
      )}

      {visibleCount < filteredRecords.length && (
        <button
          type="button"
          onClick={() => setVisibleCount((c) => Math.min(filteredRecords.length, c + 3))}
          className={`flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-[#0D9488]/45 bg-white py-3 text-xs font-semibold text-[#0F766E] hover:bg-[#F0FDFA] ${
            anyDetailOpen ? 'ci-bg-dim-blur' : ''
          }`}
        >
          <Plus className="h-4 w-4" />
          <span>{tr('עוד רשומות (+3)', 'More Records (+3)')}</span>
        </button>
      )}

      {/* Always-Visible Action Bar */}
      <div
        className={`sticky bottom-16 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E5E4] bg-white/95 p-3 shadow-sm backdrop-blur-xs transition-all duration-300 lg:bottom-4 ${
          anyDetailOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveTab('reflection')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>{tr('הוסף תיעוד', 'New Log')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F7FAF9] whitespace-nowrap"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
        </button>
      </div>
    </div>
  );
};
