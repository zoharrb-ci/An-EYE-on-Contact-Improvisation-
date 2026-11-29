import React, { useState, useRef, useEffect } from 'react';
import { Info, X, Sparkles } from 'lucide-react';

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

export const InfoBubbleButton: React.FC<InfoBubbleButtonProps> = ({
  title,
  description,
  prompt,
  onOpenFullGuide,
  fullGuideLabel = 'למדריך המורחב ←',
  align = 'end',
  size = 'md',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const buttonSizeClasses = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconSizeClasses = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  const alignClasses =
    align === 'start'
      ? 'right-0'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'left-0';

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center ${isOpen ? 'z-[9999]' : ''} ${className}`}
    >
      {/* Background blur backdrop whenever an explanation bubble is open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
          }}
          className="fixed inset-0 z-[9990] bg-[#0C0A09]/20 backdrop-blur-[2.5px] transition-opacity"
        />
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        title={`הסבר: ${title}`}
        aria-label={`הסבר על ${title}`}
        aria-expanded={isOpen}
        className={`relative ${isOpen ? 'z-[9999]' : ''} ${buttonSizeClasses} rounded-lg border transition-colors flex items-center justify-center shrink-0 ${
          isOpen
            ? 'bg-[#0D9488] border-[#0D9488] text-white shadow-sm'
            : 'bg-[#F7FAF9] border-[#E7E5E4] text-[#0D9488] hover:bg-[#F0FDFA] hover:border-[#14B8A6]'
        }`}
      >
        <Info className={iconSizeClasses} />
      </button>

      {isOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute top-full mt-2 ${alignClasses} z-[9999] w-72 sm:w-80 bg-white border-2 border-[#D6D3D1] rounded-2xl p-4 shadow-2xl text-right animate-in fade-in zoom-in-95 duration-150`}
        >
          {/* Pointer triangle */}
          <div
            className={`w-2.5 h-2.5 bg-white border-t-2 border-r-2 border-[#D6D3D1] rotate-[-45deg] -top-[7px] absolute ${
              align === 'start'
                ? 'right-3'
                : align === 'center'
                  ? 'left-1/2 -translate-x-1/2'
                  : 'left-3'
            }`}
          />
          <div className="flex items-start justify-between gap-2 mb-2 pb-2 border-b border-[#E7E5E4]">
            <span className="font-display text-xs font-bold text-[#0C0A09] flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
              {title}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className="w-5 h-5 rounded-md text-[#57534E] hover:text-[#0C0A09] hover:bg-[#FAF9F6] flex items-center justify-center shrink-0"
              aria-label="סגור בועת הסבר"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-[#1C1917] leading-relaxed font-normal whitespace-pre-line">
            {description}
          </p>

          {prompt && (
            <p className="text-[11px] text-[#57534E] italic mt-2.5 pt-2 border-t border-[#E7E5E4]">
              &ldquo;{prompt}&rdquo;
            </p>
          )}

          {onOpenFullGuide && (
            <div className="mt-2.5 pt-2 border-t border-[#E7E5E4] flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                  onOpenFullGuide();
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488] hover:text-[#0F766E] transition-colors"
              >
                <Sparkles className="w-3 h-3" />
                <span>{fullGuideLabel}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
