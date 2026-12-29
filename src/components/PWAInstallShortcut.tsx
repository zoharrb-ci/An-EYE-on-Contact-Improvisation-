import React, { useMemo, useState } from 'react';
import {
  Download,
  Smartphone,
  Share,
  PlusSquare,
  Check,
  X,
  Monitor,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useContactWays } from '../context/ContactWaysContext';
import { BrandLogo } from './BrandLogo';

/**
 * Resolves the live base URL of the running app so mobile & desktop shortcuts
 * always open the active deployment (Cloud Run, custom domain, or GitHub Pages
 * subpath) instead of a hardcoded URL that can return 404.
 */
export function getCurrentAppUrl(): string {
  if (typeof window === 'undefined') return '/';
  try {
    const url = new URL(window.location.href);
    url.hash = '';
    url.search = '';
    url.pathname = url.pathname.replace(/\/index\.html$/i, '/');
    if (!url.pathname.endsWith('/')) {
      url.pathname += '/';
    }
    return url.toString();
  } catch {
    return `${window.location.origin}/`;
  }
}

export const APP_SHORTCUT_URL = getCurrentAppUrl();

interface PWAInstallShortcutProps {
  variant?: 'button' | 'link';
}

export const PWAInstallShortcut: React.FC<PWAInstallShortcutProps> = ({ variant = 'button' }) => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const { dir, tr } = useContactWays();
  const [showModal, setShowModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const liveAppUrl = useMemo(() => getCurrentAppUrl(), []);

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

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(liveAppUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      // Fallback for older mobile browsers without clipboard permission
      const input = document.createElement('input');
      input.value = liveAppUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    }
  };

  const handleDownloadDesktopShortcut = () => {
    const shortcutContent = `[InternetShortcut]\r\nURL=${liveAppUrl}\r\n`;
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

  const label = isInstalled
    ? tr(
        'קיצור דרך מותקן במכשיר (הצג קישור והגדרות)',
        'App installed on this device (view link & options)',
      )
    : tr(
        'התקנת קיצור דרך למסך הבית / למחשב',
        'Install Shortcut to Home Screen / Desktop',
      );

  return (
    <>
      {variant === 'link' ? (
        <button
          type="button"
          onClick={handleInstallClick}
          className="inline-flex items-center justify-center gap-1.5 py-1 text-xs font-medium text-[#7A868A] hover:text-[#3B6978] underline decoration-[#3B6978]/25 hover:decoration-[#3B6978] underline-offset-4 transition-colors"
          title={tr(
            'הוסף קיצור דרך של EYE-on-CI למסך הבית או לשולחן העבודה',
            'Add EYE-on-CI shortcut to your mobile home screen or desktop',
          )}
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{label}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className="w-full py-2.5 px-4 rounded-xl bg-[#FFFDF9] hover:bg-[#F7EFE1]/40 text-[#2C2826] font-medium text-xs transition-all border border-[#E8E2D5] hover:border-[#D8A458]/50 shadow-sm flex items-center justify-center gap-2 group"
          title={tr(
            'הוסף קיצור דרך של EYE-on-CI למסך הבית או לשולחן העבודה',
            'Add EYE-on-CI shortcut to your mobile home screen or desktop',
          )}
        >
          <Download className="w-3.5 h-3.5 text-[#9E6F2B] group-hover:scale-110 transition-transform" />
          <span>{label}</span>
        </button>
      )}

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-[#264653]/35 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className={`bg-white border border-[#3B6978]/15 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-5 shadow-xl space-y-4 ${
              dir === 'rtl' ? 'text-right' : 'text-left'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#3B6978]/12 pb-3 gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandLogo className="w-10 h-10 object-contain rounded-lg border border-[#3B6978]/15 p-0.5 bg-white shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-[#264653]">
                    {tr('התקנת קיצור דרך — EYE-on-CI', 'Install Shortcut — EYE-on-CI')}
                  </h3>
                  <p className="text-xs text-[#5C6B70]">
                    {tr(
                      'גישה מהירה מהטלפון הנייד או משולחן העבודה',
                      'Quick home-screen access on mobile or desktop',
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] text-[#5C6B70] hover:text-[#264653] flex items-center justify-center shrink-0"
                aria-label={tr('סגור', 'Close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isInstallable && (
              <div className="p-3.5 rounded-xl bg-[#F7EFE1]/40 border border-[#D8A458]/30 space-y-2.5">
                <p className="text-xs text-[#2C2826] font-medium">
                  {tr(
                    'המכשיר שלך תומך בהתקנה ישירה בלחיצה אחת:',
                    'Your device supports one-tap direct installation:',
                  )}
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await install();
                    if (ok) setShowModal(false);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#C28E42] hover:bg-[#8E6224] text-white font-medium text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>{tr('התקן כעת את EYE-on-CI', 'Install EYE-on-CI Now')}</span>
                </button>
              </div>
            )}

            {isInIframe && (
              <div className="p-3 rounded-xl bg-[#3B6978]/[0.06] border border-[#3B6978]/35/40 space-y-2 text-xs text-[#3B6978]">
                <p className="font-medium">
                  {tr(
                    'כדי להתקין קיצור דרך בנייד, פתח תחילה את האפליקציה בחלון דפדפן מלא:',
                    'To install the mobile shortcut, open the app in a full browser tab first:',
                  )}
                </p>
                <a
                  href={liveAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-lg bg-[#3B6978] hover:bg-[#2C525E] text-white font-medium text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{tr('פתח בחלון מלא להתקנה', 'Open Full Tab to Install')}</span>
                </a>
              </div>
            )}

            <div className="space-y-3 text-xs text-[#5C6B70] leading-relaxed">
              {/* Direct Live App Link Box */}
              <div className="p-3 rounded-xl bg-[#FBF5EA] border border-[#D8A458]/30 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#8A6024]">
                    {tr('כתובת האפליקציה הפעילה:', 'Active App Link:')}
                  </span>
                  <a
                    href={liveAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9E6F2B] hover:text-[#9E6F2B] underline"
                  >
                    <span>{tr('פתח בלשונית חדשה', 'Open in new tab')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div
                  dir="ltr"
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D5] text-[11px] font-mono text-[#2C2826] break-all select-all text-left"
                >
                  {liveAppUrl}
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
                        <span className="text-emerald-700 font-medium">
                          {tr('הקישור הועתק!', 'Link copied!')}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#9E6F2B]" />
                        <span>{tr('העתק קישור', 'Copy link')}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadDesktopShortcut}
                    className="py-2 px-3 rounded-lg bg-[#C28E42] hover:bg-[#8E6224] text-white flex items-center justify-center gap-1.5 text-xs font-medium transition-colors shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{tr('הורד קיצור דרך למחשב', 'Download Desktop Shortcut')}</span>
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E8E2D5] space-y-1.5">
                <div className="flex items-center gap-2 font-medium text-[#2C2826]">
                  <Smartphone className="w-4 h-4 text-[#9E6F2B]" />
                  <span>{tr('באייפון / אייפד (Safari):', 'iPhone / iPad (Safari):')}</span>
                </div>
                <p className="flex items-center gap-1.5 flex-wrap">
                  <span>
                    {tr(
                      '1. ודא שהדף פתוח ב־Safari ולחץ על כפתור השיתוף',
                      '1. Open this page in Safari and tap the Share button',
                    )}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#F5F2EB] text-[#2C2826] gap-1">
                    <Share className="w-3 h-3" /> {tr('שתף', 'Share')}
                  </span>
                </p>
                <p className="flex items-center gap-1.5 flex-wrap">
                  <span>{tr('2. בחר באפשרות', '2. Scroll down and tap')}</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#F5F2EB] text-[#2C2826] gap-1">
                    <PlusSquare className="w-3 h-3" />{' '}
                    {tr('הוסף למסך הבית', 'Add to Home Screen')}
                  </span>
                </p>
              </div>

              {!isIOS && (
                <div className="p-3 rounded-xl bg-white border border-[#E8E2D5] space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-[#2C2826]">
                    <Monitor className="w-4 h-4 text-[#9E6F2B]" />
                    <span>
                      {tr(
                        'באנדרואיד או במחשב (Chrome / Edge):',
                        'Android or Desktop (Chrome / Edge):',
                      )}
                    </span>
                  </div>
                  <p>
                    {tr(
                      '1. לחץ על סמל ההתקנה בשורת הכתובת (או תפריט שלוש הנקודות ⋮ בפינה העליונה).',
                      '1. Tap the install icon in the address bar (or the three-dot menu ⋮ in the top corner).',
                    )}
                  </p>
                  <p>
                    {tr('2. בחר', '2. Select')}{' '}
                    <strong>&quot;{tr('התקן אפליקציה', 'Install app')}&quot;</strong>{' '}
                    {tr('או', 'or')}{' '}
                    <strong>&quot;{tr('הוסף למסך הבית', 'Add to Home screen')}&quot;</strong>.
                  </p>
                </div>
              )}

              <p className="text-[11px] text-[#5C6B70]/80 px-1">
                {tr(
                  'טיפ: אם התקנת בעבר קיצור דרך ישן שהחזיר שגיאת 404, מחק את הסמל הישן ממסך הבית והוסף אותו מחדש מהכתובת הפעילה כאן.',
                  'Tip: If you previously installed an older shortcut that showed a 404 error, remove the old icon from your home screen and add it again from the active link above.',
                )}
              </p>
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2C2826] text-white text-xs font-medium hover:bg-[#3F3A36] transition-colors"
              >
                {tr('סגור', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
