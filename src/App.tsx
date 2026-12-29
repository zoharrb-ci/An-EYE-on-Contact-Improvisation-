import React, { useEffect } from 'react';
import {
  BookOpen,
  Cloud,
  Compass,
  Eye,
  EyeOff,
  HeartHandshake,
  Home,
  Info,
  Layers,
  MessageSquare,
  MessageSquarePlus,
  PlusCircle,
  Shield,
  User,
  X,
} from 'lucide-react';
import { ContactWaysProvider, useContactWays } from './context/ContactWaysContext';
import { BrandLogo, BRAND_LOGO_URL } from './components/BrandLogo';
import { AppNavTab } from './types/contactWays';
import { getLanguageMeta } from './i18n/languages';
import { APP_VERSION, formatAppLastUpdated } from './utils/appVersion';
import { HomeView } from './views/HomeView';
import { NewReflectionView } from './views/NewReflectionView';
import { RecordsView } from './views/RecordsView';
import { InquiriesView } from './views/InquiriesView';
import { ProgressView } from './views/ProgressView';
import { ProfileView } from './views/ProfileView';
import { ManagerStudioView } from './views/ManagerStudioView';
import { LanguageSearchModal } from './components/LanguageSearchModal';
import { StorageExplainerModal } from './components/StorageExplainerModal';
import { SmallDanceMeditationDialog } from './components/SmallDanceMeditationDialog';
import { RecommendationDetailModal } from './components/RecommendationDetailModal';
import { SomaticInfoGuideModal } from './components/SomaticInfoGuideModal';
import { RecordDetailModal } from './components/RecordDetailModal';
import { UserFeedbackModal } from './components/UserFeedbackModal';
import { AboutContactModal } from './components/AboutContactModal';
import { InfoBubbleButton } from './components/InfoBubbleButton';
import { AppOnboardingGuideModal } from './components/AppOnboardingGuideModal';
import { ArchiveAppConnectionModal } from './components/ArchiveAppConnectionModal';

const AppShell: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    isActiveManager,
    isSuperManager,
    storageMode,
    setStorageExplainerOpen,
    language,
    setLanguageSearchOpen,
    openGuideTopic,
    selectedRecord,
    setSelectedRecord,
    deleteRecord,
    siteConfig,
    setFeedbackOpen,
    setAboutOpen,
    simulatedGuestMode,
    setSimulatedGuestMode,
    rawIsActiveManager,
    activeMatrixSet,
    openProfileSetSelector,
    matrixSetToast,
    dismissMatrixSetToast,
    tr,
    pickText,
  } = useContactWays();

  const langMeta = getLanguageMeta(language);
  const lastUpdatedCompact = formatAppLastUpdated(langMeta.localeTag, 'compact');
  const lastUpdatedLong = formatAppLastUpdated(langMeta.localeTag, 'long');

  const navItems: Array<{
    id: AppNavTab;
    labelHe: string;
    labelEn: string;
    headingColor: string;
    Icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'home', labelHe: 'ראשי', labelEn: 'Home', headingColor: '#264653', Icon: Home },
    { id: 'reflection', labelHe: '+תעוד', labelEn: '+Log', headingColor: '#3B6978', Icon: PlusCircle },
    { id: 'records', labelHe: 'יומן תנועה', labelEn: 'Records', headingColor: '#2D6A8F', Icon: BookOpen },
    { id: 'inquiries', labelHe: 'חקר', labelEn: 'Inquiries', headingColor: '#B07C34', Icon: MessageSquare },
    { id: 'progress', labelHe: 'כאן ועכשיו', labelEn: 'Here & Now', headingColor: '#3B6978', Icon: Compass },
    { id: 'profile', labelHe: 'פרופיל', labelEn: 'Profile', headingColor: '#264653', Icon: User },
  ];

  if (isActiveManager) {
    navItems.push({
      id: 'manager',
      labelHe: isSuperManager ? 'סופר-מנהל' : 'סטודיו מנהל',
      labelEn: 'Manager Studio',
      headingColor: '#264653',
      Icon: Shield,
    });
  }

  const activeNav = navItems.find((n) => n.id === activeTab) || navItems[0];
  const isHomeTab = activeTab === 'home';

  useEffect(() => {
    let iconLink = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!iconLink) {
      iconLink = document.createElement('link');
      iconLink.rel = 'icon';
      document.head.appendChild(iconLink);
    }
    iconLink.href = BRAND_LOGO_URL;
  }, []);

  return (
    <div className="ci-paper-canvas min-h-dvh overflow-x-hidden text-[#222B2E]">
      {/* Desktop Sidebar Rail + Main Content */}
      <div className="mx-auto flex min-h-dvh max-w-[1440px]">
        {/* Persistent Desktop Sidebar (240px) */}
        <aside className="hidden w-60 shrink-0 flex-col justify-between border-e border-[#3B6978]/12 bg-[#FCFBF8]/95 p-5 lg:flex">
          <div>
            <div className="flex items-center gap-3 px-2 py-1">
              <BrandLogo alt="EYE-on-CI Logo" className="h-11 w-11 shrink-0 object-contain" />
              <div>
                <div className="font-display text-base font-extrabold tracking-tight text-[#264653]">
                  {siteConfig.brandName}
                </div>
                <div className="text-[11px] font-medium text-[#5C6B70]">
                  {tr(siteConfig.brandTaglineHe, siteConfig.brandTaglineEn || siteConfig.brandTaglineHe)}
                </div>
                <button
                  type="button"
                  onClick={() => setAboutOpen(true)}
                  title={`${tr('גרסה', 'Version')} ${APP_VERSION} · ${tr('עדכון אחרון', 'Last updated')}: ${lastUpdatedLong}`}
                  className="font-mono-tabular mt-0.5 block text-start text-[10px] font-medium text-[#7A868A] hover:text-[#3B6978] transition-colors"
                >
                  v{APP_VERSION} · {tr('עדכון', 'Updated')} {lastUpdatedCompact}
                </button>
              </div>
            </div>

            <nav className="mt-6 space-y-1.5">
              {navItems.map(({ id, labelHe, labelEn, Icon }) => {
                const active = activeTab === id;
                const isReflectionBtn = id === 'reflection';
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                      isReflectionBtn
                        ? active
                          ? 'bg-[#2C525E] text-white shadow-sm shadow-[#3B6978]/25 ring-2 ring-[#3B6978]/25'
                          : 'bg-[#3B6978] text-white shadow-xs shadow-[#3B6978]/15 hover:bg-[#2C525E]'
                        : active
                          ? 'bg-[#F7EFE1] text-[#264653] ring-1 ring-[#D8A458]/35'
                          : 'text-[#5C6B70] hover:bg-[#EBF1F3]/70 hover:text-[#264653]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isReflectionBtn
                          ? 'text-white'
                          : active
                            ? 'text-[#B07C34]'
                            : 'text-[#5C6B70]'
                      }`}
                    />
                    <span>{tr(labelHe, labelEn)}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2.5 border-t border-[#3B6978]/12 pt-4">
            <button
              type="button"
              onClick={openProfileSetSelector}
              className="flex w-full items-center justify-between gap-2 rounded-2xl border border-[#3B6978]/15 bg-[#EBF1F3]/70 px-3 py-2 text-start text-[11px] font-semibold text-[#264653] hover:bg-[#D8E4E8]/80 transition-colors"
              title={tr('לחץ להחלפת סט הצירים והפרמטרים בפרופיל', 'Click to switch Axis & Parameter Set in Profile')}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#3B6978]" />
                <span className="truncate">{pickText(activeMatrixSet.name)}</span>
              </span>
              <span className="shrink-0 text-[10px] font-bold text-[#3B6978]">
                {tr('החלף', 'Switch')}
              </span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-[#3B6978]/15 bg-white/80 px-2.5 py-2 text-xs font-medium text-[#5C6B70] hover:bg-[#EBF1F3]/70 hover:text-[#264653] whitespace-nowrap"
              >
                <HeartHandshake className="h-3.5 w-3.5 text-[#3B6978]" />
                <span>{tr('אודות וקשר', 'About')}</span>
              </button>
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-[#3B6978]/15 bg-white/80 px-2.5 py-2 text-xs font-medium text-[#5C6B70] hover:bg-[#F7EFE1]/80 hover:text-[#264653] whitespace-nowrap"
              >
                <MessageSquarePlus className="h-3.5 w-3.5 text-[#B07C34]" />
                <span>{tr('משוב', 'Feedback')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStorageExplainerOpen(true)}
              aria-label={tr('אחסון מקומי וענן', 'Cloud & Local Storage')}
              title={tr('אחסון מקומי וענן', 'Cloud & Local Storage')}
              className="relative flex w-full items-center justify-center gap-2 rounded-2xl border border-[#3B6978]/15 bg-white/80 px-3 py-2 text-xs font-medium text-[#5C6B70] hover:bg-[#EBF1F3]/70 hover:text-[#264653]"
            >
              <Cloud
                className={`h-3.5 w-3.5 shrink-0 ${
                  storageMode === 'cloud' ? 'text-[#3B6978]' : 'text-[#5C6B70]'
                }`}
              />
              <span>{tr('אחסון מקומי וענן', 'Cloud & Local Storage')}</span>
              {storageMode === 'cloud' && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B6978]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="w-full text-start text-[10px] leading-snug text-[#7A868A] hover:text-[#3B6978] transition-colors"
              title={tr('צפה בתנאי הרישיון וזכויות היוצרים', 'View license and copyright terms')}
            >
              {tr(
                '© זכויות יוצרים (CC BY-NC-ND) · ניתן לשתף · ללא מסחור · ללא שינוי ונגזרות',
                '© Copyright (CC BY-NC-ND) · Shareable · Non-Commercial · No Derivatives',
              )}
            </button>
          </div>
        </aside>

        {/* Main Viewport Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile-Friendly Top Header: Serene on Home (title + info icon only), compact tools on sub-pages */}
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-[#3B6978]/12 bg-[#FCFBF8]/92 px-4 backdrop-blur-md sm:h-16 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              {!isHomeTab && (
                <div className="flex shrink-0 items-center lg:hidden">
                  <BrandLogo alt="EYE-on-CI" className="h-8 w-8 object-contain" />
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="font-display truncate text-base font-bold sm:text-lg"
                    style={{ color: activeNav.headingColor }}
                  >
                    {tr(activeNav.labelHe, activeNav.labelEn)}
                  </span>
                  {!isHomeTab && (
                    <>
                      <span className="hidden text-xs text-[#3B6978]/30 sm:inline" aria-hidden="true">
                        ·
                      </span>
                      <span className="hidden truncate text-xs font-medium text-[#5C6B70] sm:inline">
                        {tr(
                          siteConfig.brandTaglineHe,
                          siteConfig.brandTaglineEn || siteConfig.brandTaglineHe,
                        )}
                      </span>
                    </>
                  )}
                </div>
                {!isHomeTab && (
                  <div className="flex items-center gap-1.5 truncate text-[10px] font-medium text-[#5C6B70]">
                    <span className="truncate sm:hidden">{siteConfig.brandName}</span>
                    <span className="text-[#3B6978]/30 sm:hidden" aria-hidden="true">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => setAboutOpen(true)}
                      title={`${tr('גרסה', 'Version')} ${APP_VERSION} · ${tr('עדכון אחרון', 'Last updated')}: ${lastUpdatedLong}`}
                      className="font-mono-tabular shrink-0 text-[10px] font-medium text-[#7A868A] hover:text-[#3B6978] transition-colors"
                    >
                      v{APP_VERSION} · {tr('עדכון', 'Updated')} {lastUpdatedCompact}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {!isHomeTab && (
                <>
                  {/* User Feedback Icon Button */}
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(true)}
                    aria-label={tr('שלח משוב משתמש', 'Send User Feedback')}
                    title={tr('שלח משוב משתמש', 'Send User Feedback')}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-white/80 text-[#B07C34] hover:bg-[#F7EFE1]"
                  >
                    <MessageSquarePlus className="h-4 w-4" />
                  </button>

                  {/* Cloud Icon Button */}
                  <button
                    type="button"
                    onClick={() => setStorageExplainerOpen(true)}
                    aria-label={tr('אחסון מקומי וענן', 'Cloud & Local Storage')}
                    title={tr('אחסון מקומי וענן', 'Cloud & Local Storage')}
                    className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-white/80 text-[#5C6B70] hover:bg-[#EBF1F3]"
                  >
                    <Cloud
                      className={`h-4 w-4 ${
                        storageMode === 'cloud' ? 'text-[#3B6978]' : 'text-[#5C6B70]'
                      }`}
                    />
                    {storageMode === 'cloud' && (
                      <span className="absolute top-1 end-1 h-1.5 w-1.5 rounded-full bg-[#3B6978]" />
                    )}
                  </button>

                  {/* Language 2-Letter Shortcut Button (e.g. GB / IL) */}
                  <button
                    type="button"
                    onClick={() => setLanguageSearchOpen(true)}
                    aria-label={tr('בחירת שפה', 'Select Language')}
                    title={langMeta.displayLabel}
                    className="font-mono-tabular inline-flex h-8 items-center justify-center rounded-xl border border-[#3B6978]/15 bg-white/80 px-2.5 text-xs font-bold tracking-wider text-[#3B6978] hover:bg-[#EBF1F3]"
                  >
                    {langMeta.toggleBadge}
                  </button>

                  {/* Manager View Mode Toggle (Eye Icon) */}
                  {rawIsActiveManager && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = !simulatedGuestMode;
                        setSimulatedGuestMode(next);
                        if (next && activeTab === 'manager') {
                          setActiveTab('home');
                        }
                      }}
                      aria-label={
                        simulatedGuestMode
                          ? tr('חזור למצב מנהל מלא', 'Switch back to Manager Mode')
                          : tr('הצג כתצוגת אורח/תלמיד/מורה', 'View as Guest / Student / Teacher')
                      }
                      title={
                        simulatedGuestMode
                          ? tr('מצב נוכחי: תצוגת אורח/תלמיד. לחץ לחזרה למנהל', 'Current: Guest View. Click to switch to Manager Mode')
                          : tr('מצב נוכחי: מנהל. לחץ לצפייה כתצוגת אורח/תלמיד', 'Current: Manager Mode. Click to view as Guest / Student')
                      }
                      className={`flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
                        simulatedGuestMode
                          ? 'border-[#D8A458]/50 bg-[#F7EFE1] text-[#8A5F24]'
                          : 'border-[#3B6978]/25 bg-[#EBF1F3] text-[#264653] hover:bg-[#D8E4E8]'
                      }`}
                    >
                      {simulatedGuestMode ? (
                        <>
                          <EyeOff className="h-4 w-4 text-[#B07C34]" />
                          <span className="hidden sm:inline">
                            {tr('תצוגת אורח/תלמיד', 'Guest View')}
                          </span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 text-[#3B6978]" />
                          <span className="hidden sm:inline">
                            {tr('תצוגת מנהל', 'Manager View')}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </>
              )}

              {/* Guide Info Icon Button */}
              <InfoBubbleButton
                size="md"
                align="end"
                title={tr('EYE-on-CI — מלווה למידה דיגיטלי', 'EYE-on-CI — Digital Learning Companion')}
                description={tr(
                  'מלווה למידה דיגיטלי לקונטקט אימפרוביזציה: 4 צירים סומטיים (Under ↔ Flow ↔ Over), 120 מושגים מדורגים (היכרות, מתקדם, חקר) המקושרים למאגר הידע, ו-6 תרגולי Scores מונחים. לחץ לפתיחת המדריך (הקדמה קצרה · מדריך מהיר · אינדקס וחיפוש).',
                  'Digital learning companion for Contact Improvisation: 4 axes (Under ↔ Flow ↔ Over), 120 tiered concepts (Intro, Advanced, Research) linked to the Knowledge Base, and 6 guided Scores. Open the Guide Hub for Short Intro, Quick-Start, or Full Searchable Index.',
                )}
                onOpenFullGuide={() => openGuideTopic('GUIDE_APP_OVERVIEW')}
                fullGuideLabel={tr('לפתיח המדריך והאינדקס ←', 'Open Guide Hub & Index →')}
              />
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-3.5 pb-24 sm:p-6 lg:pb-8">
            {activeTab === 'home' && <HomeView />}
            {activeTab === 'reflection' && <NewReflectionView />}
            {activeTab === 'records' && <RecordsView />}
            {activeTab === 'inquiries' && <InquiriesView />}
            {activeTab === 'progress' && <ProgressView />}
            {activeTab === 'profile' && <ProfileView />}
            {activeTab === 'manager' && <ManagerStudioView />}

            <footer className="mt-10 border-t border-[#3B6978]/10 pt-4 text-center">
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="text-[11px] text-[#7A868A] hover:text-[#3B6978] hover:underline transition-colors"
              >
                {tr(
                  '© EYE-on-CI · תנאי רישיון (CC BY-NC-ND 4.0): זכויות יוצרים — ניתן לשתף, ללא מסחור וללא שינוי ונגזרות',
                  '© EYE-on-CI · License (CC BY-NC-ND 4.0): Copyright — Shareable, Non-Commercial, No Derivatives',
                )}
              </button>
            </footer>
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation — Watercolor Sketchbook Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[#3B6978]/10 bg-[#FCFBF8]/95 px-1.5 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        {navItems.slice(0, 6).map(({ id, labelHe, labelEn, Icon }) => {
          const active = activeTab === id;
          const isReflectionBtn = id === 'reflection';
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-all ${
                isReflectionBtn
                  ? `rounded-full px-3.5 py-1.5 text-white shadow-sm shadow-[#3B6978]/25 ${
                      active
                        ? 'bg-[#2C525E] ring-2 ring-[#3B6978]/30'
                        : 'bg-[#3B6978] hover:bg-[#2C525E]'
                    }`
                  : active
                    ? 'px-1.5 py-0.5 text-[#264653]'
                    : 'px-1.5 py-0.5 text-[#5C6B70]'
              }`}
            >
              {isReflectionBtn ? (
                <>
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate max-w-[54px]">{tr(labelHe, labelEn)}</span>
                </>
              ) : (
                <>
                  <span
                    className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                      active ? 'bg-[#D8A458]/25 text-[#264653]' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="truncate max-w-[54px]">{tr(labelHe, labelEn)}</span>
                </>
              )}
            </button>
          );
        })}
        {isActiveManager && (
          <button
            type="button"
            onClick={() => setActiveTab('manager')}
            className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium ${
              activeTab === 'manager' ? 'text-[#264653]' : 'text-[#5C6B70]'
            }`}
          >
            <span
              className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                activeTab === 'manager' ? 'bg-[#D8A458]/25 text-[#264653]' : 'bg-transparent'
              }`}
            >
              <Shield className="h-4 w-4" />
            </span>
            <span className="truncate max-w-[54px]">{tr('ניהול', 'Studio')}</span>
          </button>
        )}
      </nav>

      {/* Global Modals */}
      <LanguageSearchModal />
      <StorageExplainerModal />
      <SmallDanceMeditationDialog />
      <RecommendationDetailModal />
      <SomaticInfoGuideModal />
      <AppOnboardingGuideModal />
      <ArchiveAppConnectionModal />
      <UserFeedbackModal />
      <AboutContactModal />
      {selectedRecord && (
        <RecordDetailModal
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
          onDelete={deleteRecord}
        />
      )}

      {/* Gentle Matrix Set Fallback Toast */}
      {matrixSetToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 start-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-2.5 rounded-2xl border border-[#14B8A6] bg-[#042F2E] px-4 py-3 text-xs text-white shadow-lg lg:bottom-6"
        >
          <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
          <p className="flex-1 leading-relaxed">{matrixSetToast}</p>
          <button
            type="button"
            onClick={dismissMatrixSetToast}
            aria-label={tr('סגור הודעה', 'Dismiss notification')}
            className="rounded-lg p-1 text-white/75 hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ContactWaysProvider>
      <AppShell />
    </ContactWaysProvider>
  );
}
