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
    <div className="mx-auto max-w-3xl space-y-2 pb-24">
      {/* Breathable Header + Integrated Search, Filter & View Mode Menu */}
      <section
        className={`transition-all duration-300 ${
          filtersOpen
            ? 'rounded-3xl border border-[#3B6978]/15 bg-white/80 shadow-xs relative z-10'
            : anyDetailOpen
              ? 'border-b border-[#3B6978]/10 bg-transparent ci-bg-dim-blur'
              : 'border-b border-[#3B6978]/10 bg-transparent'
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2.5 ${
            filtersOpen ? 'px-4 py-4 sm:px-6' : 'px-1 py-3.5 sm:px-2'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="font-display truncate text-xl font-bold text-[#264653] sm:text-2xl">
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
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                filtersOpen
                  ? 'border-[#3B6978] bg-[#3B6978] text-white'
                  : hasActiveSearchOrFilter
                    ? 'border-[#D8A458]/50 bg-[#FBF5EA] text-[#264653] hover:bg-[#F7EFE1]'
                    : 'border-[#3B6978]/15 bg-[#3B6978]/[0.06] text-[#3B6978] hover:bg-[#3B6978]/12'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{tr('חיפוש', 'Search')}</span>
              {hasActiveSearchOrFilter && !filtersOpen && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8A458]" />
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
              className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#2C525E] whitespace-nowrap transition-colors"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>{tr('תיעוד חדש', 'New Log')}</span>
            </button>
          </div>
        </div>

        {/* Integrated Expandable Search, Filter & View Mode Panel */}
        {filtersOpen && (
          <div className="space-y-4 border-t border-[#3B6978]/10 bg-transparent px-4 py-4 sm:px-6">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#5C6B70]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('חפש כותרת, פרטנר או ג׳אם...', 'Search title, partner, or jam...')}
                className="w-full rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] py-2.5 ps-10 pe-9 text-sm text-[#222B2E] focus:border-[#3B6978] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 end-3 -translate-y-1/2 text-[#5C6B70] hover:text-[#264653]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Clean Text-Only View Mode Tabs with Ochre Active Underline */}
            <div className="flex flex-wrap items-center gap-4 border-b border-[#3B6978]/10">
              {modes.map(({ id, labelHe, labelEn, Icon }) => {
                const active = recordViewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRecordViewMode(id)}
                    className={`-mb-px inline-flex items-center gap-1.5 border-b-2 px-1 pb-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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

            {/* Clean Text-Only Pillar Filter Tabs with Ochre Active Underline */}
            <div className="flex flex-wrap items-center gap-3.5">
              {distinctPillars.map((pillar) => {
                const active = pillarFilter === pillar;
                return (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() => setPillarFilter(pillar)}
                    className={`border-b-2 pb-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#D8A458] font-semibold text-[#264653]'
                        : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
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
          accentColor="#3B6978"
          dimmed={anyDetailOpen && !trendsOpen}
        >
          <div className="divide-y divide-[#3B6978]/10">
            {recurringTrends.map((trend) => {
              const param = trend.param;
              return (
                <div
                  key={param.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#264653]">
                      {pickText(param.title)}
                    </div>
                    <div className="text-[11px] text-[#5C6B70]">
                      {getAxisShortLabel(param.axisId)} · {trend.dominantState.toUpperCase()}
                    </div>
                  </div>
                  {param.suggestedScoreId && (
                    <button
                      type="button"
                      onClick={() =>
                        openScoreTimer(param.suggestedScoreId!, personalJourney.hereAndNowTone)
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#3B6978] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap transition-colors"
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
        <div className="rounded-3xl border border-dashed border-[#3B6978]/20 bg-white/60 p-8 text-center">
          <p className="text-xs font-medium text-[#5C6B70]">
            {tr('לא נמצאו רשומות תואמות.', 'No matching reflections.')}
          </p>
        </div>
      ) : recordViewMode === 'compact' ? (
        <div className="overflow-x-auto rounded-3xl border border-[#3B6978]/15 bg-white/80">
          <table className="w-full text-start text-sm">
            <tbody className="divide-y divide-[#3B6978]/10">
              {visibleRecords.map((rec) => (
                <tr
                  key={rec.id}
                  onClick={() => setSelectedRecord(rec)}
                  className="cursor-pointer hover:bg-[#3B6978]/[0.05] transition-colors"
                >
                  <td className="px-4 py-3.5 text-xs font-semibold text-[#264653]">{rec.title}</td>
                  <td className="px-4 py-3.5 text-xs text-[#5C6B70] whitespace-nowrap">{rec.dateStr}</td>
                  <td className="px-4 py-3.5 text-end text-xs font-semibold text-[#3B6978]">
                    {getSoftPresenceSummary(rec)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div>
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
                <div className="text-xs text-[#5C6B70]">
                  {rec.dateStr} · {rec.partner} · {getSoftPresenceSummary(rec)}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#222B2E]">
                  {rec.reflectionNotes}
                </p>
                {rec.keyTakeaway && (
                  <p className="font-quote not-italic text-sm text-[#3B6978]">“{rec.keyTakeaway}”</p>
                )}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedRecord(rec)}
                    className="rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap transition-colors"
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
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-full border border-dashed border-[#3B6978]/30 bg-transparent py-3 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/[0.06] transition-colors ${
            anyDetailOpen ? 'ci-bg-dim-blur' : ''
          }`}
        >
          <Plus className="h-4 w-4" />
          <span>{tr('עוד רשומות (+3)', 'More Records (+3)')}</span>
        </button>
      )}

      {/* Always-Visible Action Bar */}
      <div
        className={`sticky bottom-16 z-20 mt-4 flex flex-wrap items-center justify-between gap-2 rounded-full border border-[#3B6978]/15 bg-[#FCFBF8]/92 px-3.5 py-2.5 shadow-sm backdrop-blur-md transition-all duration-300 lg:bottom-4 ${
          anyDetailOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveTab('reflection')}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap transition-colors"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>{tr('הוסף תיעוד', 'New Log')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6978]/15 bg-white/80 px-4 py-2 text-xs font-medium text-[#264653] hover:bg-[#3B6978]/[0.06] whitespace-nowrap transition-colors"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
        </button>
      </div>
    </div>
  );
};
