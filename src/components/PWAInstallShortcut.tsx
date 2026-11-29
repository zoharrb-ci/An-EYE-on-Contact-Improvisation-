import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, Check, X, Monitor, Copy, ExternalLink } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { BrandLogo } from './BrandLogo';

export const APP_SHORTCUT_URL = 'https://zoharrb-ci.github.io/An-EYE-on-Contact-Improvisation-/';

export const PWAInstallShortcut: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showModal, setShowModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setShowModal(true);
      }
    } else {
      setShowModal(true);
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(APP_SHORTCUT_URL);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleDownloadDesktopShortcut = () => {
    const shortcutContent = `[InternetShortcut]\r\nURL=${APP_SHORTCUT_URL}\r\n`;
    const blob = new Blob([shortcutContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'EYE-on-CI.url';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="w-full py-2.5 px-4 rounded-xl bg-[#FFFDF9] hover:bg-[#FEF3C7]/40 text-[#2C2826] font-medium text-xs transition-all border border-[#E8E2D5] hover:border-[#D97706]/50 shadow-sm flex items-center justify-center gap-2 group"
        title="הוסף קיצור דרך של EYE-on-CI למסך הבית או לשולחן העבודה"
      >
        <Download className="w-3.5 h-3.5 text-[#D97706] group-hover:scale-110 transition-transform" />
        <span>
          {isInstalled ? 'קיצור דרך מותקן במכשיר (הצג קישור והגדרות)' : 'התקנת קיצור דרך למסך הבית / למחשב'}
        </span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0C0A09]/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white border-2 border-[#D6D3D1] rounded-2xl max-w-md w-full p-5 shadow-xl text-right space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-[#D6D3D1] pb-3">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="w-9 h-9 rounded-lg border border-[#E7E5E4] p-0.5 bg-white shrink-0" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#0C0A09]">
                    התקנת קיצור דרך — EYE-on-CI
                  </h3>
                  <p className="text-xs text-[#57534E]">
                    גישה מהירה מהטלפון הנייד או משולחן העבודה
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg border border-[#E7E5E4] bg-[#F7FAF9] text-[#57534E] hover:text-[#0C0A09] flex items-center justify-center"
                aria-label="סגור"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isInstallable && (
              <div className="p-3.5 rounded-xl bg-[#FEF3C7]/40 border border-[#D97706]/30 space-y-2.5">
                <p className="text-xs text-[#2C2826] font-medium">
                  המכשיר שלך תומך בהתקנה ישירה בלחיצה אחת:
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await install();
                    if (ok) setShowModal(false);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-medium text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>התקן כעת את EYE-on-CI</span>
                </button>
              </div>
            )}

            <div className="space-y-3 text-xs text-[#57534E] leading-relaxed">
              {/* Direct Shortcut Link Box */}
              <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#92400E]">קישור קיצור הדרך הרשמי:</span>
                  <a
                    href={APP_SHORTCUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#D97706] hover:text-[#B45309] underline"
                  >
                    <span>פתח קישור</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div
                  dir="ltr"
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D5] text-[11px] font-mono text-[#2C2826] break-all select-all text-left"
                >
                  {APP_SHORTCUT_URL}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="py-2 px-3 rounded-lg bg-white hover:bg-[#F5F2EB] border border-[#E8E2D5] text-[#2C2826] flex items-center justify-center gap-1.5 text-xs font-medium transition-colors"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-medium">הקישור הועתק!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D97706]" />
                        <span>העתק קישור</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadDesktopShortcut}
                    className="py-2 px-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white flex items-center justify-center gap-1.5 text-xs font-medium transition-colors shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>הורד קיצור דרך למחשב</span>
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E8E2D5] space-y-1.5">
                <div className="flex items-center gap-2 font-medium text-[#2C2826]">
                  <Smartphone className="w-4 h-4 text-[#D97706]" />
                  <span>באייפון / אייפד (Safari):</span>
                </div>
                <p className="flex items-center gap-1.5 flex-wrap">
                  <span>1. פתח את הקישור ולחץ על כפתור השיתוף</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#F5F2EB] text-[#2C2826]">
                    <Share className="w-3 h-3 ml-1" /> שתף
                  </span>
                </p>
                <p className="flex items-center gap-1.5 flex-wrap">
                  <span>2. בחר באפשרות</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#F5F2EB] text-[#2C2826]">
                    <PlusSquare className="w-3 h-3 ml-1" /> הוסף למסך הבית
                  </span>
                </p>
              </div>

              {!isIOS && (
                <div className="p-3 rounded-xl bg-white border border-[#E8E2D5] space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-[#2C2826]">
                    <Monitor className="w-4 h-4 text-[#D97706]" />
                    <span>באנדרואיד או במחשב (Chrome / Edge):</span>
                  </div>
                  <p>
                    1. לחץ על סמל ההתקנה בשורת הכתובת (או תפריט שלוש הנקודות ⋮ בפינה העליונה).
                  </p>
                  <p>
                    2. בחר <strong>&quot;התקן אפליקציה&quot;</strong> או <strong>&quot;הוסף למסך הבית&quot;</strong>.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2C2826] text-white text-xs font-medium hover:bg-[#3F3A36] transition-colors"
              >
                סגור
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
