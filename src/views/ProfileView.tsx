import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Compass,
  FileJson,
  Globe,
  Home,
  Layers,
  LogOut,
  Mail,
  MessageSquarePlus,
  RotateCcw,
  Save,
  Shield,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import { ConversationViewMode, MatrixDataBundle, RecordViewMode } from '../types/contactWays';
import { getLanguageMeta } from '../i18n/languages';
import { APP_VERSION, formatAppLastUpdated } from '../utils/appVersion';
import { GoogleSignInButton } from '../components/StorageExplainerModal';
import { MinimalDisclosureBox } from '../components/MinimalDisclosureBox';
import { InfoBubbleButton } from '../components/InfoBubbleButton';

type ProfileSectionId = 'sets' | 'identity' | 'storage' | 'language' | 'preferences' | 'about';

export const ProfileView: React.FC = () => {
  const {
    dancerProfile,
    setActiveTab,
    isActiveManager,
    isSuperManager,
    updateDancerProfile,
    recordViewMode,
    setRecordViewMode,
    conversationViewMode,
    setConversationViewMode,
    storageMode,
    authUser,
    authBusy,
    authError,
    switchToLocalStorage,
    requestCloudStorageWithSignIn,
    signOutUser,
    setStorageExplainerOpen,
    language,
    locality,
    setLanguageSearchOpen,
    resetLocalSampleData,
    openGuideTopic,
    siteConfig,
    setFeedbackOpen,
    setAboutOpen,
    matrixBundle,
    matrixSets,
    defaultMatrixSetId,
    activeMatrixSet,
    selectMatrixSet,
    resetToDefaultMatrixSet,
    importMatrixBundleJson,
    clearImportedMatrixJson,
    importedMatrixFileName,
    profileFocusSection,
    clearProfileFocusSection,
    pickText,
    tr,
  } = useContactWays();

  const [openSection, setOpenSection] = useState<ProfileSectionId | null>(() =>
    profileFocusSection === 'sets' ? 'sets' : null,
  );
  const [name, setName] = useState(dancerProfile.name);
  const [levelTitle, setLevelTitle] = useState(dancerProfile.levelTitle);
  const [bio, setBio] = useState(dancerProfile.bio);
  const [primaryRole, setPrimaryRole] = useState(dancerProfile.primaryRole);
  const [touchPreference, setTouchPreference] = useState(dancerProfile.touchPreference);
  const [intentionsText, setIntentionsText] = useState(dancerProfile.activeIntentions.join('\n'));
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [setStatusMsg, setSetStatusMsg] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null,
  );
  const [switchingSetId, setSwitchingSetId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (profileFocusSection === 'sets') {
      setOpenSection('sets');
      clearProfileFocusSection();
    }
  }, [profileFocusSection, clearProfileFocusSection]);

  useEffect(() => {
    setName(dancerProfile.name);
    setLevelTitle(dancerProfile.levelTitle);
    setBio(dancerProfile.bio);
    setPrimaryRole(dancerProfile.primaryRole);
    setTouchPreference(dancerProfile.touchPreference);
    setIntentionsText(dancerProfile.activeIntentions.join('\n'));
  }, [dancerProfile]);

  const langMeta = getLanguageMeta(language);

  const handleSelectSet = async (setId: string) => {
    setSwitchingSetId(setId);
    setSetStatusMsg(null);
    try {
      await selectMatrixSet(setId);
      const chosen = matrixSets.find((s) => s.id === setId);
      const chosenName = chosen ? pickText(chosen.name) : setId;
      setSetStatusMsg({
        type: 'ok',
        text: tr(
          'הסט "{name}" הופעל ונשמר בפרופיל שלך. כל המסכים עודכנו מיידית.',
          'Set "{name}" is now active and saved to your profile. All views updated immediately.',
          { name: chosenName },
        ),
      });
    } finally {
      setSwitchingSetId(null);
    }
  };

  const handleResetToDefaultSet = async () => {
    setSwitchingSetId('__reset__');
    setSetStatusMsg(null);
    try {
      await resetToDefaultMatrixSet();
      setSetStatusMsg({
        type: 'ok',
        text: tr(
          'אופס חזרה לסט ברירת המחדל של המערכת.',
          'Reset back to the system default set.',
        ),
      });
    } finally {
      setSwitchingSetId(null);
    }
  };

  const handleMatrixJsonFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '')) as MatrixDataBundle;
        const result = importMatrixBundleJson(parsed, file.name);
        if (result.ok) {
          setSetStatusMsg({
            type: 'ok',
            text: tr(
              'נטען קובץ "{fileName}" בהצלחה ({setsCount} סטים · {paramsCount} פרמטרים במאגר האחוד).',
              'Loaded "{fileName}" successfully ({setsCount} sets · {paramsCount} unified parameters).',
              {
                fileName: file.name,
                setsCount: result.setsCount,
                paramsCount: result.paramsCount,
              },
            ),
          });
        } else {
          setSetStatusMsg({
            type: 'error',
            text:
              result.error ||
              tr('פורמט קובץ JSON אינו תואם למבנה המטריצה.', 'JSON format does not match matrix schema.'),
          });
        }
      } catch {
        setSetStatusMsg({
          type: 'error',
          text: tr('לא ניתן לקרוא את קובץ ה-JSON. ודא שזהו קובץ ייצוא תקין.', 'Could not parse JSON file. Please verify it is a valid export.'),
        });
      }
    };
    reader.readAsText(file);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    try {
      await updateDancerProfile({
        name,
        levelTitle,
        bio,
        primaryRole,
        touchPreference,
        activeIntentions: intentionsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setSavedMsg(tr('פרטי הפרופיל והכוונות עודכנו.', 'Profile & intentions saved.'));
    } finally {
      setSaving(false);
    }
  };

  const anySectionOpen = openSection !== null;

  return (
    <div className="mx-auto max-w-3xl space-y-2 pb-24">
      <section
        className={`flex items-center justify-between gap-3 border-b border-[#3B6978]/10 bg-transparent px-1 py-3.5 sm:px-2 ${
          anySectionOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="font-display truncate text-xl font-bold text-[#264653] sm:text-2xl">
            {tr('פרופיל והגדרות', 'Profile & Settings')}
          </h1>
          <InfoBubbleButton
            size="md"
            align="start"
            title={tr('פרופיל והגדרות', 'Profile & Settings')}
            description={tr(
              'ניהול פרופיל הרקדן האישי שלך, העדפות תקשורת וגבולות, סנכרון ענן מול אחסון מקומי, שפת הממשק ופרטי פיתוח.',
              'Manage your personal dancer profile, boundary preferences, cloud vs. local storage, interface language, and developer info.',
            )}
            onOpenFullGuide={() => openGuideTopic('GUIDE_PROFILE_INTENTIONS')}
          />
        </div>
        <button
          type="button"
          onClick={() => setOpenSection('sets')}
          className="inline-flex max-w-[55%] items-center gap-1.5 rounded-full border border-[#3B6978]/15 bg-[#3B6978]/[0.06] px-3 py-1.5 text-[11px] font-semibold text-[#3B6978] hover:bg-[#3B6978]/12 transition-colors"
          title={tr('סט צירים ופרמטרים פעיל', 'Active Axis & Parameter Set')}
        >
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#3B6978]" />
          <span className="truncate">{pickText(activeMatrixSet.name)}</span>
        </button>
      </section>

      {/* Internal Quick Navigation: Here & Now (+ Manager Studio for Managers) */}
      <section
        className={`border-b border-[#3B6978]/10 py-3 ${
          anySectionOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className={`grid gap-2.5 ${isActiveManager ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          <button
            type="button"
            onClick={() => setActiveTab('progress')}
            className="flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border border-[#3B6978]/15 bg-white/80 px-4 py-3 text-start transition-colors hover:bg-[#3B6978]/[0.06]"
          >
            <span className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3B6978]/[0.08] text-[#3B6978]">
                <Compass className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-[#264653]">
                  {tr('כאן ועכשיו ומפת נוכחות', 'Here & Now & Presence Map')}
                </span>
                <span className="block truncate text-xs text-[#5C6B70]">
                  {tr('טון גופני, תרגולי Scores והתקדמות', 'Bodily tone, guided Scores & stats')}
                </span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#3B6978] rtl:rotate-180" />
          </button>

          {isActiveManager && (
            <button
              type="button"
              onClick={() => setActiveTab('manager')}
              className="flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border border-[#D8A458]/35 bg-[#FBF5EA]/85 px-4 py-3 text-start transition-colors hover:bg-[#F7EFE1]"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D8A458]/20 text-[#9E6F2B]">
                  <Shield className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-[#264653]">
                    {isSuperManager
                      ? tr('סופר-מנהל · סטודיו ניהול', 'Super Manager Studio')
                      : tr('סטודיו מנהל', 'Manager Studio')}
                  </span>
                  <span className="block truncate text-xs text-[#5C6B70]">
                    {tr('ניהול תכנים, סטים והרשאות', 'Manage content, sets & permissions')}
                  </span>
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#9E6F2B] rtl:rotate-180" />
            </button>
          )}
        </div>
      </section>

      <MinimalDisclosureBox
        title={tr('סט צירים ופרמטרים פעיל', 'Active Axis & Parameter Set')}
        isOpen={openSection === 'sets'}
        onToggle={() => setOpenSection((prev) => (prev === 'sets' ? null : 'sets'))}
        infoTitle={tr('סט צירים ופרמטרים פעיל (Schema v2)', 'Active Axis & Parameter Set (Schema v2)')}
        infoText={tr(
          'כאן ניתן לבחור איזה סט של 4 צירים ופרמטרים יהיה פעיל בכל מסכי EYE-on-CI, או לטעון קובץ ייצוא (eye-on-ci-all-sets-*.json). מעבר בין סטים שומר במלואו על כל ההיסטוריה, היומנים והרפלקציות.',
          'Choose which 4-axis parameter set is active across all EYE-on-CI screens, or load an exported JSON file (eye-on-ci-all-sets-*.json). Switching sets preserves 100% of your history, journals, and reflections.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_PROFILE_INTENTIONS')}
        accentColor="#3B6978"
        accentBgColor="#F2F6F7"
        accentBorderColor="#3B6978"
        dimmed={anySectionOpen && openSection !== 'sets'}
      >
        <div className="space-y-4">
          {/* History preservation reassurance */}
          <div className="flex items-start gap-2.5 rounded-xl border border-[#3B6978]/15 bg-[#3B6978]/[0.06] p-3 text-xs text-[#264653]">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#3B6978]" />
            <p className="leading-relaxed">
              {tr(
                'מעבר בין סטים שומר במלואו על כל היסטוריית הלמידה, היומנים, הסימונים והרפלקציות הקודמות שלך — מכיוון שלכל פרמטר מזהה אחיד (parameter.id) הנשמר בין כל הסטים.',
                'Switching sets fully preserves all your previous learning history, journals, flagged parameters, and reflections — because every parameter shares a canonical ID across all sets.',
              )}
            </p>
          </div>

          {language !== 'he' &&
            language !== 'en' &&
            !activeMatrixSet.availableLanguages.includes(language) && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-3 text-xs text-[#0369A1]">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <p className="leading-relaxed">
                  {tr(
                    'ממשק האפליקציה מוצג בשפה שבחרת ({langName}). מושגי המטריצה בסט זה מוצגים כרגע באנגלית כגיבוי עד שיתורגמו באפליקציית המטריצה (Schema v2).',
                    'The app interface is shown in {langName}. Matrix concepts in this set currently fall back to English until translations are added in the Somatic Matrix app (Schema v2).',
                    { langName: langMeta.displayLabel },
                  )}
                </p>
              </div>
            )}

          {/* Active Data Source + Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-2.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-2 text-[#5C6B70]">
              <span className="font-semibold text-[#222B2E]">
                {matrixBundle.source === 'json_file'
                  ? tr('קובץ JSON מקומי: {fileName}', 'Local JSON: {fileName}', {
                      fileName: importedMatrixFileName || tr('ייצוא', 'export'),
                    })
                  : matrixBundle.source === 'firestore'
                    ? tr('מסונכרן חי (Firestore matrices/eye_on_ci)', 'Live Sync (Firestore matrices/eye_on_ci)')
                    : tr('מאגר מובנה (ברירת מחדל)', 'Built-in Matrix Bundle')}
              </span>
              <span className="text-[#D6D3D1]">·</span>
              <span>
                {tr(
                  '{setsCount} סטים · {paramsCount} פרמטרים במאגר האחוד · v{version}',
                  '{setsCount} sets · {paramsCount} unified parameters · v{version}',
                  {
                    setsCount: matrixSets.length,
                    paramsCount: matrixBundle.unifiedList.length,
                    version: matrixBundle.versionNumber,
                  },
                )}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleMatrixJsonFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#0284C7]/40 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0284C7] hover:bg-[#F0F9FF] transition-colors whitespace-nowrap"
              >
                <Upload className="h-3 w-3" />
                <span>{tr('טען קובץ JSON', 'Load JSON File')}</span>
              </button>

              {matrixBundle.source === 'json_file' && (
                <button
                  type="button"
                  onClick={() => {
                    clearImportedMatrixJson();
                    setSetStatusMsg({
                      type: 'ok',
                      text: tr(
                        'קובץ ה-JSON המקומי הוסר. חזרה למקור הענן / ברירת המחדל.',
                        'Local JSON cleared. Reverted to live cloud / built-in source.',
                      ),
                    });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/15 bg-white px-2 py-1 text-[11px] font-medium text-[#5C6B70] hover:text-red-600 transition-colors whitespace-nowrap"
                >
                  <X className="h-3 w-3" />
                  <span>{tr('נקה קובץ מקומי', 'Clear Local JSON')}</span>
                </button>
              )}

              {activeMatrixSet.id !== defaultMatrixSetId && (
                <button
                  type="button"
                  onClick={handleResetToDefaultSet}
                  disabled={switchingSetId !== null}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/35 bg-[#3B6978]/[0.06] px-2.5 py-1 text-[11px] font-semibold text-[#3B6978] hover:bg-[#3B6978]/12/70 disabled:opacity-50 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{tr('איפוס לברירת המחדל של המערכת', 'Reset to System Default')}</span>
                </button>
              )}
            </div>
          </div>

          {setStatusMsg && (
            <div
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                setStatusMsg.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {setStatusMsg.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <FileJson className="h-4 w-4 shrink-0" />
              )}
              <span>{setStatusMsg.text}</span>
            </div>
          )}

          {/* Selectable Cards for All Available Sets */}
          <div className="grid gap-3">
            {matrixSets.map((setItem) => {
              const isActive = setItem.id === activeMatrixSet.id;
              const isSystemDefault = setItem.id === defaultMatrixSetId;
              const isBusy = switchingSetId === setItem.id;
              const totalSetParams = setItem.axes.reduce(
                (sum, ax) => sum + ax.parameterIds.length,
                0,
              );

              return (
                <div
                  key={setItem.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (!isActive && !isBusy) handleSelectSet(setItem.id);
                  }}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !isActive && !isBusy) {
                      e.preventDefault();
                      handleSelectSet(setItem.id);
                    }
                  }}
                  className={`group rounded-2xl border-2 p-4 text-start transition-all ${
                    isActive
                      ? 'border-[#3B6978] bg-[#3B6978]/[0.06] shadow-xs'
                      : 'cursor-pointer border-[#3B6978]/15 bg-white hover:border-[#3B6978]/20 hover:bg-[#FCFBF8]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="font-display text-sm font-bold text-[#264653] sm:text-base">
                          {pickText(setItem.name)}
                        </h3>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#3B6978] px-2 py-0.5 text-[10px] font-bold text-white">
                            <Check className="h-3 w-3" />
                            {tr('פעיל כעת', 'Active')}
                          </span>
                        )}
                        {isSystemDefault && (
                          <span className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold text-[#475569]">
                            {tr('ברירת מחדל', 'Default')}
                          </span>
                        )}
                        {setItem.availableLanguages.length > 0 && (
                          <span
                            className="inline-flex items-center gap-1 rounded-md border border-[#3B6978]/15 bg-[#FCFBF8] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#5C6B70]"
                            title={tr('שפות תוכן זמינות בסט זה', 'Content languages available in this set')}
                          >
                            <Globe className="h-2.5 w-2.5 text-[#3B6978]" />
                            {setItem.availableLanguages.map((code) => code.toUpperCase()).join(' · ')}
                          </span>
                        )}
                      </div>
                      {(setItem.descriptionHe || setItem.descriptionEn) && (
                        <p className="text-xs leading-relaxed text-[#5C6B70]">
                          {pickText(setItem.description)}
                        </p>
                      )}
                    </div>

                    {!isActive && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectSet(setItem.id);
                        }}
                        className="shrink-0 rounded-xl border border-[#3B6978] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B6978] hover:bg-[#2C525E] hover:text-white transition-colors disabled:opacity-50"
                      >
                        {isBusy
                          ? tr('מחליף...', 'Switching...')
                          : tr('בחר סט זה', 'Use This Set')}
                      </button>
                    )}
                  </div>

                  {/* 4 Axes Preview with Fixed Slot Colors */}
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {setItem.axes.map((ax) => (
                      <div
                        key={ax.slotId}
                        className="flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs"
                        style={{
                          borderColor: `${ax.slotColor}33`,
                          backgroundColor: `${ax.slotColor}0D`,
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold text-white"
                            style={{ backgroundColor: ax.slotColor }}
                          >
                            {pickText(ax.letter)}
                          </span>
                          <span
                            className="truncate font-semibold"
                            style={{ color: ax.slotColor }}
                            title={pickText(ax.title)}
                          >
                            {pickText(ax.shortLabel)}
                          </span>
                        </div>
                        <span className="font-mono-tabular shrink-0 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-[#44403C]">
                          {ax.parameterIds.length}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tier Quotas Summary */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#3B6978]/15/80 pt-2.5 text-[11px] text-[#5C6B70]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#222B2E]">
                        {tr('מכסות 3 רמות לציר:', '3-Tier Quotas / Axis:')}
                      </span>
                      <span className="rounded-md bg-[#3B6978]/[0.06] px-1.5 py-0.5 font-medium text-[#3B6978]">
                        {tr('היכרות', 'Intro')}: 1–{setItem.thresholds.tier1Max}
                      </span>
                      <span className="rounded-md bg-[#F0F9FF] px-1.5 py-0.5 font-medium text-[#0369A1]">
                        {tr('הרחבה', 'Expansion')}: {setItem.thresholds.tier1Max + 1}–{setItem.thresholds.tier2Max}
                      </span>
                      <span className="rounded-md bg-[#F5F3FF] px-1.5 py-0.5 font-medium text-[#6D28D9]">
                        {tr('חקר', 'Research')}: {setItem.thresholds.tier2Max + 1}–{setItem.thresholds.tier3Max}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#44403C]">
                      {tr('סה״כ {count} פרמטרים', '{count} total params', { count: totalSetParams })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </MinimalDisclosureBox>

      <MinimalDisclosureBox
        title={tr('פרטי רקדן וכוונות תנועה', 'Dancer Identity & Intentions')}
        isOpen={openSection === 'identity'}
        onToggle={() => setOpenSection((prev) => (prev === 'identity' ? null : 'identity'))}
        infoTitle={tr('פרטי רקדן וכוונות תנועה', 'Dancer Identity & Intentions')}
        infoText={tr(
          'כאן תוכל לעדכן את שמך, תפקידך במרחב, העדפות המגע ותקשורת הגבולות שלך, והרקע האישי שלך בתרגול קונטקט אימפרוביזציה.',
          'Update your display name, role in the space, touch and boundary communication preferences, and personal CI bio.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_PROFILE_INTENTIONS')}
        accentColor="#3B6978"
        accentBgColor="#F2F6F7"
        accentBorderColor="#3B6978"
        dimmed={anySectionOpen && openSection !== 'identity'}
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#475569]">
                {tr('שם מלא', 'Display Name')}
              </label>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#475569]">
                {tr('תפקיד במרחב', 'Primary Role')}
              </label>
              <input
                type="text"
                value={primaryRole}
                onChange={(e) => setPrimaryRole(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569]">
              {tr('העדפות מגע ותקשורת גבולות', 'Touch & Boundary Preferences')}
            </label>
            <textarea
              rows={2}
              value={touchPreference}
              onChange={(e) => setTouchPreference(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569]">
              {tr('רקע אישי', 'Bio')}
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3 text-sm text-[#1E293B]"
            />
          </div>

          {savedMsg && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{savedMsg}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3730A3] disabled:opacity-50 whitespace-nowrap"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{tr('שמור פרופיל', 'Save Profile')}</span>
            </button>
          </div>
        </form>
      </MinimalDisclosureBox>

      <MinimalDisclosureBox
        title={tr('אחסון נתונים: מקומי מול ענן', 'Storage: Local vs. Cloud')}
        isOpen={openSection === 'storage'}
        onToggle={() => setOpenSection((prev) => (prev === 'storage' ? null : 'storage'))}
        infoTitle={tr('אחסון נתונים: מקומי מול ענן', 'Storage: Local vs. Cloud')}
        infoText={tr(
          'באפשרותך לשמור את היומן שלך באופן פרטי בדפדפן בלבד (מקומי) או להתחבר עם חשבון Google כדי לגבות ולסנכרן את הרשומות שלך בענן (Firebase) בין מכשירים.',
          'Store your journal privately in your browser (Local) or sign in with Google to back up and sync your records in the cloud across devices.',
        )}
        fullGuideLabel={tr('להשוואה מלאה בין מקומי לענן ←', 'Compare Local & Cloud →')}
        onInfoClick={() => setStorageExplainerOpen(true)}
        accentColor="#0369A1"
        accentBgColor="#F0F9FF"
        accentBorderColor="#0EA5E9"
        dimmed={anySectionOpen && openSection !== 'storage'}
      >
        <div className="space-y-3">
          {authUser ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-[#3B6978]/15 bg-[#F0F7FF]/60 px-3 py-2 text-xs">
                <span className="flex items-center gap-1.5 truncate font-medium text-[#1E293B]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#059669]" />
                  <span className="truncate">{authUser.email}</span>
                </span>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="inline-flex items-center gap-1 font-medium text-red-600 hover:underline whitespace-nowrap"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {tr('התנתק', 'Sign out')}
                </button>
              </div>
              <div className="flex items-center gap-5 border-b border-[#3B6978]/10">
                <button
                  type="button"
                  onClick={switchToLocalStorage}
                  className={`-mb-px border-b-2 px-1 pb-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    storageMode === 'local'
                      ? 'border-[#D8A458] text-[#264653]'
                      : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
                  }`}
                >
                  {tr('השתמש במקומי', 'Use Local')}
                </button>
                <button
                  type="button"
                  onClick={requestCloudStorageWithSignIn}
                  disabled={authBusy}
                  className={`-mb-px border-b-2 px-1 pb-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    storageMode === 'cloud'
                      ? 'border-[#D8A458] text-[#264653]'
                      : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
                  }`}
                >
                  {tr('השתמש בענן', 'Use Cloud')}
                </button>
              </div>
            </div>
          ) : (
            <GoogleSignInButton
              onClick={requestCloudStorageWithSignIn}
              disabled={authBusy}
              label={
                authBusy
                  ? tr('מתחבר...', 'Signing in...')
                  : tr('התחבר עם Google לענן', 'Sign in with Google')
              }
            />
          )}

          {authError && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {authError}
            </p>
          )}

          <button
            type="button"
            onClick={() => setStorageExplainerOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            <Cloud className="h-3.5 w-3.5" />
            <span>{tr('הסבר מפורט על אחסון מקומי וענן', 'Compare Local & Cloud')}</span>
          </button>
        </div>
      </MinimalDisclosureBox>

      <MinimalDisclosureBox
        title={tr('שפה ומקומיות', 'Language & Locality')}
        isOpen={openSection === 'language'}
        onToggle={() => setOpenSection((prev) => (prev === 'language' ? null : 'language'))}
        infoTitle={tr('שפה ומקומיות', 'Language & Locality')}
        infoText={tr(
          'בחירת שפת הממשק מבין 10 שפות וכיוון התצוגה (עברית RTL או LTR לשאר השפות). השינוי חל מיד על כל המסכים ומועבר גם בקישורים למטריצה ולארכיון.',
          'Select your interface language from 10 supported languages and layout direction (Hebrew RTL or LTR for all other languages). Changes apply immediately and carry over to Matrix & Archive links.',
        )}
        fullGuideLabel={tr('פתח בורר שפות ←', 'Open Language Selector →')}
        onInfoClick={() => setLanguageSearchOpen(true)}
        accentColor="#0369A1"
        accentBgColor="#F0F9FF"
        accentBorderColor="#0EA5E9"
        dimmed={anySectionOpen && openSection !== 'language'}
      >
        <p className="text-xs text-[#5C6B70]">
          {langMeta.displayLabel} · {locality.countryCode}
        </p>
        <button
          type="button"
          onClick={() => setLanguageSearchOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#0EA5E9] bg-[#F0F9FF] px-4 py-2 text-xs font-semibold text-[#0369A1] whitespace-nowrap"
        >
          <Globe className="h-4 w-4" />
          <span>{tr('בחר שפה', 'Change Language')}</span>
        </button>
      </MinimalDisclosureBox>

      <MinimalDisclosureBox
        title={tr('העדפות תצוגה ואיפוס נתונים', 'Display Preferences & Reset')}
        isOpen={openSection === 'preferences'}
        onToggle={() => setOpenSection((prev) => (prev === 'preferences' ? null : 'preferences'))}
        infoTitle={tr('העדפות תצוגה ואיפוס נתונים', 'Display Preferences & Reset')}
        infoText={tr(
          'קביעת תצוגת ברירת המחדל עבור יומן התנועה ועבור מסך החקר, ואפשרות לאיפוס נתוני הדוגמה המקומיים.',
          'Set default view modes for the Movement Journal and Inquiries screen, or reset local sample data.',
        )}
        onInfoClick={() => openGuideTopic('GUIDE_RECORDS_MODES')}
        accentColor="#9E6F2B"
        accentBgColor="#FBF5EA"
        accentBorderColor="#D8A458"
        dimmed={anySectionOpen && openSection !== 'preferences'}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#475569]">
              {tr('תצוגת יומן', 'Default Journal View')}
            </label>
            <select
              value={recordViewMode}
              onChange={(e) => setRecordViewMode(e.target.value as RecordViewMode)}
              className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-2 text-xs text-[#1E293B]"
            >
              <option value="cards">{tr('כרטיסיות', 'Cards')}</option>
              <option value="timeline">{tr('ציר זמן', 'Timeline')}</option>
              <option value="categorized">{tr('לפי ציר', 'By Pillar')}</option>
              <option value="compact">{tr('טבלה', 'Compact List')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569]">
              {tr('תצוגת חקירות', 'Default Inquiry View')}
            </label>
            <select
              value={conversationViewMode}
              onChange={(e) => setConversationViewMode(e.target.value as ConversationViewMode)}
              className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-2 text-xs text-[#1E293B]"
            >
              <option value="chat">{tr('שיחה חיה', 'Chat')}</option>
              <option value="accordion">{tr('שאלות ותשובות', 'Q&A')}</option>
              <option value="insights">{tr('תובנות', 'Insights')}</option>
              <option value="flashcards">{tr('כרטיסייה', 'Flashcard')}</option>
            </select>
          </div>

          <div className="border-t border-[#3B6978]/15 pt-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-red-600"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {tr('איפוס נתוני דוגמה', 'Reset Sample Data')}
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-red-700">{tr('לאפס?', 'Restore defaults?')}</span>
                <button
                  type="button"
                  onClick={() => {
                    resetLocalSampleData();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-red-600 px-2.5 py-1 font-semibold text-white"
                >
                  {tr('אשר', 'Confirm')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-[#3B6978]/15 px-2.5 py-1 text-[#475569]"
                >
                  {tr('ביטול', 'Cancel')}
                </button>
              </div>
            )}
          </div>
        </div>
      </MinimalDisclosureBox>

      <MinimalDisclosureBox
        title={tr('אודות, משוב ופיתוח', 'About, Feedback & Contact')}
        isOpen={openSection === 'about'}
        onToggle={() => setOpenSection((prev) => (prev === 'about' ? null : 'about'))}
        infoTitle={tr('אודות, משוב ופיתוח', 'About, Feedback & Contact')}
        infoText={tr(
          'מידע על החזון והפילוסופיה של EYE-on-CI, יצירת קשר עם המפתח (Zohar R.), ושליחת משוב או הצעות לשיפור.',
          'Learn about the philosophy of EYE-on-CI, contact developer Zohar R., or submit user feedback.',
        )}
        fullGuideLabel={tr('פתח חלון אודות ←', 'Open About Modal →')}
        onInfoClick={() => setAboutOpen(true)}
        accentColor="#3B6978"
        accentBgColor="#F2F6F7"
        accentBorderColor="#3B6978"
        dimmed={anySectionOpen && openSection !== 'about'}
      >
        <div className="space-y-3.5 text-sm leading-relaxed text-[#222B2E]">
          <p>
            {tr(
              'אפליקציה זו נוצרה ברוח הקונטאקט, עם כוונה ללוות ולקדם למידה אישית תוך אפשור בחירה והתאמה של איך ומתי. מטרתה ליצור בסיס ידע נגיש מתרומה של ניסיון וזווית ראייה של תורמי התוכן. הממשק זמין כרגע ב־10 שפות, והמטריצה ובסיס הידע תומכים בתרגומים רב-לשוניים (Schema v2) עם גיבוי אוטומטי לאנגלית. ההתנסות ואופן היישום פתוחים לכם להתאמה. המשוב שלכם חשוב לבנייה המשותפת.',
              'This app was created in the spirit of Contact Improvisation, intended to accompany and support personal learning while enabling choice and adaptation of how and when you practice. Its goal is to build an accessible knowledge base enriched by the lived experience and perspectives of its contributors. The interface is currently available in 10 languages, and the Matrix supports multilingual Schema v2 translations with automatic English fallback. Your exploration and way of applying it are open for you to shape, and your feedback is vital to this shared creation.',
            )}
          </p>

          <div className="rounded-xl border border-[#3B6978]/35/35 bg-[#3B6978]/[0.06] p-3.5 space-y-2 text-xs leading-relaxed text-[#222B2E]">
            <p className="font-semibold text-[#3B6978]">
              {tr(
                'זוהר רבינוביץ׳ – הרפתקן, מכור לאתגרים. היום אני בוחר אותם ברכות ומודה בנימוס לאלה שלא נבחרו. מנחה אלתור וקונטקט משנת 1994. רוקד חלקים בי וחי חלקים ממה שרוקד.',
                'Zohar Rabinovitch — Adventurer and challenge enthusiast; today I choose them gently and politely thank the ones left unchosen. Facilitating improvisation and Contact Improvisation since 1994. Dancing parts of myself and living parts of what I dance.',
              )}
            </p>
            <p>
              {tr(
                'האתגר שלי היום הוא להביא למפגש מיצוי — חליטה של מינימום הנחיות שתניע אצל הרוקדים תהליך משמעותי המאפשר התקדמות אישית מהמקום בו האדם נמצא.',
                'My challenge today is to bring a distillation to each encounter — an infusion of minimal prompts that sparks a meaningful process for dancers, enabling personal growth right from where each person stands.',
              )}
            </p>
            <p className="text-[#5C6B70]">
              {tr(
                'בוגר החוג לתנועה ב־JAMD, השתתף בהפקות מחול שונות, השתלם בטיפול בתנועה, מגע וגשטלט. כיום מלמד ומטפל בקליניקה פרטית, לצד עיסוק בהוראה ובטכנולוגיות למידה.',
                'Graduate of the Movement Department at JAMD, performed in various dance productions, and trained in movement therapy, touch work, and Gestalt. Today teaching and practicing in a private clinic alongside work in education and learning technologies.',
              )}
            </p>
          </div>

          <div className="space-y-1 text-xs text-[#5C6B70]">
            <p>
              {tr(
                'מוזמנים ליצור קשר דרך המשוב באפליקציה או ישירות למייל:',
                'You are welcome to reach out via the in-app feedback or directly by email:',
              )}
            </p>
            <p className="font-semibold text-[#264653]">
              {siteConfig.developerName} ·{' '}
              <a
                href={`mailto:${siteConfig.developerEmail}`}
                className="text-[#3B6978] underline decoration-[#3B6978]/40 underline-offset-2 hover:text-[#264653]"
              >
                {siteConfig.developerEmail}
              </a>
            </p>
            <p className="font-mono-tabular pt-1 text-[11px] text-[#7A868A]">
              {tr('גרסה', 'Version')} v{APP_VERSION} · {tr('עדכון אחרון', 'Last updated')}:{' '}
              {formatAppLastUpdated(getLanguageMeta(language).localeTag, 'long')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3.5 py-2 text-xs font-semibold text-[#222B2E]"
          >
            <Mail className="h-3.5 w-3.5 text-[#3B6978]" />
            <span>{tr('אודות', 'About')}</span>
          </button>
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2C525E]"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span>{tr('משוב משתמש', 'Feedback')}</span>
          </button>
        </div>
      </MinimalDisclosureBox>

      <div
        className={`sticky bottom-16 z-20 mt-4 flex justify-end rounded-full border border-[#3B6978]/15 bg-[#FCFBF8]/92 px-3.5 py-2.5 shadow-sm backdrop-blur-md transition-all duration-300 lg:bottom-4 ${
          anySectionOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap transition-colors"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
        </button>
      </div>
    </div>
  );
};
