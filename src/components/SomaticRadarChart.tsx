import React from 'react';
import { DEFAULT_AXIS_BALANCES } from '../data/seedData';
import { getAxisPoleFeedback } from '../data/matrixData';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';
import { AxisBalances, SomaticProgress } from '../types/contactWays';
import { InfoBubbleButton } from './InfoBubbleButton';

interface SomaticRadarChartProps {
  progress?: SomaticProgress;
  /** Optional -5..+5 tri-polar axis balances for live preview in New Reflection */
  liveAxisBalances?: AxisBalances;
  compact?: boolean;
}

export const SomaticRadarChart: React.FC<SomaticRadarChartProps> = ({
  progress,
  liveAxisBalances,
  compact = false,
}) => {
  const { language, tr, openGuideTopic } = useContactWays();
  const { activeAxes, getAxisShortLabel } = useActiveMatrixSet();

  const sourceBalances = liveAxisBalances || progress?.axisBalances || DEFAULT_AXIS_BALANCES;

  const balances = activeAxes.map((axis) => {
    const raw = sourceBalances[axis.type] ?? 0;
    return Math.max(-5, Math.min(5, raw));
  });

  // Map -5..+5 -> 0.28 (Under inner ring), 0 -> 0.64 (Flow golden ring), +5 -> 1.0 (Over outer ring)
  const balanceToFactor = (val: number) => 0.28 + ((val + 5) / 10) * 0.72;

  const cx = 160;
  const cy = 152;
  const radius = compact ? 82 : 94;
  const ringUnder = 0.28;
  const ringFlow = 0.64;
  const ringOver = 1.0;

  const getPoint = (index: number, factor: number) => {
    const angle = -Math.PI / 2 + (index * (2 * Math.PI)) / activeAxes.length;
    return {
      x: cx + Math.cos(angle) * radius * factor,
      y: cy + Math.sin(angle) * radius * factor,
    };
  };

  const makeRingPolygon = (factor: number) =>
    activeAxes.map((_, i) => {
      const p = getPoint(i, factor);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');

  const polygonPoints = balances
    .map((val, i) => {
      const pt = getPoint(i, balanceToFactor(val));
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="rounded-3xl border border-[#3B6978]/15 bg-white/80 p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-[#264653]">
            {liveAxisBalances
              ? tr('מצפן הוויסות בסשן זה (4 צירים)', 'Session Regulation Compass (4 Axes)')
              : tr('מפת הנוכחות כאן ועכשיו (4 צירים: Under ↔ Flow ↔ Over)', 'Here & Now 4-Axis Presence Map')}
          </h3>
          <p className="text-xs text-[#5C6B70]">
            {tr(
              'הטבעת המודגשת באמצע מייצגת איזון וזרימת Flow · פנים = Under · חוץ = Over',
              'Highlighted middle ring = Integrative Flow · Inner = Under · Outer = Over',
            )}
          </p>
        </div>
        <InfoBubbleButton
          size="sm"
          align="end"
          title={
            liveAxisBalances
              ? tr('מצפן הוויסות בסשן זה (4 צירים)', 'Session Regulation Compass (4 Axes)')
              : tr('מפת הנוכחות כאן ועכשיו (4 צירים: Under ↔ Flow ↔ Over)', 'Here & Now 4-Axis Presence Map')
          }
          description={tr(
            'מפת המצפן מציגה את 4 הצירים הסומטיים (מכניקה ופיזיקה · מגע, התכווננות ותפיסה · זמן, התפתחות ולמידה · אתיקה, גבולות, רגש ומבני כוח) באופן תלת-קוטבי ללא ציונים מספריים: הטבעת האמצעית המודגשת מייצגת זרימת Flow מווסתת, הפנימית מייצגת Under (תת-ויסות/קריסה), והחיצונית Over (יתר-ויסות/מאמץ).',
            'The 4-axis compass displays the 4 somatic axes on a tri-polar scale without numeric scores: the middle ring is regulated Flow, inner is Under, and outer is Over.',
          )}
          onOpenFullGuide={() =>
            openGuideTopic(liveAxisBalances ? 'GUIDE_TRACKING_TYPES' : 'GUIDE_APP_OVERVIEW')
          }
        />
      </div>

      <div className="mt-3 flex justify-center">
        <svg viewBox="0 0 320 304" className="h-auto w-full max-w-[320px]">
          <defs>
            <linearGradient id="radarFillV2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B6978" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#6B9AA8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#D8A458" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Outer Over Ring */}
          <polygon
            points={makeRingPolygon(ringOver)}
            fill="none"
            stroke="#3B6978"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Middle Highlighted Flow Golden Ring */}
          <polygon
            points={makeRingPolygon(ringFlow)}
            fill="#D8A458"
            fillOpacity="0.06"
            stroke="#D8A458"
            strokeOpacity="0.7"
            strokeWidth="1.8"
          />

          {/* Inner Under Ring */}
          <polygon
            points={makeRingPolygon(ringUnder)}
            fill="none"
            stroke="#3B6978"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* 4 Axis Spokes */}
          {activeAxes.map((axis, i) => {
            const outer = getPoint(i, 1);
            return (
              <line
                key={axis.slotId}
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="#3B6978"
                strokeOpacity="0.15"
                strokeWidth="1"
              />
            );
          })}

          {/* Data Polygon */}
          <polygon
            points={polygonPoints}
            fill="url(#radarFillV2)"
            stroke="#3B6978"
            strokeWidth="2.2"
            strokeLinejoin="round"
            style={{ transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {/* Vertices & Labels */}
          {activeAxes.map((axis, i) => {
            const pt = getPoint(i, balanceToFactor(balances[i]));
            const labelPt = getPoint(i, 1.24);
            const shortLabel = getAxisShortLabel(axis.type);
            return (
              <g key={axis.slotId}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="4.5"
                  fill={axis.slotColor}
                  stroke="#FCFBF8"
                  strokeWidth="1.5"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#264653"
                  fontSize="11"
                  fontWeight="600"
                >
                  {shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Soft Qualitative Axis Summary Grid (zero numbers or percentages) */}
      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {activeAxes.map((axis, idx) => {
          const pole = getAxisPoleFeedback(axis.type, balances[idx], language);
          const axisLabel = getAxisShortLabel(axis.type);
          return (
            <div
              key={axis.slotId}
              className="flex flex-col gap-0.5 rounded-2xl border border-[#3B6978]/12 bg-[#FCFBF8] px-3 py-2"
            >
              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  onClick={() => openGuideTopic(axis.guideTopicId)}
                  className="flex items-center gap-1.5 truncate text-start text-xs font-semibold text-[#264653] hover:text-[#3B6978]"
                >
                  <span
                    className="inline-block h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: axis.slotColor }}
                  />
                  <span className="truncate">{axisLabel}</span>
                </button>
                <InfoBubbleButton
                  size="sm"
                  align="end"
                  title={axisLabel}
                  description={tr(
                    '{subtitle} • מצב נוכחי: {poleLabel} — {poleDesc}',
                    '{subtitle} • Current state: {poleLabel} — {poleDesc}',
                    {
                      subtitle:
                        language !== 'he' && language !== 'en' && axis.subtitle?.[language]
                          ? axis.subtitle[language]!
                          : tr(axis.subtitleHe, axis.subtitleEn),
                      poleLabel: pole.label,
                      poleDesc: pole.description,
                    },
                  )}
                  onOpenFullGuide={() => openGuideTopic(axis.guideTopicId)}
                />
              </div>
              <span className="text-[11px] font-medium text-[#3B6978]">{pole.label}</span>
              <span className="line-clamp-1 text-[11px] text-[#5C6B70]">{pole.description}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
