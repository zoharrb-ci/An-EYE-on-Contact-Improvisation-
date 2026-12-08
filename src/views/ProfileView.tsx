import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Cloud,
  FileJson,
  Globe,
  Home,
  Layers,
  LogOut,
  Mail,
  MessageSquarePlus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useContactWays } from '../context/ContactWaysContext';
import { ConversationViewMode, MatrixDataBundle, RecordViewMode } from '../types/contactWays';
import { getLanguageMeta } from '../i18n/languages';
import { GoogleSignInButton } from '../components/StorageExplainerModal';
import { MinimalDisclosureBox } from '../components/MinimalDisclosureBox';
import { InfoBubbleButton } from '../components/InfoBubbleButton';

type ProfileSectionId = 'sets' | 'identity' | 'storage' | 'language' | 'preferences' | 'about';

export const ProfileView: React.FC = () => {
  const {
    dancerProfile,
    setActiveTab,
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
      const chosenName = chosen ? tr(chosen.nameHe, chosen.nameEn) : setId;
      setSetStatusMsg({
        type: 'ok',
        text: tr(
          `הסט "${chosenName}" הופעל ונשמר בפרופיל שלך. כל המסכים עודכנו מיידית.`,
          `Set "${chosenName}" is now active and saved to your profile. All views updated immediately.`,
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
              `נטען קובץ "${file.name}" בהצלחה (${result.setsCount} סטים · ${result.paramsCount} פרמטרים במאגר האחוד).`,
              `Loaded "${file.name}" successfully (${result.setsCount} sets · ${result.paramsCount} unified parameters).`,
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
    <div className="mx-auto max-w-3xl space-y-3 pb-24">
      <section
        className={`flex items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3.5 sm:px-5 ${
          anySectionOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="font-display truncate text-lg font-bold text-[#0C0A09] sm:text-xl">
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
          className="inline-flex max-w-[55%] items-center gap-1.5 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA] px-2.5 py-1.5 text-[11px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1]/70 transition-colors"
          title={tr('סט צירים ופרמטרים פעיל', 'Active Axis & Parameter Set')}
        >
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
          <span className="truncate">{tr(activeMatrixSet.nameHe, activeMatrixSet.nameEn)}</span>
        </button>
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
        accentColor="#0D9488"
        accentBgColor="#F0FDFA"
        accentBorderColor="#14B8A6"
        dimmed={anySectionOpen && openSection !== 'sets'}
      >
        <div className="space-y-4">
          {/* History preservation reassurance */}
          <div className="flex items-start gap-2.5 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA]/80 p-3 text-xs text-[#115E59]">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
            <p className="leading-relaxed">
              {tr(
                'מעבר בין סטים שומר במלואו על כל היסטוריית הלמידה, היומנים, הסימונים והרפלקציות הקודמות שלך — מכיוון שלכל פרמטר מזהה אחיד (parameter.id) הנשמר בין כל הסטים.',
                'Switching sets fully preserves all your previous learning history, journals, flagged parameters, and reflections — because every parameter shares a canonical ID across all sets.',
              )}
            </p>
          </div>

          {/* Active Data Source + Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3 py-2.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-2 text-[#57534E]">
              <span className="font-semibold text-[#1C1917]">
                {matrixBundle.source === 'json_file'
                  ? tr(`קובץ JSON מקומי: ${importedMatrixFileName || 'ייצוא'}`, `Local JSON: ${importedMatrixFileName || 'export'}`)
                  : matrixBundle.source === 'firestore'
                    ? tr('מסונכרן חי (Firestore matrices/eye_on_ci)', 'Live Sync (Firestore matrices/eye_on_ci)')
                    : tr('מאגר מובנה (ברירת מחדל)', 'Built-in Matrix Bundle')}
              </span>
              <span className="text-[#D6D3D1]">·</span>
              <span>
                {tr(
                  `${matrixSets.length} סטים · ${matrixBundle.unifiedList.length} פרמטרים במאגר האחוד · v${matrixBundle.versionNumber}`,
                  `${matrixSets.length} sets · ${matrixBundle.unifiedList.length} unified parameters · v${matrixBundle.versionNumber}`,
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
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E7E5E4] bg-white px-2 py-1 text-[11px] font-medium text-[#57534E] hover:text-red-600 transition-colors whitespace-nowrap"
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
                  className="inline-flex items-center gap-1 rounded-lg border border-[#14B8A6] bg-[#F0FDFA] px-2.5 py-1 text-[11px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1]/70 disabled:opacity-50 transition-colors whitespace-nowrap"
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
                      ? 'border-[#0D9488] bg-[#F0FDFA]/50 shadow-xs'
                      : 'cursor-pointer border-[#E7E5E4] bg-white hover:border-[#99F6E4] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="font-display text-sm font-bold text-[#0C0A09] sm:text-base">
                          {tr(setItem.nameHe, setItem.nameEn)}
                        </h3>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#0D9488] px-2 py-0.5 text-[10px] font-bold text-white">
                            <Check className="h-3 w-3" />
                            {tr('פעיל כעת', 'Active')}
                          </span>
                        )}
                        {isSystemDefault && (
                          <span className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold text-[#475569]">
                            {tr('ברירת מחדל', 'Default')}
                          </span>
                        )}
                      </div>
                      {(setItem.descriptionHe || setItem.descriptionEn) && (
                        <p className="text-xs leading-relaxed text-[#57534E]">
                          {tr(setItem.descriptionHe, setItem.descriptionEn)}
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
                        className="shrink-0 rounded-xl border border-[#0D9488] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#0D9488] hover:text-white transition-colors disabled:opacity-50"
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
                            {tr(ax.letterHe, ax.letterEn)}
                          </span>
                          <span
                            className="truncate font-semibold"
                            style={{ color: ax.slotColor }}
                            title={tr(ax.titleHe, ax.titleEn)}
                          >
                            {tr(ax.shortLabelHe, ax.shortLabelEn)}
                          </span>
                        </div>
                        <span className="font-mono-tabular shrink-0 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-[#44403C]">
                          {ax.parameterIds.length}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tier Quotas Summary */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E5E4]/80 pt-2.5 text-[11px] text-[#57534E]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#1C1917]">
                        {tr('מכסות 3 רמות לציר:', '3-Tier Quotas / Axis:')}
                      </span>
                      <span className="rounded-md bg-[#F0FDFA] px-1.5 py-0.5 font-medium text-[#0F766E]">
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
                      {tr(`סה״כ ${totalSetParams} פרמטרים`, `${totalSetParams} total params`)}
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
        accentColor="#0F766E"
        accentBgColor="#F0FDFA"
        accentBorderColor="#14B8A6"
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
                className="mt-1 w-full rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] px-3.5 py-2 text-sm text-[#1E293B]"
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
                className="mt-1 w-full rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] px-3.5 py-2 text-sm text-[#1E293B]"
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
              className="mt-1 w-full rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-3 text-sm text-[#1E293B]"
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
              className="mt-1 w-full rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] p-3 text-sm text-[#1E293B]"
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
              <div className="flex items-center justify-between rounded-xl border border-[#DCE8F5] bg-[#F0F7FF]/60 px-3 py-2 text-xs">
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
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={switchToLocalStorage}
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap ${
                    storageMode === 'local'
                      ? 'border-[#4EB8A6] bg-[#4EB8A6] text-white'
                      : 'border-[#DCE8F5] bg-white text-[#475569]'
                  }`}
                >
                  {tr('השתמש במקומי', 'Use Local')}
                </button>
                <button
                  type="button"
                  onClick={requestCloudStorageWithSignIn}
                  disabled={authBusy}
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap ${
                    storageMode === 'cloud'
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                      : 'border-[#DCE8F5] bg-white text-[#475569]'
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
          'בחירת שפת הממשק וכיוון התצוגה (עברית RTL או אנגלית LTR). השינוי חל מיד על כל המסכים והמדריכים.',
          'Select interface language and layout direction (Hebrew RTL or English LTR).',
        )}
        fullGuideLabel={tr('פתח בורר שפות ←', 'Open Language Selector →')}
        onInfoClick={() => setLanguageSearchOpen(true)}
        accentColor="#0369A1"
        accentBgColor="#F0F9FF"
        accentBorderColor="#0EA5E9"
        dimmed={anySectionOpen && openSection !== 'language'}
      >
        <p className="text-xs text-[#57534E]">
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
        accentColor="#B45309"
        accentBgColor="#FFFBEB"
        accentBorderColor="#F59E0B"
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
              className="mt-1 w-full rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] px-3 py-2 text-xs text-[#1E293B]"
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
              className="mt-1 w-full rounded-xl border border-[#DCE8F5] bg-[#FBFDFF] px-3 py-2 text-xs text-[#1E293B]"
            >
              <option value="chat">{tr('שיחה חיה', 'Chat')}</option>
              <option value="accordion">{tr('שאלות ותשובות', 'Q&A')}</option>
              <option value="insights">{tr('תובנות', 'Insights')}</option>
              <option value="flashcards">{tr('כרטיסייה', 'Flashcard')}</option>
            </select>
          </div>

          <div className="border-t border-[#DCE8F5] pt-3">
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
                  className="rounded-lg border border-[#DCE8F5] px-2.5 py-1 text-[#475569]"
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
        accentColor="#0F766E"
        accentBgColor="#F0FDFA"
        accentBorderColor="#14B8A6"
        dimmed={anySectionOpen && openSection !== 'about'}
      >
        <p className="text-xs text-[#57534E]">
          {siteConfig.developerName} · {siteConfig.developerEmail}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#F7FAF9] px-3.5 py-2 text-xs font-semibold text-[#1C1917]"
          >
            <Mail className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>{tr('אודות', 'About')}</span>
          </button>
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F766E]"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span>{tr('משוב משתמש', 'Feedback')}</span>
          </button>
        </div>
      </MinimalDisclosureBox>

      <div
        className={`sticky bottom-16 z-20 flex justify-end rounded-2xl border border-[#E7E5E4] bg-white/95 p-3 shadow-sm backdrop-blur-xs transition-all duration-300 lg:bottom-4 ${
          anySectionOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
        </button>
      </div>
    </div>
  );
};
