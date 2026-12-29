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
  accentColor = '#3B6978',
  accentBgColor,
  accentBorderColor,
  isDone = false,
  dimmed = false,
  footerActions,
  children,
  className = '',
}) => {
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);
  const { tr } = useContactWays();

  const bubbleHeading = infoTitle || title;
  const bubbleDescription =
    infoText ||
    tr(
      'הסבר עבור "{title}": לחץ על שורת הסעיף כדי לפתוח או לסגור את התוכן המלא של סעיף זה.',
      'Explanation for "{title}": Click the section header to expand or collapse its contents.',
      { title },
    );

  const resolvedGuideLabel =
    fullGuideLabel || tr('למדריך המורחב ←', 'Open Full Guide →');

  return (
    <>
      {isBubbleOpen && (
        <div
          aria-hidden="true"
          onClick={(e) => {
            e.stopPropagation();
            setIsBubbleOpen(false);
          }}
          className="fixed inset-0 z-[9990] bg-[#222B2E]/20 backdrop-blur-[2.5px]"
        />
      )}

      <div
        style={
          isOpen
            ? {
                borderColor: accentBorderColor ? `${accentBorderColor}55` : undefined,
                boxShadow: '0 14px 32px -20px rgba(38, 70, 83, 0.16)',
              }
            : undefined
        }
        className={`transition-all duration-300 ${
          isOpen
            ? 'relative z-10 my-2.5 rounded-3xl border border-[#3B6978]/15 bg-white/80 backdrop-blur-xs'
            : 'border-b border-[#3B6978]/10 bg-transparent hover:bg-[#3B6978]/[0.03]'
        } ${dimmed && !isOpen ? 'ci-bg-dim-blur' : ''} ${
          isBubbleOpen ? 'relative z-[9995]' : ''
        } ${className}`}
      >
        <div
          style={isOpen && accentBgColor ? { backgroundColor: `${accentBgColor}75` } : undefined}
          className={`flex items-center justify-between gap-2 transition-colors ${
            isOpen
              ? 'rounded-t-3xl px-4 py-4 sm:px-6'
              : 'px-1.5 py-4 sm:px-2'
          }`}
        >
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="flex min-w-0 flex-1 items-center gap-3 text-start focus:outline-none"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full opacity-85"
              style={{ backgroundColor: accentColor }}
            />
            <div className="min-w-0 flex-1">
              <span
                style={isOpen ? { color: accentColor } : undefined}
                className="font-display block truncate text-base font-bold text-[#264653] sm:text-lg transition-colors"
              >
                {title}
              </span>
              {subtitle && (
                <span className="mt-0.5 block truncate text-xs text-[#5C6B70]">
                  {subtitle}
                </span>
              )}
            </div>
            {badgeText && (
              <span className="shrink-0 text-[11px] font-medium text-[#5C6B70]">
                {badgeText}
              </span>
            )}
            {isDone && (
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B6978]/10 text-[#3B6978]">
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
              aria-label={infoAriaLabel || tr('הסבר על {title}', 'Info about {title}', { title })}
              aria-expanded={isBubbleOpen}
              title={infoAriaLabel || tr('הסבר על {title}', 'Info about {title}', { title })}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                isBubbleOpen
                  ? 'bg-[#3B6978] text-white shadow-2xs'
                  : 'text-[#5C6B70] hover:bg-[#3B6978]/[0.08] hover:text-[#3B6978]'
              }`}
            >
              <Info className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggle}
              aria-label={isOpen ? 'Collapse' : 'Expand'}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C6B70] transition-colors hover:bg-[#3B6978]/[0.06] hover:text-[#264653]"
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
            className="relative z-[9999] mx-2 mb-4 rounded-2xl border border-[#3B6978]/20 bg-[#FCFBF8] p-4 text-start shadow-xl sm:mx-5"
          >
            <div className="mb-2 flex items-start justify-between gap-2 border-b border-[#3B6978]/10 pb-2">
              <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#264653]">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#3B6978]" />
                <span>{bubbleHeading}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsBubbleOpen(false);
                }}
                aria-label={tr('סגור בועת הסבר', 'Close explanation bubble')}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:text-[#264653]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[#222B2E]">
              {bubbleDescription}
            </p>

            {infoPrompt && (
              <p className="font-quote not-italic mt-2.5 border-t border-[#3B6978]/10 pt-2 text-xs text-[#3B6978]">
                “{infoPrompt}”
              </p>
            )}

            {onInfoClick && (
              <div className="mt-2.5 flex justify-end border-t border-[#3B6978]/10 pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsBubbleOpen(false);
                    onInfoClick();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B6978] hover:text-[#264653] hover:underline"
                >
                  <Sparkles className="h-3 w-3 text-[#D8A458]" />
                  <span>{resolvedGuideLabel}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {isOpen && (
          <div className="space-y-4 border-t border-[#3B6978]/10 px-4 py-5 sm:px-6">
            {children}

            {footerActions && (
              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#3B6978]/10 pt-3.5">
                {footerActions}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
