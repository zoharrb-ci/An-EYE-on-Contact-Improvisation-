export type AppLanguageCode =
  | 'he'
  | 'en'
  | 'it'
  | 'de'
  | 'es'
  | 'uk'
  | 'pt'
  | 'ru'
  | 'ko'
  | 'ja';

export interface LanguageMeta {
  code: AppLanguageCode;
  displayLabel: string;
  englishName: string;
  nativeCountry: string;
  toggleBadge: string;
  flagEmoji: string;
  dir: 'rtl' | 'ltr';
  localeTag: string;
  israelOnlyByDefault: boolean;
}

export interface DeviceLocalityInfo {
  languageCode: string;
  countryCode: string;
  timeZoneId: string;
  localeTag: string;
  isIsraelDeviceLocality: boolean;
  source: 'browser' | 'server_header' | 'override';
}

export const MASTER_MATRIX_APP_URL =
  'https://ai.studio/apps/137732ad-fa39-499d-b6ef-9dfc01eaf107';
export const MASTER_MATRIX_FULLSCREEN_URL =
  'https://ai.studio/apps/137732ad-fa39-499d-b6ef-9dfc01eaf107?fullscreenApplet=true';
export const SOMATIC_MATRIX_FULLSCREEN_URL =
  'https://ai.studio/apps/d04bb6c7-f4ea-4625-acaf-4175b48f78bd?fullscreenApplet=true';

export type ReflectionAxisId =
  | 'mechanics'
  | 'perception'
  | 'behavior'
  | 'ethics';

export type LegacySomaticAxisType =
  | 'emotion'
  | 'ATTUNEMENT'
  | 'WEIGHT_SHARING'
  | 'BOUNDARIES'
  | 'FALLING_MOMENTUM'
  | 'GROUNDING'
  | 'TACTILE_ATTENTION';

export type SomaticAxisType = ReflectionAxisId | LegacySomaticAxisType;

export type AxisRegulationState = 'under' | 'flow' | 'over';

export type AxisBalances = Record<ReflectionAxisId, number>; // -5 .. +5 (0 = Flow)

export type MatrixConceptTier = 'intro' | 'expansion' | 'research';

export interface FlaggedParameter {
  paramId: string;
  state: AxisRegulationState;
  value?: number; // -5 .. +5 parameter slider value
}

export type LocalizedText = {
  he: string;
  en: string;
} & Partial<Record<AppLanguageCode, string>>;

export interface MatrixParameterTranslation {
  title?: string;
  under?: string;
  flow?: string;
  over?: string;
  detailedExplanation?: string;
  reflectionPrompt?: string;
}

export interface MatrixAxisTranslation {
  letter?: string;
  title?: string;
  shortLabel?: string;
  description?: string;
}

export interface MatrixSetTranslation {
  name?: string;
  description?: string;
}

export type GuidedScoreId =
  | 'small_dance'
  | 'sensory_tuning'
  | 'two_rivers'
  | 'keluf'
  | 'lma_resiliency'
  | 'clinic_1on1';

export interface GuidedScoreStep {
  titleHe: string;
  titleEn: string;
  durationSec: number;
  instructionHe: string;
  instructionEn: string;
  cuePromptHe?: string;
  cuePromptEn?: string;
}

export interface GuidedScoreConfig {
  id: GuidedScoreId;
  titleHe: string;
  titleEn: string;
  subtitleHe: string;
  subtitleEn: string;
  authorHe: string;
  authorEn: string;
  accentColor: string;
  axisId: ReflectionAxisId;
  hasBreathingGuide?: boolean;
  isTwoRiversInteractive?: boolean;
  isClinic20Min?: boolean;
  steps: GuidedScoreStep[];
}

export type MatrixSlotId = 'mechanics' | 'somatic' | 'relational' | 'creative';

export interface MatrixSetThresholds {
  tier1Max: number;
  tier2Max: number;
  tier3Max: number;
}

export interface MatrixParameter {
  id: string;
  axisId: ReflectionAxisId;
  slotId?: MatrixSlotId;
  index: number; // 1..N
  order?: number; // 1..N in active set projection
  recommendedOrder?: number;
  originalIndex?: number;
  tier?: MatrixConceptTier;
  tierLevel?: 1 | 2 | 3;
  title: LocalizedText;
  underDesc: LocalizedText;
  flowDesc: LocalizedText;
  overDesc: LocalizedText;
  reflectionPrompt: LocalizedText;
  detailedExplanation?: LocalizedText;
  sourceReference?: string;
  notes?: string;
  isModified?: boolean;
  suggestedScoreId?: GuidedScoreId;
}

export interface RawSchemaMatrixParameter {
  id: string;
  axisId?: string;
  order?: number;
  index?: number;
  recommendedOrder?: number;
  originalIndex?: number;
  titleHe?: string;
  titleEn?: string;
  title?: LocalizedText | string;
  under?: string | LocalizedText;
  flow?: string | LocalizedText;
  over?: string | LocalizedText;
  underEn?: string;
  flowEn?: string;
  overEn?: string;
  underDesc?: LocalizedText | string;
  flowDesc?: LocalizedText | string;
  overDesc?: LocalizedText | string;
  detailedExplanation?: string | LocalizedText;
  detailedExplanationEn?: string;
  reflectionPrompt?: LocalizedText | string;
  sourceReference?: string;
  notes?: string;
  isModified?: boolean;
  suggestedScoreId?: GuidedScoreId;
  translations?: Partial<Record<AppLanguageCode, MatrixParameterTranslation>>;
  [key: string]: unknown;
}

export interface MatrixSetAxisConfig {
  id: MatrixSlotId | ReflectionAxisId | string;
  letterHe?: string;
  letterEn?: string;
  letter?: LocalizedText | string;
  titleHe?: string;
  titleEn?: string;
  title?: LocalizedText | string;
  shortLabelHe?: string;
  shortLabelEn?: string;
  description?: string | LocalizedText;
  descriptionHe?: string;
  descriptionEn?: string;
  parameterIds?: string[];
  parameters?: RawSchemaMatrixParameter[];
  translations?: Partial<Record<AppLanguageCode, MatrixAxisTranslation>>;
  [key: string]: unknown;
}

export interface MatrixSet {
  id: string;
  nameHe: string;
  nameEn: string;
  name?: LocalizedText | string;
  descriptionHe?: string;
  descriptionEn?: string;
  description?: LocalizedText | string;
  isSystemDefault?: boolean;
  isDefault?: boolean;
  tier1Max?: number;
  tier2Max?: number;
  tier3Max?: number;
  thresholds?: Partial<MatrixSetThresholds>;
  axes: MatrixSetAxisConfig[];
  translations?: Partial<Record<AppLanguageCode, MatrixSetTranslation>>;
  availableLanguages?: AppLanguageCode[];
  [key: string]: unknown;
}

export interface MatrixDataBundle {
  schemaVersion?: number;
  versionNumber?: number;
  summary?: string;
  updatedAt?: unknown;
  defaultSetId?: string;
  tier1Max?: number;
  tier2Max?: number;
  tier3Max?: number;
  thresholds?: Partial<MatrixSetThresholds>;
  sets?: MatrixSet[];
  unifiedParameters?: RawSchemaMatrixParameter[];
  parameters?: RawSchemaMatrixParameter[];
  axes?: MatrixSetAxisConfig[];
  availableLanguages?: AppLanguageCode[];
}

export interface ResolvedMatrixAxis {
  slotId: MatrixSlotId;
  type: ReflectionAxisId;
  letterHe: string;
  letterEn: string;
  letter: LocalizedText;
  titleHe: string;
  titleEn: string;
  title: LocalizedText;
  shortLabelHe: string;
  shortLabelEn: string;
  shortLabel: LocalizedText;
  subtitleHe: string;
  subtitleEn: string;
  subtitle: LocalizedText;
  underLabelHe: string;
  underLabelEn: string;
  underLabel: LocalizedText;
  flowLabelHe: string;
  flowLabelEn: string;
  flowLabel: LocalizedText;
  overLabelHe: string;
  overLabelEn: string;
  overLabel: LocalizedText;
  accentColor: string;
  borderColor: string;
  bgColor: string;
  badgeColor: string;
  slotColor: string;
  guideTopicId: SomaticGuideTopicId;
  parameterIds: string[];
}

export interface ResolvedMatrixSet {
  id: string;
  nameHe: string;
  nameEn: string;
  name: LocalizedText;
  descriptionHe: string;
  descriptionEn: string;
  description: LocalizedText;
  isSystemDefault: boolean;
  isDefault: boolean;
  thresholds: MatrixSetThresholds;
  axes: ResolvedMatrixAxis[];
  availableLanguages: AppLanguageCode[];
}

export interface ResolvedMatrixBundle {
  schemaVersion: 1 | 2;
  versionNumber: number;
  summary: string;
  defaultSetId: string;
  sets: ResolvedMatrixSet[];
  unifiedPool: Record<string, MatrixParameter>;
  unifiedList: MatrixParameter[];
  availableLanguages: AppLanguageCode[];
  source: 'builtin' | 'firestore' | 'json_file';
}

export interface CuratedParameterNote {
  paramId: string;
  highlighted: boolean;
  noteHe: string;
  noteEn: string;
  authorEmail?: string;
}

export type HereAndNowTone = 'calm' | 'curious' | 'tender' | 'energized' | 'grounded';
export type IntentionHorizon = 'today' | 'this_week' | 'next_jams' | 'open';

export interface SupportMoment {
  id: string;
  text: string;
  dateStr: string;
}

export interface PersonalJourney {
  curiosityIds: string[];
  statement: string;
  horizon: IntentionHorizon;
  supportNeeds: string[];
  hereAndNowTone: HereAndNowTone;
  hereAndNowNote: string;
  supportMoments: SupportMoment[];
}

export interface CuriosityCard {
  id: string;
  titleHe: string;
  titleEn: string;
  inviteHe: string;
  inviteEn: string;
  sampleIntentionHe: string;
  sampleIntentionEn: string;
  axisType: ReflectionAxisId;
  accentColor: string;
}

export type RecordViewMode = 'cards' | 'timeline' | 'categorized' | 'compact';
export type ConversationViewMode = 'chat' | 'accordion' | 'insights' | 'flashcards';
export type AppNavTab =
  | 'home'
  | 'reflection'
  | 'records'
  | 'inquiries'
  | 'progress'
  | 'profile'
  | 'manager';

export type StorageMode = 'local' | 'cloud';

export interface MovementRecord {
  id: string;
  title: string;
  dateStr: string;
  jamOrWorkshop: string;
  partner: string;
  durationMinutes: number;
  pillarCategory: string;
  contactPoints: string[];
  // Legacy numeric 1..10 axes retained for backward compatibility & radar fallback
  weightSharingLevel: number;
  attunementLevel: number;
  boundaryClarityLevel: number;
  fallingMomentumLevel: number;
  groundingLevel: number;
  tactileAttentionLevel: number;
  // v2.0 tri-polar Under (-5) <-> Flow (0) <-> Over (+5) fields
  reflectionMode?: 'quick' | 'deep';
  axisBalances?: AxisBalances;
  flaggedParameters?: FlaggedParameter[];
  twoRiversState: string;
  kelufState?: string;
  reflectionNotes: string;
  keyTakeaway: string;
  somaticSensations: string[];
  intentionCheckIn?: string;
  timestampMs: number;
}

export interface SomaticRecommendation {
  id: string;
  shortTitle: string;
  shortTitleEn: string;
  subtitleTag: string;
  subtitleTagEn: string;
  axisType: SomaticAxisType;
  summaryPreview: string;
  fullExplanation: string;
  fullExplanationEn: string;
  practicalSteps: string[];
  practicalStepsEn: string[];
  quoteText: string;
  quoteTextEn: string;
  quoteAuthor: string;
  quoteAuthorEn: string;
  hasInteractivePractice?: boolean;
  scoreId?: GuidedScoreId;
  isCurated?: boolean;
  sourceType?: 'manual' | 'text_upload' | 'google_doc' | 'notebooklm';
  sourceTitle?: string;
  authorEmail?: string;
  relatedParameterIds?: string[];
  translations?: Partial<
    Record<
      AppLanguageCode,
      {
        shortTitle?: string;
        subtitleTag?: string;
        summaryPreview?: string;
        fullExplanation?: string;
        practicalSteps?: string[];
        quoteText?: string;
        quoteAuthor?: string;
      }
    >
  >;
}

export interface InquiryMessage {
  id: string;
  senderName: string;
  isGuide: boolean;
  text: string;
  timeStr: string;
  contextTip?: string;
}

export interface ConversationInquiry {
  id: string;
  title: string;
  titleEn?: string;
  category: string;
  categoryEn?: string;
  subtitle: string;
  subtitleEn?: string;
  dateStr: string;
  messages: InquiryMessage[];
  summaryInsights: string[];
  summaryInsightsEn?: string[];
  relatedStudyQuestion: string;
  relatedStudyQuestionEn?: string;
  somaticPrinciple: string;
  somaticPrincipleEn?: string;
  authorReference: string;
  isCurated?: boolean;
  sourceType?: 'manual' | 'text_upload' | 'google_doc' | 'notebooklm';
  sourceTitle?: string;
  authorEmail?: string;
  relatedParameterIds?: string[];
  translations?: Partial<
    Record<
      AppLanguageCode,
      {
        title?: string;
        category?: string;
        subtitle?: string;
        relatedStudyQuestion?: string;
        somaticPrinciple?: string;
        summaryInsights?: string[];
        initialGuidePrompt?: string;
      }
    >
  >;
}

export interface DancerProfile {
  name: string;
  levelTitle: string;
  bio: string;
  yearsDanced: number;
  primaryRole: string;
  touchPreference: string;
  activeIntentions: string[];
  totalJamHours: number;
  currentStreakWeeks: number;
  completedInquiriesCount: number;
  savedRecordsCount: number;
  selectedSetId?: string | null;
  personalJourney?: PersonalJourney;
}

export interface ProgressMilestone {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  isUnlocked: boolean;
  unlockedDate?: string;
  unlockedDateEn?: string;
  category: string;
  categoryEn: string;
}

export interface DaySessionData {
  dayLabel: string;
  dayLabelEn: string;
  hours: number;
  depthRating: number; // 1..5
}

export interface RecurringParameterTrend {
  param: MatrixParameter;
  count: number;
  dominantState: AxisRegulationState;
}

export interface SomaticProgress {
  attunementScore: number; // 0..100
  weightShareScore: number;
  boundaryScore: number;
  fallingMomentumScore: number;
  groundingScore: number;
  nonVerbalScore: number;
  overallIndex: number;
  axisBalances: AxisBalances;
  topRecurringParameters: RecurringParameterTrend[];
  levelTitle: string;
  levelTitleEn: string;
  nextLevelTitle: string;
  nextLevelTitleEn: string;
  levelProgressPct: number;
  textualNarrative: string;
  textualNarrativeEn: string;
  weeklySessions: DaySessionData[];
  milestones: ProgressMilestone[];
}

export type SomaticGuideTopicId =
  | 'AXIS_MECHANICS'
  | 'AXIS_PERCEPTION'
  | 'AXIS_BEHAVIOR'
  | 'AXIS_EMOTION'
  | 'AXIS_ETHICS'
  | 'AXIS_ATTUNEMENT'
  | 'AXIS_WEIGHT_SHARING'
  | 'AXIS_BOUNDARIES'
  | 'AXIS_FALLING_MOMENTUM'
  | 'AXIS_GROUNDING'
  | 'AXIS_TACTILE_ATTENTION'
  | 'PARAM_LIVE_RADAR'
  | 'PARAM_TWO_RIVERS'
  | 'PARAM_KELUF'
  | 'PARAM_CONTACT_POINTS'
  | 'PARAM_REFLECTION_NOTES'
  | 'SCORE_SMALL_DANCE'
  | 'SCORE_SENSORY_TUNING'
  | 'SCORE_TWO_RIVERS'
  | 'SCORE_KELUF'
  | 'SCORE_LMA_RESILIENCY'
  | 'SCORE_CLINIC_1ON1'
  | 'GUIDE_APP_OVERVIEW'
  | 'GUIDE_STRUCTURE_MAP'
  | 'GUIDE_TRACKING_TYPES'
  | 'GUIDE_CARDS_SUGGESTIONS'
  | 'GUIDE_MANAGER_WORKFLOW'
  | 'GUIDE_HOME_DASHBOARD'
  | 'GUIDE_HOME_RECOMMENDATIONS'
  | 'GUIDE_RECORDS_MODES'
  | 'GUIDE_INQUIRIES_MODES'
  | 'GUIDE_PROGRESS_RADAR'
  | 'GUIDE_PROGRESS_WEEKLY'
  | 'GUIDE_PROFILE_INTENTIONS'
  | 'GUIDE_ABOUT_APP';

export type GuideSectionKey =
  | 'philosophy'
  | 'axes_matrix'
  | 'scores'
  | 'manager';

export type GuideQuickActionTarget =
  | AppNavTab
  | 'score'
  | 'small_dance'
  | 'open_practice'
  | 'onboarding_guide'
  | 'storage'
  | 'feedback'
  | 'about';

export interface GuideQuickAction {
  labelHe: string;
  labelEn: string;
  target: GuideQuickActionTarget;
  accentColor?: string;
  sampleRecommendationId?: string;
  scoreId?: GuidedScoreId;
  reflectionMode?: 'quick' | 'deep';
}

export interface RatingLevelGuide {
  range: string;
  labelHe: string;
  labelEn: string;
  descriptionHe: string;
  descriptionEn: string;
  color: string;
}

export interface SomaticGuideTopic {
  id: SomaticGuideTopicId;
  guideSection?: GuideSectionKey;
  titleHe: string;
  titleEn: string;
  subtitleHe: string;
  subtitleEn: string;
  axisType?: SomaticAxisType;
  goalHe?: string;
  goalEn?: string;
  mechanismHe?: string;
  mechanismEn?: string;
  explanationHe: string;
  explanationEn: string;
  ratingLevels: RatingLevelGuide[];
  practicalTipsHe: string[];
  practicalTipsEn: string[];
  reflectionQuestionHe?: string;
  reflectionQuestionEn?: string;
  quickActions?: GuideQuickAction[];
  isCurated?: boolean;
  sourceType?: 'manual' | 'text_upload' | 'google_doc' | 'notebooklm';
  authorEmail?: string;
  translations?: Partial<
    Record<
      AppLanguageCode,
      {
        title?: string;
        subtitle?: string;
        goal?: string;
        mechanism?: string;
        explanation?: string;
        practicalTips?: string[];
        reflectionQuestion?: string;
      }
    >
  >;
}

export interface ManagerPrivileges {
  editRecommendationsAndGuides: boolean;
  editInquiriesAndFlashcards: boolean;
  importTextAndNotebookLM: boolean;
}

export interface ManagerAccount {
  email: string;
  displayName: string;
  role: 'manager' | 'super_manager';
  active: boolean;
  privileges: ManagerPrivileges;
  addedBy: string;
  isRoot?: boolean;
}

export interface GoogleDocFileSummary {
  id: string;
  name: string;
  modifiedTime?: string;
}

export interface SiteContentConfig {
  id: string;
  brandName: string;
  brandTaglineHe: string;
  brandTaglineEn: string;
  homeKickerHe: string;
  homeKickerEn: string;
  homeTitleHe: string;
  homeTitleEn: string;
  homeSubtitleHe: string;
  homeSubtitleEn: string;
  practiceSectionTitleHe: string;
  practiceSectionTitleEn: string;
  aboutTitleHe: string;
  aboutTitleEn: string;
  aboutDescriptionHe: string;
  aboutDescriptionEn: string;
  aboutPhilosophyHe: string;
  aboutPhilosophyEn: string;
  developerName: string;
  developerRoleHe: string;
  developerRoleEn: string;
  developerEmail: string;
  developerWebsite: string;
  authorEmail?: string;
}

export type FeedbackCategory = 'idea' | 'bug' | 'content' | 'general';
export type FeedbackStatus = 'new' | 'reviewed' | 'resolved';

export interface UserFeedback {
  id: string;
  uid: string;
  senderName: string;
  senderEmail: string;
  category: FeedbackCategory;
  message: string;
  rating: number; // 0 (unrated) or 1..5
  pageContext: string;
  status: FeedbackStatus;
  managerNote: string;
  createdAtMs: number;
}
