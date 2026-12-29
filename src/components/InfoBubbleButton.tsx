import React, { useState, useRef, useEffect, useCallback, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { Info, X, Sparkles } from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';

interface InfoBubbleButtonProps {
  title: string;
  description: string;
  prompt?: string;
  onOpenFullGuide?: () => void;
  fullGuideLabel?: string;
  align?: 'start' | 'end' | 'center';
  size?: 'sm' | 'md';
  className?: string;
}

interface PopoverPosition {
  left: number;
  width: number;
  placement: 'bottom' | 'top';
  top?: number;
  bottom?: number;
  maxHeight: number;
  arrowLeft: number;
}

export const InfoBubbleButton: React.FC<InfoBubbleButtonProps> = ({
  title,
  description,
  prompt,
  onOpenFullGuide,
  fullGuideLabel,
  align = 'end',
  size = 'md',
  className = '',
}) => {
  const { tr } = useContactWays();
  const resolvedFullGuideLabel = fullGuideLabel || tr('למדריך המורחב ←', 'Open Full Guide →');
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<PopoverPosition | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const computePosition = useCallback(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const vw = window.visualViewport?.width ?? window.innerWidth;
    const vh = window.visualViewport?.height ?? window.innerHeight;
    const margin = 12;
    const gap = 10;

    // Fit strictly inside mobile/desktop viewport with safe horizontal margins
    const width = Math.max(220, Math.min(340, vw - margin * 2));

    const isRtl = document.documentElement.dir !== 'ltr';
    let preferredLeft: number;
    if (align === 'center') {
      preferredLeft = rect.left + rect.width / 2 - width / 2;
    } else if (align === 'start') {
      preferredLeft = isRtl ? rect.right - width : rect.left;
    } else {
      preferredLeft = isRtl ? rect.left : rect.right - width;
    }

    const left = Math.max(margin, Math.min(preferredLeft, vw - width - margin));
    const triggerCenterX = rect.left + rect.width / 2;
    const arrowLeft = Math.max(16, Math.min(width - 26, triggerCenterX - left - 5));

    const spaceBelow = vh - rect.bottom - margin - gap;
    const spaceAbove = rect.top - margin - gap;
    const placement: 'bottom' | 'top' =
      spaceBelow >= 200 || spaceBelow >= spaceAbove ? 'bottom' : 'top';

    const availableVertical = placement === 'bottom' ? spaceBelow : spaceAbove;
    const maxHeight = Math.max(150, Math.min(420, availableVertical));

    setPosition({
      left,
      width,
      placement,
      top: placement === 'bottom' ? Math.max(margin, rect.bottom + gap) : undefined,
      bottom: placement === 'top' ? Math.max(margin, vh - rect.top + gap) : undefined,
      maxHeight,
      arrowLeft,
    });
  }, [align]);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return;
    }
    computePosition();
  }, [isOpen, computePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleReposition = () => computePosition();

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    window.visualViewport?.addEventListener('resize', handleReposition);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
      window.visualViewport?.removeEventListener('resize', handleReposition);
    };
  }, [isOpen, computePosition]);

  const buttonSizeClasses = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconSizeClasses = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        title={tr('הסבר: {title}', 'Info: {title}', { title })}
        aria-label={tr('הסבר על {title}', 'Info about {title}', { title })}
        aria-expanded={isOpen}
        className={`relative ${isOpen ? 'z-[9995]' : ''} ${buttonSizeClasses} rounded-full border transition-colors flex items-center justify-center shrink-0 ${
          isOpen
            ? 'bg-[#3B6978] border-[#3B6978] text-white shadow-sm'
            : 'bg-[#3B6978]/[0.06] border-[#3B6978]/15 text-[#3B6978] hover:bg-[#3B6978]/12 hover:border-[#3B6978]/30'
        }`}
      >
        <Info className={iconSizeClasses} />
      </button>

      {isOpen &&
        position &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            {/* Background blur backdrop whenever an explanation bubble is open */}
            <div
              aria-hidden="true"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className="fixed inset-0 z-[9990] bg-[#222B2E]/25 backdrop-blur-[2.5px] transition-opacity"
            />

            {/* Viewport-clamped Explanation Bubble */}
            <div
              ref={popoverRef}
              role="dialog"
              aria-label={title}
              dir={document.documentElement.dir || 'rtl'}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'fixed',
                left: `${position.left}px`,
                width: `${position.width}px`,
                top: position.top !== undefined ? `${position.top}px` : undefined,
                bottom: position.bottom !== undefined ? `${position.bottom}px` : undefined,
                maxHeight: `${position.maxHeight}px`,
                zIndex: 9999,
              }}
              className="flex flex-col bg-[#FCFBF8] border border-[#3B6978]/20 rounded-2xl shadow-2xl text-start animate-in fade-in zoom-in-95 duration-150"
            >
              {/* Pointer triangle */}
              <div
                aria-hidden="true"
                style={{ left: `${position.arrowLeft}px` }}
                className={`w-2.5 h-2.5 bg-[#FCFBF8] border-[#3B6978]/20 absolute pointer-events-none ${
                  position.placement === 'bottom'
                    ? '-top-[6px] border-t border-r rotate-[-45deg]'
                    : '-bottom-[6px] border-b border-l rotate-[-45deg]'
                }`}
              />

              {/* Header */}
              <div className="flex items-start justify-between gap-2 px-4 pt-3.5 pb-2 border-b border-[#3B6978]/10 shrink-0">
                <span className="font-display text-sm font-bold text-[#264653] flex items-center gap-1.5 min-w-0">
                  <Info className="w-3.5 h-3.5 text-[#3B6978] shrink-0" />
                  <span className="break-words">{title}</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  className="w-6 h-6 rounded-full text-[#5C6B70] hover:text-[#264653] hover:bg-[#3B6978]/[0.06] flex items-center justify-center shrink-0"
                  aria-label={tr('סגור בועת הסבר', 'Close info popover')}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto px-4 py-3 space-y-2.5">
                <p className="text-xs text-[#222B2E] leading-relaxed font-normal whitespace-pre-line break-words">
                  {description}
                </p>

                {prompt && (
                  <p className="font-quote not-italic text-xs text-[#3B6978] pt-2 border-t border-[#3B6978]/10 break-words">
                    &ldquo;{prompt}&rdquo;
                  </p>
                )}

                {onOpenFullGuide && (
                  <div className="pt-2 border-t border-[#3B6978]/10 flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(false);
                        onOpenFullGuide();
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B6978] hover:text-[#264653] transition-colors"
                    >
                      <Sparkles className="w-3 h-3 text-[#D8A458]" />
                      <span>{resolvedFullGuideLabel}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>,
          document.body,
        )}
    </div>
  );
};
