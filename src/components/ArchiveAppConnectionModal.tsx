import React, { useRef, useState } from 'react';
import {
  Archive,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Link2,
  Upload,
  X,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import { appendLangQuery } from '../i18n/languages';
import { MovementRecord } from '../types/contactWays';

const LS_ARCHIVE_URL_KEY = 'ci_web_archive_app_url_v1';
export const DEFAULT_ARCHIVE_APP_URL = 'https://zoharrb-ci.github.io/CI-Matrix/';

const ARCHIVE_PRESETS = [
  {
    labelHe: 'ארכיון ומטריצת CI (CI-Matrix)',
    labelEn: 'CI-Matrix Archive',
    url: 'https://zoharrb-ci.github.io/CI-Matrix/',
  },
  {
    labelHe: 'EYE-on-CI (GitHub Pages)',
    labelEn: 'EYE-on-CI (GitHub Pages)',
    url: 'https://zoharrb-ci.github.io/An-EYE-on-Contact-Improvisation-/',
  },
  {
    labelHe: 'כלי סטודיו (Studio)',
    labelEn: 'Studio Tools',
    url: 'https://zoharrb-ci.github.io/Studio/',
  },
];

export const ArchiveAppConnectionModal: React.FC = () => {
  const {
    isArchiveModalOpen,
    setArchiveModalOpen,
    records,
    dancerProfile,
    personalJourney,
    importArchiveRecords,
    language,
    tr,
  } = useContactWays();

  const [archiveUrl, setArchiveUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(LS_ARCHIVE_URL_KEY) || DEFAULT_ARCHIVE_APP_URL;
    } catch {
      return DEFAULT_ARCHIVE_APP_URL;
    }
  });
  const [urlDraft, setUrlDraft] = useState<string>(archiveUrl);
  const [urlSavedToast, setUrlSavedToast] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [importJsonDraft, setImportJsonDraft] = useState('');
  const [showPasteImport, setShowPasteImport] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isArchiveModalOpen) return null;

  const archiveLaunchUrl = appendLangQuery(archiveUrl, language);

  const handleSaveUrl = (nextUrl: string) => {
    const cleaned = nextUrl.trim() || DEFAULT_ARCHIVE_APP_URL;
    setArchiveUrl(cleaned);
    setUrlDraft(cleaned);
    try {
      localStorage.setItem(LS_ARCHIVE_URL_KEY, cleaned);
    } catch {
      // ignore storage errors
    }
    setUrlSavedToast(true);
    setTimeout(() => setUrlSavedToast(false), 2200);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(archiveUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const buildArchivePayload = () => ({
    app: 'EYE-on-CI',
    version: '2.0',
    exportedAt: new Date().toISOString(),
    exportedAtMs: Date.now(),
    dancerProfile,
    personalJourney,
    recordsCount: records.length,
    records,
  });

  const handleDownloadArchiveJson = () => {
    const payload = buildArchivePayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().split('T')[0];
    a.href = url;
    a.download = `EYE-on-CI-archive-${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyArchivePayload = async () => {
    try {
      const payload = buildArchivePayload();
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2500);
    } catch {
      // ignore
    }
  };

  const parseAndImportJson = async (rawText: string) => {
    setImportFeedback(null);
    try {
      const parsed = JSON.parse(rawText);
      const incomingList: Partial<MovementRecord>[] = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.records)
          ? parsed.records
          : Array.isArray(parsed?.entries)
            ? parsed.entries
            : [];

      if (incomingList.length === 0) {
        setImportFeedback({
          type: 'error',
          text: tr(
            'לא נמצאו רשומות תנועה תקינות בקובץ או בטקסט שהוזן.',
            'No valid movement records found in the provided archive data.',
          ),
        });
        return;
      }

      const importedCount = await importArchiveRecords(incomingList);
      setImportFeedback({
        type: 'success',
        text: tr(
          'סונכרנו בהצלחה {count} רשומות מאפליקציית הארכיון אל היומן שלך!',
          'Successfully synced {count} records from the Archive App into your journal!',
          { count: importedCount },
        ),
      });
      setImportJsonDraft('');
      setShowPasteImport(false);
    } catch {
      setImportFeedback({
        type: 'error',
        text: tr(
          'מבנה הקובץ או הנתונים אינו JSON תקין. אנא בדוק את הקובץ מאפליקציית הארכיון.',
          'Invalid JSON format. Please check the exported file from the Archive App.',
        ),
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        parseAndImportJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#264653]/35 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr('חיבור לאפליקציית הארכיון', 'Archive App Connection')}
      onClick={() => setArchiveModalOpen(false)}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#3B6978]/15 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#3B6978]/12 bg-[#FCFBF8] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-white text-[#3B6978]">
              <Archive className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display truncate text-base font-bold text-[#264653] sm:text-lg">
                {tr('חיבור לאפליקציית הארכיון', 'Archive App Connection & Sync')}
              </h2>
              <p className="text-xs text-[#5C6B70]">
                {tr(
                  'מעבר מהיר לאפליקציית הארכיון וגשר דו-כיווני להעברת רשומות ומחקר סומטי',
                  'Direct launch and two-way data bridge with the Contact Improvisation Archive App',
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setArchiveModalOpen(false)}
            className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-white text-[#5C6B70] hover:text-[#264653]"
            aria-label={tr('סגור', 'Close')}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-start">
          {/* 1. Primary Launch Button & Active Archive Link */}
          <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#3730A3] flex items-center gap-1.5">
                <Link2 className="h-3.5 w-3.5" />
                <span>{tr('כניסה ישירה לאפליקציית הארכיון', 'Direct Archive App Launch')}</span>
              </span>
              <span className="font-mono tabular-nums text-[11px] text-[#64748B]">
                {tr('{count} רשומות מוכנות לסנכרון', '{count} records ready', {
                  count: records.length,
                })}
              </span>
            </div>

            <a
              href={archiveLaunchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3730A3] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#312E81] whitespace-nowrap"
            >
              <Archive className="h-4 w-4" />
              <span>{tr('פתח את אפליקציית הארכיון בחלון חדש', 'Open Archive App in New Tab')}</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            {/* Configurable Archive URL Input */}
            <div className="space-y-2 pt-1">
              <label className="block text-xs font-medium text-[#475569]">
                {tr('כתובת הקישור לאפליקציית הארכיון:', 'Archive App URL:')}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  dir="ltr"
                  value={urlDraft}
                  onChange={(e) => setUrlDraft(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-mono text-[#1E293B] focus:border-[#4F46E5] focus:outline-none text-left"
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSaveUrl(urlDraft)}
                    className="rounded-xl bg-[#3B6978] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#264653] whitespace-nowrap"
                  >
                    {urlSavedToast ? tr('נשמר!', 'Saved!') : tr('עדכן קישור', 'Save URL')}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-medium text-[#475569] hover:bg-[#F0F7FF] whitespace-nowrap"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">{tr('הועתק', 'Copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{tr('העתק', 'Copy')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Preset Switcher */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-[#64748B]">
                  {tr('קישורים מהירים:', 'Quick presets:')}
                </span>
                {ARCHIVE_PRESETS.map((preset) => {
                  const active = archiveUrl === preset.url;
                  return (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => handleSaveUrl(preset.url)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#3730A3] bg-[#EEF2FF] text-[#3730A3] font-semibold'
                          : 'border-[#3B6978]/15 bg-white text-[#475569] hover:bg-[#F0F7FF]'
                      }`}
                    >
                      {tr(preset.labelHe, preset.labelEn)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Two-Way Archive Data Sync Bridge */}
          <div className="rounded-xl border border-[#3B6978]/15 bg-white p-4 space-y-3">
            <div>
              <h3 className="text-xs font-bold text-[#1E293B]">
                {tr(
                  'סנכרון והעברת נתונים מול אפליקציית הארכיון',
                  'Two-Way Data Sync with Archive App',
                )}
              </h3>
              <p className="mt-0.5 text-xs text-[#475569]">
                {tr(
                  'ייצא את יומן התנועה והחקירות שלך לקובץ ארכיון, או ייבא רשומות שמורות מתוך אפליקציית הארכיון.',
                  'Export your movement journal and inquiries to an archive file, or import records from the Archive App.',
                )}
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadArchiveJson}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2.5 text-xs font-semibold text-[#1E293B] hover:bg-[#F0F7FF] transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4 text-[#3B6978] shrink-0" />
                <span>{tr('הורד קובץ ארכיון (.json)', 'Download Archive (.json)')}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyArchivePayload}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2.5 text-xs font-semibold text-[#1E293B] hover:bg-[#F0F7FF] transition-colors whitespace-nowrap"
              >
                {copiedPayload ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="text-emerald-700">
                      {tr('נתוני הארכיון הועתקו!', 'Archive Data Copied!')}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#2A82C5] shrink-0" />
                    <span>{tr('העתק נתוני ארכיון ללוח', 'Copy Archive Data')}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2.5 text-xs font-semibold text-[#1E293B] hover:bg-[#F0F7FF] transition-colors whitespace-nowrap"
              >
                <Upload className="h-4 w-4 text-[#4F46E5] shrink-0" />
                <span>{tr('ייבוא קובץ מהארכיון (.json)', 'Import Archive File (.json)')}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPasteImport((s) => !s)}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2.5 text-xs font-semibold text-[#1E293B] hover:bg-[#F0F7FF] transition-colors whitespace-nowrap"
              >
                <Archive className="h-4 w-4 text-[#9E6F2B] shrink-0" />
                <span>{tr('הדבקת נתונים מהארכיון', 'Paste Archive Data')}</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />

            {showPasteImport && (
              <div className="space-y-2 pt-2 border-t border-[#3B6978]/15">
                <textarea
                  rows={4}
                  dir="ltr"
                  value={importJsonDraft}
                  onChange={(e) => setImportJsonDraft(e.target.value)}
                  placeholder='{"records": [...]}'
                  className="w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3 text-xs font-mono text-[#1E293B] focus:border-[#4F46E5] focus:bg-white focus:outline-none text-left"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPasteImport(false)}
                    className="rounded-lg border border-[#3B6978]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#475569]"
                  >
                    {tr('ביטול', 'Cancel')}
                  </button>
                  <button
                    type="button"
                    disabled={!importJsonDraft.trim()}
                    onClick={() => parseAndImportJson(importJsonDraft)}
                    className="rounded-lg bg-[#4F46E5] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#3730A3] disabled:opacity-45"
                  >
                    {tr('סנכרן רשומות ליומן', 'Sync Records to Journal')}
                  </button>
                </div>
              </div>
            )}

            {importFeedback && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  importFeedback.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{importFeedback.text}</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end border-t-2 border-[#3B6978]/15 bg-[#FCFBF8] px-5 py-3.5">
          <button
            type="button"
            onClick={() => setArchiveModalOpen(false)}
            className="rounded-xl bg-[#3B6978] px-5 py-2 text-xs font-semibold text-white hover:bg-[#264653] whitespace-nowrap"
          >
            {tr('סגור', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
