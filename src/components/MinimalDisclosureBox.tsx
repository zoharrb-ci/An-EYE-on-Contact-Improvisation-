import React, { useState } from 'react';
import { Check, ChevronDown, Info, X, Sparkles } from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';

interface MinimalDisclosureBoxProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  isOpen: boolean;
  onToggle: () => void;
  onInfoClick?: () => void;
  infoAriaLabel?: string;
  infoTitle?: string;
  infoText?: string;
  infoPrompt?: string;
  fullGuideLabel?: string;
  accentColor?: string;
  accentBgColor?: string;
  accentBorderColor?: string;
  isDone?: boolean;
  dimmed?: boolean;
  footerActions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * MinimalDisclosureBox
 * Matrix-styled disclosure window with contextual explanation bubble + background blur support.
 */
export const MinimalDisclosureBox: React.FC<MinimalDisclosureBoxProps> = ({
  title,
  subtitle,
  badgeText,
  isOpen,
  onToggle,
  onInfoClick,
  infoAriaLabel,
  infoTitle,
  infoText,
  infoPrompt,
  fullGuideLabel,
  accentColor = '#0D9488',
  accentBgColor,
  accentBorderColor,
  isDone = false,
  dimmed = false,
  footerActions,
  children,
  className = '',
}) => {
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);
  const { language, tr } = useContactWays();
  const isHe = language === 'he';

  const bubbleHeading = infoTitle || title;
  const bubbleDescription =
    infoText ||
    (isHe
      ? `הסבר עבור "${title}": לחץ על שורת הסעיף כדי לפתוח או לסגור את התוכן המלא של סעיף זה.`
      : `Explanation for "${title}": Click the section header to expand or collapse its contents.`);

  const resolvedGuideLabel =
    fullGuideLabel || tr('למדריך המורחב ←', 'Open Full Guide →');

  const resolvedBorder = accentBorderColor || accentColor;
  const resolvedTintBg = accentBgColor || `${accentColor}0D`;

  return (
    <>
      {isBubbleOpen && (
        <div
          aria-hidden="true"
          onClick={(e) => {
            e.stopPropagation();
            setIsBubbleOpen(false);
          }}
          className="fixed inset-0 z-[9990] bg-[#0C0A09]/20 backdrop-blur-[2.5px]"
        />
      )}

      <div
        style={
          isOpen
            ? {
                borderColor: resolvedBorder,
                boxShadow: `0 12px 30px -14px ${accentColor}38`,
              }
            : {
                borderColor: '#E7E5E4',
              }
        }
        className={`rounded-2xl border bg-white transition-all duration-300 ${
          isOpen ? 'relative z-10' : 'hover:border-[#D6D3D1]'
        } ${dimmed && !isOpen ? 'ci-bg-dim-blur' : ''} ${
          isBubbleOpen ? 'relative z-[9995]' : ''
        } ${className}`}
      >
        <div
          style={isOpen ? { backgroundColor: resolvedTintBg } : undefined}
          className="flex items-center justify-between gap-2 rounded-t-2xl px-4 py-3.5 sm:px-5 transition-colors"
        >
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="flex min-w-0 flex-1 items-center gap-2.5 text-start focus:outline-none"
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white shadow-2xs"
              style={{ backgroundColor: accentColor }}
            />
            <div className="min-w-0 flex-1">
              <span
                style={isOpen ? { color: accentColor } : undefined}
                className="font-display truncate text-sm font-bold text-[#0C0A09] sm:text-base block transition-colors"
              >
                {title}
              </span>
              {subtitle && (
                <span className="block truncate text-xs text-[#57534E] mt-0.5">
                  {subtitle}
                </span>
              )}
            </div>
            {badgeText && (
              <span className="shrink-0 rounded-md border border-[#E7E5E4] bg-[#F7FAF9] px-2 py-0.5 text-[11px] font-medium text-[#57534E]">
                {badgeText}
              </span>
            )}
            {isDone && (
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F766E] border border-[#A7F3D0]">
                <Check className="h-3 w-3" />
              </span>
            )}
          </button>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsBubbleOpen((prev) => !prev);
              }}
              aria-label={infoAriaLabel || tr(`הסבר על ${title}`, `Info about ${title}`)}
              aria-expanded={isBubbleOpen}
              title={infoAriaLabel || tr(`הסבר על ${title}`, `Info about ${title}`)}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                isBubbleOpen
                  ? 'border-[#0D9488] bg-[#0D9488] text-white shadow-2xs'
                  : 'border-transparent text-[#57534E] hover:bg-[#F0FDFA] hover:text-[#0D9488]'
              }`}
            >
              <Info className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggle}
              aria-label={isOpen ? 'Collapse' : 'Expand'}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-white/80 hover:text-[#0C0A09]"
            >
              <ChevronDown
                style={isOpen ? { color: accentColor } : undefined}
                className={`h-4 w-4 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Contextual Explanation Bubble (בועת הסבר) right below the section header */}
        {isBubbleOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-[9999] mx-4 mb-3.5 rounded-xl border-2 border-[#D6D3D1] bg-white p-4 text-start shadow-xl sm:mx-5"
          >
            <div className="flex items-start justify-between gap-2 mb-2 pb-2 border-b border-[#E7E5E4]">
              <div className="flex items-center gap-1.5 font-display text-xs font-bold text-[#0C0A09]">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                <span>{bubbleHeading}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsBubbleOpen(false);
                }}
                aria-label={tr('סגור בועת הסבר', 'Close explanation bubble')}
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[#57534E] hover:bg-[#FAF9F6] hover:text-[#0C0A09]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[#1C1917]">
              {bubbleDescription}
            </p>

            {infoPrompt && (
              <p className="mt-2.5 border-t border-[#E7E5E4] pt-2 text-xs italic text-[#0F766E]">
                “{infoPrompt}”
              </p>
            )}

            {onInfoClick && (
              <div className="mt-2.5 flex justify-end border-t border-[#E7E5E4] pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsBubbleOpen(false);
                    onInfoClick();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:text-[#0F766E] hover:underline"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{resolvedGuideLabel}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {isOpen && (
          <div className="border-t-2 border-[#D6D3D1] px-4 py-4 sm:px-5 space-y-4">
            {children}

            {footerActions && (
              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E7E5E4] pt-3">
                {footerActions}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
