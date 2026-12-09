import {
  AppLanguageCode,
  AxisBalances,
  AxisRegulationState,
  ConversationInquiry,
  CuriosityCard,
  DancerProfile,
  DaySessionData,
  HereAndNowTone,
  IntentionHorizon,
  MovementRecord,
  PersonalJourney,
  ProgressMilestone,
  RecurringParameterTrend,
  ReflectionAxisId,
  SiteContentConfig,
  SomaticAxisType,
  SomaticGuideTopic,
  SomaticGuideTopicId,
  SomaticProgress,
  SomaticRecommendation,
} from '../types/contactWays';
import { trLang } from '../i18n/languages';
import { getMatrixParameterById } from './matrixData';

export interface SomaticAxisMeta {
  type: ReflectionAxisId;
  titleHe: string;
  titleEn: string;
  shortLabelHe: string;
  shortLabelEn: string;
  subtitleHe: string;
  subtitleEn: string;
  underLabelHe: string;
  underLabelEn: string;
  flowLabelHe: string;
  flowLabelEn: string;
  overLabelHe: string;
  overLabelEn: string;
  accentColor: string;
  borderColor: string;
  bgColor: string;
  badgeColor: string;
  guideTopicId: SomaticGuideTopicId;
}

export const SOMATIC_AXES: SomaticAxisMeta[] = [
  {
    type: 'mechanics',
    titleHe: 'ציר המכניקה והפיזיקה (Advanced Mechanics & Physics)',
    titleEn: 'Advanced Mechanics & Physics',
    shortLabelHe: 'מכניקה ופיזיקה',
    shortLabelEn: 'Mechanics & Physics',
    subtitleHe: 'מנתח את ההיענות לכוחות הפיזיקליים, לביו-מכניקה השלדית ולבינה הגופנית של הרקדן (30 מושגים)',
    subtitleEn: 'Physical forces, skeletal biomechanics, and embodied intelligence (30 concepts)',
    underLabelHe: 'החזקה עצמית / ניתוק מהקרקע',
    underLabelEn: 'Self-holding / Disconnected from earth',
    flowLabelHe: 'Flow · משקל רספונסיבי ונקודה מתגלגלת',
    flowLabelEn: 'Flow · Responsive weight & rolling contact',
    overLabelHe: 'קריסה / הפלת משקל / דחיפה כוחנית',
    overLabelEn: 'Collapse / Weight dumping / Pushing',
    accentColor: '#0F766E',
    borderColor: '#14B8A6',
    bgColor: '#F0FDFA',
    badgeColor: '#0D9488',
    guideTopicId: 'AXIS_MECHANICS',
  },
  {
    type: 'perception',
    titleHe: 'ציר המגע, התכווננות ותפיסה (Touch, Attunement & Perception)',
    titleEn: 'Touch, Attunement & Perception',
    shortLabelHe: 'מגע, התכווננות ותפיסה',
    shortLabelEn: 'Touch & Perception',
    subtitleHe: 'עוסק בטכניקות הפנימיות, ברשתות הקשב ובמגע כערוץ חווייתי וקוגניטיבי (30 מושגים)',
    subtitleEn: 'Internal techniques, attention networks, and touch as an experiential channel (30 concepts)',
    underLabelHe: 'מעטפת אטומה / פסיביות / קשב מפוזר',
    underLabelEn: 'Closed barrier / Passivity / Scattered focus',
    flowLabelHe: 'Flow · עור קשוב, הובלה-עקיבה ונוכחות',
    flowLabelEn: 'Flow · Sensitive skin, fluid pacing & presence',
    overLabelHe: 'קשב חודרני / הובלה רודנית / הצפה רגשית',
    overLabelEn: 'Intrusive focus / Rigid leading / Flooding',
    accentColor: '#0369A1',
    borderColor: '#0EA5E9',
    bgColor: '#F0F9FF',
    badgeColor: '#0284C7',
    guideTopicId: 'AXIS_PERCEPTION',
  },
  {
    type: 'behavior',
    titleHe: 'ציר הזמן, התפתחות ולמידה (Time, Evolution & Behavioral Learning)',
    titleEn: 'Time, Evolution & Behavioral Learning',
    shortLabelHe: 'זמן, התפתחות ולמידה',
    shortLabelEn: 'Time & Learning',
    subtitleHe: 'מנתח את מבנה התהליך הפדגוגי, למידה אוטונומית (Heutagogy) והתפתחות במעגל החיים (30 מושגים)',
    subtitleEn: 'Pedagogical process, autonomous learning (Heutagogy), and lifecycle evolution (30 concepts)',
    underLabelHe: 'המתנה פסיבית / קיבעון / שחזור אוטומטי',
    underLabelEn: 'Passive waiting / Habitual autopilot',
    flowLabelHe: 'Flow · שאלת מחקר, אמנות ההמתנה ואינטגרציה',
    flowLabelEn: 'Flow · Physical inquiry, art of waiting & integration',
    overLabelHe: 'דחיפות תנועתית / פחד משקט / ניתוח-יתר',
    overLabelEn: 'Movement urgency / Fear of stillness / Over-analysis',
    accentColor: '#B45309',
    borderColor: '#F59E0B',
    bgColor: '#FFFBEB',
    badgeColor: '#D97706',
    guideTopicId: 'AXIS_BEHAVIOR',
  },
  {
    type: 'ethics',
    titleHe: 'ציר האתיקה, גבולות, רגש ומבני כוח (Ethics, Boundaries, Emotion & Power)',
    titleEn: 'Ethics, Boundaries, Emotion & Power Dynamics',
    shortLabelHe: 'אתיקה, גבולות ורגש',
    shortLabelEn: 'Ethics, Boundaries & Emotion',
    subtitleHe: 'עוסק בבניית אמון, מניעת פגיעה, ניווט פערי סמכות וממדים רגשיים, פוליטיים וקהילתיים (30 מושגים)',
    subtitleEn: 'Trust building, harm prevention, power dynamics, emotion, and community ethics (30 concepts)',
    underLabelHe: 'ויתור על גבול / ריצוי / הסכמה שבשתיקה',
    underLabelEn: 'Surrendering boundaries / Silent compliance',
    flowLabelHe: 'Flow · אחריות עצמית, ״לא״ בוטח ו״כן״ שלם',
    flowLabelEn: 'Flow · Self-responsibility, clear "No" & wholehearted "Yes"',
    overLabelHe: 'שימוש ב״לא״ כתוקפנות / משטור / פטרונות',
    overLabelEn: 'Weaponized boundaries / Policing / Paternalism',
    accentColor: '#BE123C',
    borderColor: '#F43F5E',
    bgColor: '#FFF1F2',
    badgeColor: '#E11D48',
    guideTopicId: 'AXIS_ETHICS',
  },
];

export const DEFAULT_AXIS_BALANCES: AxisBalances = {
  mechanics: 0,
  perception: 0,
  behavior: 0,
  ethics: 0,
};

export function mapLegacyAxisToV2(axis: SomaticAxisType | string): ReflectionAxisId {
  switch (axis) {
    case 'mechanics':
    case 'WEIGHT_SHARING':
    case 'FALLING_MOMENTUM':
      return 'mechanics';
    case 'perception':
    case 'ATTUNEMENT':
    case 'TACTILE_ATTENTION':
      return 'perception';
    case 'behavior':
    case 'GROUNDING':
      return 'behavior';
    case 'emotion':
    case 'ethics':
    case 'BOUNDARIES':
      return 'ethics';
    default:
      return 'perception';
  }
}

function clampBalance(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.max(-5, Math.min(5, Math.round(v * 2) / 2));
}

function legacyTenScaleToBalance(score1to10: number, invertedBias = false): number {
  const clamped = Math.max(1, Math.min(10, Number(score1to10) || 7));
  const deltaFromFlow = Math.max(0, 8.8 - clamped);
  const mag = Math.min(4.5, deltaFromFlow * 0.6);
  return clampBalance(invertedBias ? mag : -mag);
}

export function normalizeRecordAxes(record: MovementRecord): AxisBalances {
  if (record.axisBalances) {
    const anyBal = record.axisBalances as unknown as Record<string, number>;
    const ethicsVal =
      typeof anyBal.ethics === 'number'
        ? anyBal.ethics
        : typeof anyBal.emotion === 'number'
          ? anyBal.emotion
          : 0;
    return {
      mechanics: clampBalance(anyBal.mechanics),
      perception: clampBalance(anyBal.perception),
      behavior: clampBalance(anyBal.behavior),
      ethics: clampBalance(ethicsVal),
    };
  }

  const mechanicsRaw = ((record.weightSharingLevel || 8) + (record.fallingMomentumLevel || 8)) / 2;
  const perceptionRaw = ((record.attunementLevel || 8) + (record.tactileAttentionLevel || 8)) / 2;
  const behaviorRaw = ((record.groundingLevel || 8) + (record.fallingMomentumLevel || 8)) / 2;
  const ethicsRaw = record.boundaryClarityLevel || 8;

  const isOverSignaled =
    (record.fallingMomentumLevel || 0) > (record.groundingLevel || 0) + 1.2 ||
    record.twoRiversState.includes('Over') ||
    record.twoRiversState.includes('יתר');

  return {
    mechanics: legacyTenScaleToBalance(mechanicsRaw, isOverSignaled),
    perception: legacyTenScaleToBalance(perceptionRaw, false),
    behavior: legacyTenScaleToBalance(behaviorRaw, isOverSignaled),
    ethics: legacyTenScaleToBalance(ethicsRaw, false),
  };
}

export function deriveLegacyLevelsFromBalances(b: AxisBalances): {
  weightSharingLevel: number;
  attunementLevel: number;
  boundaryClarityLevel: number;
  fallingMomentumLevel: number;
  groundingLevel: number;
  tactileAttentionLevel: number;
} {
  const balanceToTen = (val: number) => {
    const abs = Math.min(5, Math.abs(val));
    return Number((9.5 - abs * 0.9).toFixed(1));
  };
  return {
    weightSharingLevel: balanceToTen(b.mechanics),
    attunementLevel: balanceToTen(b.perception),
    boundaryClarityLevel: balanceToTen(b.ethics),
    fallingMomentumLevel: balanceToTen((b.mechanics + b.behavior) / 2),
    groundingLevel: balanceToTen((b.behavior + b.ethics) / 2),
    tactileAttentionLevel: balanceToTen(b.perception),
  };
}

export function getSoftBalanceLabel(balance: number, lang: AppLanguageCode): string {
  const abs = Math.abs(balance);
  if (abs <= 1.0) {
    return trLang(lang, 'אינטגרציה וזרימה (Flow)', 'Integrative Flow');
  }
  if (balance < -1.0 && balance >= -2.5) {
    return trLang(lang, 'נטייה קלה לתת-תגובה (Under)', 'Gentle Under-Response');
  }
  if (balance < -2.5) {
    return trLang(lang, 'תת-תגובה מוחזקת (Under)', 'Held Under-Response');
  }
  if (balance > 1.0 && balance <= 2.5) {
    return trLang(lang, 'נטייה קלה לתגובת יתר (Over)', 'Gentle Over-Response');
  }
  return trLang(lang, 'עוצמה או תגובת יתר (Over)', 'Strong Over-Response');
}

export const CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'curiosity-mechanics',
    titleHe: 'משקל, שלד ותנע רך',
    titleEn: 'Weight, Bones & Buoyant Flow',
    inviteHe: 'לתת לעצמות ולכבידה לשאת אותי לפני הפעלת כוח שרירי',
    inviteEn: 'Let bones and gravity share load smoothly before adding muscle effort',
    sampleIntentionHe: 'במפגשים הקרובים אבדוק איך מסת הגוף זורמת ברכות דרך האגן והגב בלי דחיפה.',
    sampleIntentionEn: 'In my next jams, I want weight to pour cleanly through hips and spine without pushing.',
    axisType: 'mechanics',
    accentColor: '#0F766E',
  },
  {
    id: 'curiosity-perception',
    titleHe: 'עור פתוח ומבט פנורמי',
    titleEn: '360° Skin & Soft Focus',
    inviteHe: 'להרגיש את המרחב דרך מעטפת העור ומסת הנוזלים בגוף',
    inviteEn: 'Sense partner and room through warm fluid mass and Soft Focus vision',
    sampleIntentionHe: 'אתנסה בהשהיית מבט חד לטובת ראיית Soft Focus והקשבה דרך הגב והצלעות.',
    sampleIntentionEn: 'I want to practice Soft Focus sight and dorsal skin listening across the room.',
    axisType: 'perception',
    accentColor: '#0369A1',
  },
  {
    id: 'curiosity-behavior',
    titleHe: 'זמן גוף, שאלת מחקר ואמנות ההמתנה',
    titleEn: 'Body Time, Physical Inquiry & Art of Waiting',
    inviteHe: 'לשהות בערנות בתוך השקט, להציב שאלת מחקר גופנית ולהאט בפרידה (Decelerando)',
    inviteEn: 'Rest in alert stillness, hold a physical inquiry, and close with Decelerando',
    sampleIntentionHe: 'אתחיל בשאלת מחקר גופנית ממוקדת ואאפשר רגעי המתנה ואינטגרציה בסיום.',
    sampleIntentionEn: 'I want to enter with a focused physical inquiry and honor quiet waiting.',
    axisType: 'behavior',
    accentColor: '#B45309',
  },
  {
    id: 'curiosity-ethics',
    titleHe: 'אתיקה, גבולות, רגש ויכולת לומר "לא" ו"כן"',
    titleEn: 'Ethics, Boundaries, Emotion & Power of No/Yes',
    inviteHe: 'נשיאה באחריות עצמית, אמירת "לא" שקטה המאפשרת "כן" שלם ותיקון רך ("רגע, סליחה, שלום")',
    inviteEn: 'Self-responsibility, calm physical boundaries, and gentle repair',
    sampleIntentionHe: 'אזכור שהידית נמצאת בצד הפנימי של הגוף ושאמירת "לא" בטוחה מצמיחה "כן" מלא.',
    sampleIntentionEn: 'I want to remember the internal latch and trust clear, gentle boundaries.',
    axisType: 'ethics',
    accentColor: '#BE123C',
  },
];

export const HERE_AND_NOW_TONES: Array<{
  id: HereAndNowTone;
  labelHe: string;
  labelEn: string;
  hintHe: string;
  hintEn: string;
  color: string;
}> = [
  {
    id: 'calm',
    labelHe: 'שקט/ה וקשוב/ה',
    labelEn: 'Quiet & Attentive',
    hintHe: 'יש מרחב לנשום, להרגיש מים וגוף 360°',
    hintEn: 'Calm spaciousness for fluid sensing and Soft Focus',
    color: '#0F766E',
  },
  {
    id: 'curious',
    labelHe: 'סקרנ/ית ומתנסה',
    labelEn: 'Curious & Open',
    hintHe: 'רצון לשאול שאלה חיה ברקמות ולגלות כיוונים חדשים',
    hintEn: 'Ready to enter with an open question in the tissues',
    color: '#2A82C5',
  },
  {
    id: 'tender',
    labelHe: 'רך/ה ומבקש/ת עדינות',
    labelEn: 'Tender & Seeking Ease',
    hintHe: 'הגוף מעריך עלייה קלה, קצב איטי וקילוף עדין',
    hintEn: 'Appreciates gentle upward buoyancy, soft weight, and patience',
    color: '#7C3AED',
  },
  {
    id: 'energized',
    labelHe: 'בתנופה חיה',
    labelEn: 'Vivid & Flowing',
    hintHe: 'זמינות לתנועה ספירלית, פתיחה צדדית ומומנטום מודע',
    hintEn: 'Alive readiness for lateral spread, spirals, and elastic play',
    color: '#F36523',
  },
  {
    id: 'grounded',
    labelHe: 'זקוק/ה לקרקע וגבול',
    labelEn: 'Seeking Ground & Space',
    hintHe: 'נכון לי לשקוע מטה, להתכנס ולסמן גבולות בהירים',
    hintEn: 'Staying close to floor support with Sink/Enclose & clear borders',
    color: '#D97706',
  },
];

export const INTENTION_HORIZONS: Array<{
  id: IntentionHorizon;
  labelHe: string;
  labelEn: string;
}> = [
  { id: 'today', labelHe: 'להיום', labelEn: 'For Today' },
  { id: 'this_week', labelHe: 'לשבוע הקרוב', labelEn: 'This Week' },
  { id: 'next_jams', labelHe: 'למפגשים הקרובים', labelEn: 'Upcoming Sessions' },
  { id: 'open', labelHe: 'בקצב פתוח', labelEn: 'Open Rhythm' },
];

export const SUPPORT_NEED_OPTIONS: Array<{ he: string; en: string }> = [
  { he: '4 דקות כוונון סנסורי ונשימה לפני מגע', en: '4-minute Sensory Tuning & breath before contact' },
  { he: 'גבול שני הנהרות או סימון "רגע / סליחה"', en: 'Two Rivers cue or soft "Rega / Slicha" pause' },
  { he: 'זמינות "ידית הדלת" ליציאה שלווה בכל רגע', en: 'Open "Door Handle" freedom to exit calmly anytime' },
  { he: 'סקרנות פתוחה בלי מטרה אקרובטית', en: 'Open tissue curiosity without performance pressure' },
  { he: 'תנועת שקיעה (LMA Sink) וקרקוע קרוב לרצפה', en: 'Grounded Sink & close floor contact' },
];

export function getSoftQualityLabel(score0to100: number, lang: AppLanguageCode): string {
  if (score0to100 >= 85) {
    return trLang(lang, 'נוכחות וזרימת Flow חמה', 'Warm Integrative Flow');
  }
  if (score0to100 >= 70) {
    return trLang(lang, 'סקרנות מאוזנת ומתרקמת', 'Balanced curiosity in motion');
  }
  if (score0to100 >= 50) {
    return trLang(lang, 'התבוננות בקטבי קצה', 'Exploring gentle edge poles');
  }
  return trLang(lang, 'מרחב שקט לבירור ואיזון', 'Quiet ground for recalibration');
}

export const INITIAL_PERSONAL_JOURNEY: PersonalJourney = {
  curiosityIds: ['curiosity-mechanics', 'curiosity-ethics'],
  statement: 'במפגשים הקרובים ארצה לשים לב לזרימת המשקל דרך העצמות ולבהירות עדינה ב"לא" וב"רגע".',
  horizon: 'next_jams',
  supportNeeds: [
    '4 דקות כוונון סנסורי ונשימה לפני מגע',
    'סקרנות פתוחה בלי מטרה אקרובטית',
  ],
  hereAndNowTone: 'calm',
  hereAndNowNote: 'כשאני מדמיין/ת 90% מים בגוף לפני כניסה למגע, הכתפיים מתרככות והנשימה מתרחבת.',
  supportMoments: [
    {
      id: 'sup-1',
      text: 'עצירה של שתי נשימות של "רגע" באמצע גלגול איפשרה לנו למצוא קשת חדשה בלי מאמץ.',
      dateStr: 'השבוע',
    },
    {
      id: 'sup-2',
      text: 'סימון ידית דלת פתוחה בדואט יצר תחושת אמון מרגיעה שאיפשרה להעמיק בביטחון.',
      dateStr: 'לפני מספר ימים',
    },
  ],
};

export function getAxisMeta(axis: SomaticAxisType | string): SomaticAxisMeta {
  const canonical = mapLegacyAxisToV2(axis);
  return SOMATIC_AXES.find((a) => a.type === canonical) || SOMATIC_AXES[0];
}

export function getAxisTitle(axis: SomaticAxisType | string, lang: AppLanguageCode): string {
  const m = getAxisMeta(axis);
  return trLang(lang, m.titleHe, m.titleEn);
}

export function getAxisShortLabel(axis: SomaticAxisType | string, lang: AppLanguageCode): string {
  const m = getAxisMeta(axis);
  return trLang(lang, m.shortLabelHe, m.shortLabelEn);
}

export function getPillarColor(pillar: string): string {
  const p = pillar.toLowerCase();
  if (p.includes('מכניק') || p.includes('משקל') || p.includes('נפילה') || p.includes('mechan') || p.includes('weight') || p.includes('fall')) return '#0F766E';
  if (p.includes('אתיק') || p.includes('גבול') || p.includes('הסכמה') || p.includes('רגש') || p.includes('קילוף') || p.includes('אמפתיה') || p.includes('ethic') || p.includes('bound') || p.includes('consent') || p.includes('emot') || p.includes('keluf')) return '#BE123C';
  if (p.includes('זמן') || p.includes('למידה') || p.includes('התפתחות') || p.includes('תנועה') || p.includes('לאבאן') || p.includes('ריקוד קטן') || p.includes('קרקוע') || p.includes('behav') || p.includes('time') || p.includes('learn') || p.includes('lma') || p.includes('small dance')) return '#B45309';
  return '#0369A1';
}

export function mapPillarToAxis(pillar: string): ReflectionAxisId {
  const p = pillar.toLowerCase();
  if (p.includes('מכניק') || p.includes('משקל') || p.includes('נפילה') || p.includes('mechan') || p.includes('weight') || p.includes('fall')) return 'mechanics';
  if (p.includes('אתיק') || p.includes('גבול') || p.includes('הסכמה') || p.includes('רגש') || p.includes('קילוף') || p.includes('ethic') || p.includes('bound') || p.includes('consent') || p.includes('emot') || p.includes('keluf')) return 'ethics';
  if (p.includes('זמן') || p.includes('למידה') || p.includes('התפתחות') || p.includes('תנועה') || p.includes('לאבאן') || p.includes('behav') || p.includes('time') || p.includes('learn')) return 'behavior';
  return 'perception';
}

export const INITIAL_DANCER_PROFILE: DancerProfile = {
  name: '',
  levelTitle: 'בהקשבה פתוחה לכאן ועכשיו',
  bio: 'רקדן/ית ומתרגל/ת אימפרוביזציה במגע (CI). חוקר/ת את הדיאלוג בין מרכז הכובד, 4 צירי ויסות Under↔Flow↔Over (120 מושגים) וגבולות בהירים.',
  yearsDanced: 3.5,
  primaryRole: 'מתרגל/ת ומטפח/ת מרחב ג׳אם',
  touchPreference:
    'מגע הדרגתי וקשוב, עצירה ואמירת לא בעזרת קרקוע, ארגון שלדי ("המתן") והבהרה מילולית בעת הצורך',
  activeIntentions: [
    'בדיקת איכות Flow בציר המכניקה והפיזיקה (העברת משקל ונקודה מתגלגלת)',
    'שימוש במודל שני הנהרות ו״מטאפורת הדלת״ בציר האתיקה, גבולות ורגש',
    'תרגול כוונון פנימי ועור כאיבר חישה בציר המגע, התכווננות ותפיסה',
  ],
  totalJamHours: 142.5,
  currentStreakWeeks: 6,
  completedInquiriesCount: 14,
  savedRecordsCount: 4,
  personalJourney: INITIAL_PERSONAL_JOURNEY,
};

const NOW_REF = Date.now();
const DAY_MS = 24 * 60 * 60 * 1000;

export const INITIAL_RECORDS: MovementRecord[] = [
  {
    id: 'rec-1',
    title: 'ג׳אם סופשבוע בירושלים: הריקוד הקטן וטנסגריטי בעמוד השדרה',
    dateStr: 'לפני יומיים',
    jamOrWorkshop: 'ג׳אם ירושלמי פתוח',
    partner: 'יונתן ר.',
    durationMinutes: 90,
    pillarCategory: 'ציר המכניקה והפיזיקה',
    contactPoints: ['אגן ומרכז', 'גב אל גב', 'שכמות וכתפיים'],
    weightSharingLevel: 9.0,
    attunementLevel: 9.2,
    boundaryClarityLevel: 9.5,
    fallingMomentumLevel: 8.8,
    groundingLevel: 9.6,
    tactileAttentionLevel: 9.1,
    reflectionMode: 'deep',
    axisBalances: { mechanics: 0, perception: 0.5, behavior: 0, ethics: 0 },
    flaggedParameters: [
      { paramId: 'mechanics-01', state: 'flow' },
      { paramId: 'perception-01', state: 'flow' },
      { paramId: 'behavior-01', state: 'flow' },
    ],
    twoRiversState: 'יד פתוחה — "כן / העמק" (אמון מלא)',
    kelufState: 'שלום (חזרה נינוחה למגע ולעצמי)',
    reflectionNotes:
      'התחלנו בארבע דקות של כוונון סנסורי והריקוד הקטן. כשהמגע הגיע לעמוד השדרה המסה זרמה ממרכז למרכז בטנסגריטי נקי ללא דחיפה.',
    keyTakeaway: 'מתי שהשאלה נותרת חיה ברקמות, ההרמות קורות ללא מאמץ והגב אינו מאוים.',
    somaticSensations: ['חמימות בעמוד השדרה', 'מסת מים גמישה', 'היענות לקרקע'],
    timestampMs: NOW_REF - 2 * DAY_MS,
  },
  {
    id: 'rec-2',
    title: 'סדנת "101 דרכים לומר לא" — תרגול שני הנהרות וקילוף התפוז',
    dateStr: 'לפני 4 ימים',
    jamOrWorkshop: 'סדנת עומק אתיקה, גבולות ורגש',
    partner: 'שירה ל.',
    durationMinutes: 120,
    pillarCategory: 'ציר האתיקה, גבולות, רגש ומבני כוח',
    contactPoints: ['כפות ידיים', 'אמות הידיים', 'כתף'],
    weightSharingLevel: 7.4,
    attunementLevel: 9.3,
    boundaryClarityLevel: 9.5,
    fallingMomentumLevel: 7.8,
    groundingLevel: 8.9,
    tactileAttentionLevel: 9.0,
    reflectionMode: 'deep',
    axisBalances: { mechanics: -1.5, perception: 0, behavior: -0.5, ethics: 0 },
    flaggedParameters: [
      { paramId: 'ethics-02', state: 'flow' },
      { paramId: 'ethics-10', state: 'flow' },
      { paramId: 'mechanics-01', state: 'under' },
    ],
    twoRiversState: 'הרמת אמה — "המתן / האט"',
    kelufState: 'סליחה (עצירה וויסות עדין ללא בושה)',
    reflectionNotes:
      'תרגול שלושת אותות הזרוע בשני הנהרות וצירוף פעימות "רגע / סליחה / שלום". כשהרשיתי לעצמי להאט עם הרמת אמה, גיליתי איפה החזקתי משקל מיותר מתוך ריצוי.',
    keyTakeaway: 'ללא זכות ברורה ומכבדת לומר "לא", ה"כן" נותר מפוחד.',
    somaticSensations: ['בהירות שקטה בגבול', 'שחרור לסת', 'ידית דלת פתוחה'],
    timestampMs: NOW_REF - 4 * DAY_MS,
  },
  {
    id: 'rec-3',
    title: 'ג׳אם תל אביב: אמנות ההמתנה, שאלת מחקר וניהול נפילה',
    dateStr: 'לפני 6 ימים',
    jamOrWorkshop: 'ג׳אם ערב סטודיו נעים',
    partner: 'דניאל ק.',
    durationMinutes: 80,
    pillarCategory: 'ציר הזמן, התפתחות ולמידה',
    contactPoints: ['צלעות', 'ירכיים', 'משטח הרצפה'],
    weightSharingLevel: 8.2,
    attunementLevel: 8.6,
    boundaryClarityLevel: 8.4,
    fallingMomentumLevel: 7.5,
    groundingLevel: 8.0,
    tactileAttentionLevel: 8.5,
    reflectionMode: 'quick',
    axisBalances: { mechanics: 2.0, perception: 0.5, behavior: 2.0, ethics: -0.5 },
    flaggedParameters: [
      { paramId: 'mechanics-08', state: 'over' },
      { paramId: 'perception-05', state: 'flow' },
      { paramId: 'behavior-02', state: 'under' },
    ],
    twoRiversState: 'יד פתוחה — "כן / העמק" (תנופה חיה)',
    kelufState: 'רגע (המתנה שקטה לפני האצה)',
    reflectionNotes:
      'נכנסתי לקצב מהיר ומפוזר מדי בשלב ההאצה, עד שחיבור לאמנות ההמתנה והארכת שטח הפנים על הרצפה החזיר סנכרון אל הספירלה.',
    keyTakeaway: 'שהייה ב"זמן גוף" ופיזור שטח הפנים עוצרים התרסקות ומחזירים ריבאונד נעים.',
    somaticSensations: ['תנופה ספירלית', 'פיזור עומס לקרקע', 'אנרגיה ערה'],
    timestampMs: NOW_REF - 6 * DAY_MS,
  },
  {
    id: 'rec-4',
    title: 'מעבדת מחקר 1:1 — הקרום המשתנה וקשב טקטילי',
    dateStr: 'לפני שבועיים',
    jamOrWorkshop: 'מרפאת מחקר סומטי 1:1',
    partner: 'נועה מ.',
    durationMinutes: 60,
    pillarCategory: 'ציר המגע, התכווננות ותפיסה',
    contactPoints: ['ראש אל כתף', 'צלעות', 'כפות רגליים'],
    weightSharingLevel: 8.4,
    attunementLevel: 9.4,
    boundaryClarityLevel: 9.0,
    fallingMomentumLevel: 8.5,
    groundingLevel: 9.1,
    tactileAttentionLevel: 9.6,
    reflectionMode: 'deep',
    axisBalances: { mechanics: -0.5, perception: 0, behavior: 0, ethics: 0 },
    flaggedParameters: [
      { paramId: 'perception-04', state: 'flow' },
      { paramId: 'ethics-02', state: 'flow' },
      { paramId: 'mechanics-05', state: 'flow' },
    ],
    twoRiversState: 'יד פתוחה — "כן / העמק"',
    kelufState: 'קילוף ופלחים (קריאת טונוס הדרגתית)',
    reflectionNotes:
      'עבדנו במודל מרפאת ה־20 דקות (5 שאלה וחוזה / 10 חקירה / 5 אינטגרציה). חוויית הקרום המשתנה: הגבול בינינו הרגיש כנקודת שמיעה משותפת.',
    keyTakeaway: 'העור אינו קו גבול מפריד, אלא איבר חישה חי הקורא כוונות עוד לפני תנועה גלויה.',
    somaticSensations: ['ראייה היקפית 180°', 'קרום עורי נושם', 'חמימות בינאישית'],
    timestampMs: NOW_REF - 13 * DAY_MS,
  },
];

export const INITIAL_RECOMMENDATIONS: SomaticRecommendation[] = [
  {
    id: 'rec-tip-1',
    shortTitle: 'הריקוד הקטן (Small Dance)',
    shortTitleEn: 'The Small Dance',
    subtitleTag: 'מכניקה · עמוד השדרה והאדמה',
    subtitleTagEn: 'Mechanics · Spine & Gravity Reflexes',
    axisType: 'mechanics',
    summaryPreview: '4 שלבי עמידה קשובה לגיוס תמיכה שלדית',
    fullExplanation:
      'סטיב פקסטון פיתח את "הריקוד הקטן" כדי להזכיר לרקדן שגם בעמידה שקטה הגוף מפעיל אינסטינקט חכם ומיקרו-התאמות מול כוח המשיכה.',
    fullExplanationEn:
      'Steve Paxton introduced "The Small Dance" so dancers sense the spine’s gentle anti-gravity reflexes in quiet standing before entering contact.',
    practicalSteps: [
      'עמוד בפיסוק נוח ברוחב האגן, ברכיים רכות.',
      'שחרר את הכתפיים והלסת וחוש את חלוקת המשקל בכפות הרגליים.',
      'הבחן במיקרו-נדנוד של השלד ובחיוניות של הנשימה.',
    ],
    practicalStepsEn: [
      'Stand comfortably hip-width apart with unlocked knees.',
      'Soften jaw and shoulders and notice weight spread across feet.',
      'Sense skeletal micro-adjustments swaying gently with breath.',
    ],
    quoteText: 'הריקוד הקטן הוא מצב של אמון בגוף ובאדמה, ללא כוריאוגרפיה מוכתבת מראש.',
    quoteTextEn: 'The Small Dance is trust in the body and earth without preset choreography.',
    quoteAuthor: 'סטיב פקסטון (1972)',
    quoteAuthorEn: 'Steve Paxton (1972)',
    hasInteractivePractice: true,
    scoreId: 'small_dance',
  },
  {
    id: 'rec-tip-2',
    shortTitle: 'כוונון סנסורי 4 דקות (Tuning In)',
    shortTitleEn: '4-Min Sensory Tuning Checklist',
    subtitleTag: 'חישה · 90% מים ועור 360°',
    subtitleTagEn: 'Perception · Fluid Mass & 360° Skin',
    axisType: 'perception',
    summaryPreview: 'כבידה → נוזלים → עור 360° → Soft Focus',
    fullExplanation:
      'סריקה מהירה וממוקדת לפני כניסה לג׳אם המעבירה את המוח מראייה ממוקדת ומתוחה אל תודעת עור נושמת ומסת נוזלים זורמת (BMC / Deane Juhan).',
    fullExplanationEn:
      'A 4-stage pre-jam transition shifting out of narrow analytical stare into fluid body mass awareness and panoramic Soft Focus vision.',
    practicalSteps: [
      'דקה 1: שקוע לרצפה וחוש כוח משיכה.',
      'דקה 2: דמיין את הגוף כשק של 90% מים נעים.',
      'דקה 3: הער את כל מעטפת העור 360°.',
      'דקה 4: פקח עיניים למבט Soft Focus רחב.',
    ],
    practicalStepsEn: [
      'Min 1: Pour weight smoothly into the floor.',
      'Min 2: Imagine internal 90% fluid body mass.',
      'Min 3: Awaken full 360° dorsal & frontal skin.',
      'Min 4: Open into effortless Soft Focus.',
    ],
    quoteText: 'העור אינו קצה שמפריד אותנו מהעולם, אלא המשך שטוח של המוח החש את העולם.',
    quoteTextEn: 'Skin is not our separation wall—it is the outer surface of our brain listening.',
    quoteAuthor: 'דין ג׳והאן / BMC',
    quoteAuthorEn: 'Deane Juhan / BMC',
    hasInteractivePractice: true,
    scoreId: 'sensory_tuning',
  },
  {
    id: 'rec-tip-3',
    shortTitle: 'שני הנהרות: ״לא״ המאפשר ״כן״',
    shortTitleEn: 'Two Rivers Consent Practice',
    subtitleTag: 'אתיקה · הסכמה לא-מילולית ברורה',
    subtitleTagEn: 'Ethics · 3 Arm Consent Signals',
    axisType: 'ethics',
    summaryPreview: 'יד פתוחה · הרמת אמה · כף יד מושטת',
    fullExplanation:
      'בשיטתו של מרטין קיו ("101 דרכים לומר לא"), מקבל המגע מתרגל את הזכות לסמן כן / האטה / עצור בזרוע ובמרכז כובד ברור — כדי לבסס אמון מלא.',
    fullExplanationEn:
      'Rooted in Martin Keogh’s "101 Ways to Say No", dancers use 3 clear arm positions so boundary clarity nurtures fearless, wholehearted trust.',
    practicalSteps: [
      'יד פתוחה — "כן / העמק": אישור לקרבה ולהישענות הדרגתית.',
      'הרמת אמה — "המתן / האט": קביעת קצב נינוח לבדיקה.',
      'כף יד מושטת — "לא / עצור": עצירה בהירה ללא אשמה והכרת תודה.',
    ],
    practicalStepsEn: [
      'Open Palm — "Yes / Deepen": clear availability for weight contact.',
      'Raised Forearm — "Wait / Slow": smooth deceleration without guilt.',
      'Extended Palm — "No / Stop": clean halt received with warm gratitude.',
    ],
    quoteText: 'עד שלאדם יש את הביטחון לומר "לא", לא יהיה לו האמון לומר "כן" מלא.',
    quoteTextEn: 'Until a dancer trusts their "No", they cannot offer a full "Yes".',
    quoteAuthor: 'מרטין קיו',
    quoteAuthorEn: 'Martin Keogh',
    hasInteractivePractice: true,
    scoreId: 'two_rivers',
  },
  {
    id: 'rec-tip-4',
    shortTitle: 'קילוף התפוז: רגע, סליחה, שלום',
    shortTitleEn: 'Orange Peeling: Rega, Slicha, Shalom',
    subtitleTag: 'רגש ויחסים · תיקון רך וניקוי מניירות',
    subtitleTagEn: 'Emotion · Soft Regulation & Repair',
    axisType: 'emotion',
    summaryPreview: '5 פעימות לקריאת פלחים וויסות עדין',
    fullExplanation:
      'תרגול של Zohar R.: קילוף דפוסי ה"רקדנות" המאולצים, קריאת מרקמי הטונוס כמו פלחי תפוז עדינים, המתנת "רגע", בקשת מרחב ב"סליחה" ושיבה רגועה ל"שלום".',
    fullExplanationEn:
      'Developed by Zohar R.: peel away performative habits, sense delicate tissue segments, pause in "Rega", honor "Slicha" regulation, and land safely in "Shalom".',
    practicalSteps: [
      'קלף מניירות של הרגלי הופעה ומגע מוכתב.',
      'חוש את הפלחים השונים בשרירים ובנשימה של השותף.',
      'תן מקום ל"רגע", ל"סליחה" מווסתת בעומס, ולחזרה ל"שלום".',
    ],
    practicalStepsEn: [
      'Peel away performative stylistic tension.',
      'Sense varied muscle tone segments like orange slices.',
      'Weave in "Rega" (wait), "Slicha" (repair pause), and "Shalom" (return).',
    ],
    quoteText: 'כשאיננו מפשיטים בכוח את ההגנות אלא מקשיבים לפלחים ברכות, הקירבה נשארת שלמה.',
    quoteTextEn: 'Honoring each protective peel lets authentic intimacy stay safe and unforced.',
    quoteAuthor: 'זוהר ר. (Zohar R.)',
    quoteAuthorEn: 'Zohar R.',
    hasInteractivePractice: true,
    scoreId: 'keluf',
  },
  {
    id: 'rec-tip-5',
    shortTitle: 'זיקות לאבאן לוויסות רגשי (LMA)',
    shortTitleEn: 'LMA Emotional Resiliency Score',
    subtitleTag: 'תנועה · מותאם אוטומטית לטון כאן ועכשיו',
    subtitleTagEn: 'Behavior · Adapts Live to Your Tone',
    axisType: 'behavior',
    summaryPreview: 'עלייה, שקיעה או פתיחה לפי הרגשתך כעת',
    fullExplanation:
      'רצף התנועתי המבוסס על מחקרם של צחור ושפיר (LMA): המערכת בוחרת עבורך את האיכות הנדרשת לוויסות כרגע — עלייה קלה, שקיעה מגינה או פתיחה עקיפה.',
    fullExplanationEn:
      'Grounded in Tsachor & Shafir’s Laban Movement Analysis research: automatically adapts between Light/Rise, Grounded Sink/Enclose, and Side-Open/Spread based on your current tone.',
    practicalSteps: [
      'סמן את מצב הכאן ועכשיו שלך בלשונית הנוכחות.',
      'הפעל את התרגול וקבל הנחיה המותאמת במדויק לגוף שלך כעת.',
      'העבר את האיכות החדשה בעדינות אל נקודת המגע עם פרטנר.',
    ],
    practicalStepsEn: [
      'Select your Here & Now tone cleanly.',
      'Launch the score to receive tailored Laban Effort/Shape cues.',
      'Bring this balanced tone gently into partner touch.',
    ],
    quoteText: 'הבחירה האישית במאמץ ובצורה הופכת את הוויסות הרגשי לשער יצירתי ולא לתיקון כפוי.',
    quoteTextEn: 'Expressive Laban affinities turn emotional regulation into creative movement freedom.',
    quoteAuthor: 'צחור ושפיר (Tsachor & Shafir)',
    quoteAuthorEn: 'Tsachor & Shafir',
    hasInteractivePractice: true,
    scoreId: 'lma_resiliency',
  },
  {
    id: 'rec-tip-6',
    shortTitle: 'מרפאת מחקר 1:1 (20 דקות)',
    shortTitleEn: '1:1 Embodied Research Clinic',
    subtitleTag: 'חישה ומעבדה · חוזה, חקירה ואינטגרציה',
    subtitleTagEn: 'Perception · 5m / 10m / 5m Lab Timer',
    axisType: 'perception',
    summaryPreview: 'טיימר מובנה 5/10/5 עם פעמון רך',
    fullExplanation:
      'כלי זוגי מובנה למחקר גופני ממוקד: 5 דקות ניסוח שאלה ברקמות וחוזה גבולות, 10 דקות חקירה גופנית מודרכת, ו־5 דקות אינטגרציה ותובנת מפתח.',
    fullExplanationEn:
      'Structured 20-minute somatic lab container: 5 min Research Question & Boundary Contract, 10 min Guided Inquiry, and 5 min Integration & Key Takeaway.',
    practicalSteps: [
      'הגדירו יחד שאלה סומטית אחת וחוזה בטיחות ל־5 דקות.',
      'חקרו בתנועה איטית ומרוכזת ל־10 דקות בלי להסביר.',
      'חתמו ב־5 דקות עצירה, נשימה ותיעוד ב־+תעוד.',
    ],
    practicalStepsEn: [
      '5 min: Define one question in the tissues and clear boundary contract.',
      '10 min: Continuous movement exploration without lecturing.',
      '5 min: Pause together, integrate breath, and record Deep Research takeaways.',
    ],
    quoteText: 'כשמתחילים משאלה חיה ברקמות ולא מחיקוי צורות, הגוף ממציא תשובות מפתיעות.',
    quoteTextEn: 'When inquiry starts as a question in the tissues, movement finds fresh intelligence.',
    quoteAuthor: 'פדגוגיית מחקר Contact Ways',
    quoteAuthorEn: 'Contact Ways Lab',
    hasInteractivePractice: true,
    scoreId: 'clinic_1on1',
  },
];

export const INITIAL_INQUIRIES: ConversationInquiry[] = [
  {
    id: 'inq-v2-1',
    title: 'הבינה החייתית ושאלה ברקמות (פקסטון ולפקוף)',
    titleEn: 'Animal Intelligence & Question in the Tissues',
    category: 'מכניקה ותנועה',
    categoryEn: 'Mechanics & Behavior',
    subtitle: 'סטיב פקסטון ודניאל לפקוף: איך מפעילים רפלקס מהיר בלי פקודת מוח מודעת',
    subtitleEn: 'Steve Paxton & Daniel Lepkoff: survival reflexes vs. habitual planning',
    dateStr: 'מעודכן · v2.0',
    relatedStudyQuestion: 'כיצד כניסה למגע מתוך "שאלה חיה ברקמות" משחררת תגובה מהירה ומוגנת?',
    relatedStudyQuestionEn: 'How does entering contact with a "question in the tissues" awaken safer reflexes?',
    somaticPrinciple: 'כשהתודעה שואלת דרך הרקמה במקום לשלוט מראש, הרפלקסים המגינים של האדם־חיה מתעוררים בטבעיות.',
    somaticPrincipleEn: 'When inquiry originates in the tissues instead of choreographed plans, fast animal-like survival reflexes stay awake.',
    authorReference: 'סטיב פקסטון ודניאל לפקוף',
    summaryInsights: [
      'גופנו יודע להסתגל לשינוי משקל מהיר מהר יותר ממחשבה מילולית מתכננת.',
      'כניסה עם "שאלה ברקמות" במקום צורה קבועה מראש מונעת היתקעות בהרגלי עבר.',
      'הריקוד הקטן מאמן את הרפלקסים העצביים לסמוך על הקרקע בזמן אמת.',
    ],
    summaryInsightsEn: [
      'Bodily reflexes recalibrate under shifting gravity faster than conscious verbal thought.',
      'Entering contact with a live tissue question interrupts rigid habitual recipes.',
      'The Small Dance trains quiet nervous system readiness before explosive weight transfer.',
    ],
    messages: [
      {
        id: 'mv2-1-1',
        senderName: 'מדריך סומטי (ci-eye)',
        isGuide: true,
        text: 'לפי סטיב פקסטון ודניאל לפקוף, אימפרוביזציה במגע מעירה את ה״בינה החייתית״ שבנו. מה היה הרגע שבו חשת שהרקמות בגוף הגיבו חכם יותר מהראש המתכנן?',
        timeStr: '09:30',
        contextTip: 'נושא ליבה v2.0 · מכניקה ובינה חייתית',
      },
      {
        id: 'mv2-1-2',
        senderName: 'זוהר בר-און',
        isGuide: false,
        text: 'כשנפלתי לאחור מעבר לכתף השותף ולא הספקתי לתכנן צעד — הצלעות התגלגלו ספירלית אל הרצפה ברכות מפתיעה.',
        timeStr: '09:34',
      },
    ],
  },
  {
    id: 'inq-v2-2',
    title: 'מסת הנוזלים, שלד והברית בין עור למוח',
    titleEn: 'Fluid Mass, Skeletal Support & the Skin-Brain Alliance',
    category: 'תפיסה וחישה',
    categoryEn: 'Perception & Sensory',
    subtitle: 'גישת BMC ודין ג׳והאן: הגוף כ־90% מים נעים והעור כשלוחה של מערכת העצבים',
    subtitleEn: 'BMC & Deane Juhan: sensing 90% fluid body weight & skin as outer brain',
    dateStr: 'מעודכן · v2.0',
    relatedStudyQuestion: 'מה משתנה באיכות ההישענות כשמדמיינים שהגוף הוא שק נוזלים נושם ולא פסל מוצק?',
    relatedStudyQuestionEn: 'How does imagining the body as fluid inside living skin transform shared counterbalance?',
    somaticPrinciple: 'דימוי הגוף כמסת מים בתוך מעטפת עור רגישה מרכך כיווצי הגנה ומחדד קליטת לחץ.',
    somaticPrincipleEn: 'Perceiving mass as buoyant fluid wrapped in tactile skin softens protective gripping and sharpens directional clarity.',
    authorReference: 'Body-Mind Centering & דין ג׳והאן',
    summaryInsights: [
      'העור מכיל חיישני לחץ, תאוצה וכיוון המהווים שלוחה חיצונית של המוח.',
      'תודעת 90% מים מאפשרת למסת הגוף להישפך דרך שלד נינוח בלי קריסה פתאומית.',
      'פקיחת מבט Soft Focus מסייעת לתפיסת עור 360° לעבוד יחד עם המרחב.',
    ],
    summaryInsightsEn: [
      'Cutaneous mechanoreceptors act as an outer neural boundary reading vectors instantaneously.',
      'Fluid awareness encourages mass to pour seamlessly through skeletal arches.',
      'Soft Focus frees cognitive bandwidth for 360-degree skin awareness.',
    ],
    messages: [
      {
        id: 'mv2-2-1',
        senderName: 'מדריך סומטי (ci-eye)',
        isGuide: true,
        text: 'דין ג׳והאן מתאר את העור כשטח הפנים החיצוני של המוח. איך הורגשה שיחת המגע כשעברת מהקשבה שרירית להקשבה של נוזלים ועור?',
        timeStr: '11:00',
        contextTip: 'נושא ליבה v2.0 · BMC & Deane Juhan',
      },
    ],
  },
  {
    id: 'inq-v2-3',
    title: 'תיאוריית הקרום המשתנה — העצמי, הבין-אישי והמטאפיזי (דימוק)',
    titleEn: 'Variable Membrane Theory: Self, Interpersonal & Metaphysical',
    category: 'תפיסה ויחסים',
    categoryEn: 'Perception & Emotion',
    subtitle: 'דימוק (Dimock): היכולת לווסת חדירות הגבול משער סגור לקשב פתוח',
    subtitleEn: 'Dimock’s 3-dimension membrane model regulating permeability without losing self',
    dateStr: 'מעודכן · v2.0',
    relatedStudyQuestion: 'מתי כדאי לעבות את "הקרום המשתנה" שלך ומתי ניתן לפתוח חדירות חמה למפגש?',
    relatedStudyQuestionEn: 'How do you dynamically adjust membrane permeability between self, duet, and space?',
    somaticPrinciple: 'בריאות סומטית אינה "פתיחות תמידית" אלא כוונון חכם של חדירות הקרום לפי עומס ובטיחות.',
    somaticPrincipleEn: 'Somatic resilience is not permanent wide openness—it is adaptive membrane porosity tuned to safety and context.',
    authorReference: 'דימוק (Dimock)',
    summaryInsights: [
      'הקרום העצמי שומר על תחושת אינדיבידואליות פנימית גם בתוך דואט צפוף.',
      'הקרום הבין-אישי מתאם טמפרטורה, מרחק ומגע לפי הסכמה הדדית.',
      'קשיחות יתר סוגרת את הקרום (Under); מחיקתו גורמת להצפה ומיזוג (Over).',
    ],
    summaryInsightsEn: [
      'Self-membrane preserves internal anchor even inside full-weight aerial duets.',
      'Interpersonal membrane tunes warmth and tempo continuously.',
      'Too thick isolates connection (Under); absent boundaries flood and dissolve distinction (Over).',
    ],
    messages: [
      {
        id: 'mv2-3-1',
        senderName: 'מדריך סומטי (ci-eye)',
        isGuide: true,
        text: 'לפי תיאוריית הקרום המשתנה של דימוק, מתי לאחרונה הרגשת צורך לצופף לרגע את הקרום האישי שלך כדי להישאר נוכח/ת, וכיצד זה שיפר את הריקוד?',
        timeStr: '12:15',
        contextTip: 'נושא ליבה v2.0 · Dimock Variable Membrane',
      },
    ],
  },
  {
    id: 'inq-v2-4',
    title: 'סנכרון מוחי, עצבי מראה ואמפתיה קינסטטית',
    titleEn: 'Neural Synchrony, Mirror Neurons & Kinesthetic Empathy',
    category: 'ויסות רגשי ומדע',
    categoryEn: 'Emotion & Neuroscience',
    subtitle: 'ממצאי Dual-Brain EEG, ויטוריו גאלזה ואנטוניו דמאסיו על תנועה משותפת',
    subtitleEn: 'Dual-Brain EEG synchrony, Gallese embodied simulation & Damasio somatic markers',
    dateStr: 'מעודכן · v2.0',
    relatedStudyQuestion: 'כיצד הדהוד גופני יוצר אמפתיה קינסטטית חמה מבלי ליפול למיזוג רגשי מציף?',
    relatedStudyQuestionEn: 'How do mirror networks nurture kinesthetic empathy while keeping self-other clarity?',
    somaticPrinciple: 'טווח הזהב של אמפתיה קינסטטית מאפשר לקרוא את סימני הגוף של הפרטנר תוך עוגן נפרד ויציב.',
    somaticPrincipleEn: 'The golden mean of kinesthetic empathy reads partner somatic markers vividly while remaining rooted in personal ground.',
    authorReference: 'Gallese, Damasio & Dual-Brain EEG',
    summaryInsights: [
      'במחקרי Dual-Brain EEG נצפה סנכרון גלי מוח מובהק ברגעי זרימת משקל מאולתרת.',
      'סמנים סומטיים (Damasio) מספקים מצפן פנימי מהיר לזיהוי נינוחות או סיכון.',
      'ההבדל בין אמפתיה בריאה (Flow) להצפה (Over) תלוי בשמירה על עמוד שדרה עצמי.',
    ],
    summaryInsightsEn: [
      'Hyperscanning Dual-Brain EEG shows coupled neural rhythms during co-improvised movement.',
      'Somatic markers guide fast real-time navigation of safety and joy.',
      'Maintaining distinct grounding differentiates resonance (Flow) from enmeshment (Over).',
    ],
    messages: [
      {
        id: 'mv2-4-1',
        senderName: 'מדריך סומטי (ci-eye)',
        isGuide: true,
        text: 'גאלזה ודמאסיו מתארים כיצד הגוף חש את כוונת האחר מבפנים. איזה סמן סומטי בגופך מאותת לך מתי אתם מסונכרנים ומתי את/ה סופג/ת עומס שאינו שלך?',
        timeStr: '14:00',
        contextTip: 'נושא ליבה v2.0 · Gallese & Damasio',
      },
    ],
  },
  {
    id: 'inq-v2-5',
    title: 'פרדוקס ההסכמה, ידית הדלת ואנשים מקולפים',
    titleEn: 'Consent Paradox, the Door Handle & Peeled People',
    category: 'אתיקה וקילוף',
    categoryEn: 'Ethics & Keluf',
    subtitle: 'מרטין קיו, רוברט בליי ותרגיל קילוף התפוז של זוהר ר.',
    subtitleEn: 'Martin Keogh, Robert Bly, and Zohar R.’s Orange Peeling (Rega / Slicha / Shalom)',
    dateStr: 'מעודכן · v2.0',
    relatedStudyQuestion: 'מדוע שמירה על קליפות ההגנה הטבעיות ("אנשים מקולפים") ועל ידית הדלת הפתוחה מחזקות אינטימיות אמיתית?',
    relatedStudyQuestionEn: 'Why do honoring protective peels and keeping the exit "door handle" clear deepen authentic trust?',
    somaticPrinciple: 'זמינות מתמדת של יציאה ב״לא״ (ידית הדלת) וכבוד לקצב קילוף הדרגתי ("רגע / סליחה / שלום") הופכות את הקירבה לבחירה חופשית.',
    somaticPrincipleEn: 'Keeping an unobstructed "door handle" to exit plus honoring unhurried "Rega / Slicha / Shalom" regulation keeps closeness genuinely voluntary.',
    authorReference: 'מרטין קיו, רוברט בליי וזוהר ר.',
    summaryInsights: [
      'מרטין קיו: "לא" בהיר אינו סגירות אלא התנאי היחיד להיווצרות "כן" מלא.',
      'רוברט בליי: הלחץ לקלף את כולם ("אנשים מקולפים") באבחה גורם לנסיגה ופגיעות לא מוגנת.',
      'תרגיל קילוף התפוז מעניק מילים ושלבים פשוטים — רגע, סליחה, שלום — לוויסות עדין.',
    ],
    summaryInsightsEn: [
      'Martin Keogh: clear refusal unlocks authentic availability.',
      'Robert Bly critique: forced instant openness strips healthy protective skin.',
      'Keluf steps (Rega, Slicha, Shalom) turn micro-repair into everyday jam fluency.',
    ],
    messages: [
      {
        id: 'mv2-5-1',
        senderName: 'מדריך סומטי (ci-eye)',
        isGuide: true,
        text: 'בג׳אם הבא, נסה/י לשים לב אם תחושה של "ידית דלת פתוחה" וקיומה של מילת "רגע" או "סליחה" משנים את אומץ הסקרנות שלך.',
        timeStr: '16:40',
        contextTip: 'נושא ליבה v2.0 · Keogh · Bly · Zohar R.',
      },
    ],
  },
  {
    id: 'inq-v2-6',
    title: 'הג׳אם כדמוקרטיה תנועתית ו״טבעות בעץ״',
    titleEn: 'The Jam as Movement Democracy & "Rings in a Tree"',
    category: 'קהילה וזיקנה',
    categoryEn: 'Community & Aging',
    subtitle: 'חנה ארנדט על כוח בתיאום (Power-With), מלטשת הסלעים וקבלת גופים מגוונים',
    subtitleEn: 'Hannah Arendt’s Power-With, the community Rock Polisher & honoring aging wisdom',
    dateStr: 'מעודכן · v2.0',
    relatedStudyQuestion: 'איך הופכים חדר ג׳אם לדמוקרטיה תנועתית שמוקירה קצבים איטיים, בגרות ושונות גופנית?',
    relatedStudyQuestionEn: 'How can open jams embody democratic Power-With while cherishing aging bodies and slow tempos?',
    somaticPrinciple: 'כוח אמיתי ב־CI הוא Power-With (פעולה משותפת במרחב ציבורי שווה) המכבדת כל שכבת ניסיון וגיל כ"טבעות בעץ".',
    somaticPrincipleEn: 'Authentic power in CI is Arendt’s Power-With—democratic co-creation honoring every season and age like rings in a living tree.',
    authorReference: 'חנה ארנדט וקהילת הג׳אמים',
    summaryInsights: [
      'הג׳אם הוא "מלטשת סלעים" חברתית שמלטשת חיכוכים לקראת כבוד הדדי וזרימה.',
      'כוח משותף (Power-With) מפרק פערי ותק, מגדר והיררכיה סמויה של אקרובטיקה.',
      'דימוי "טבעות בעץ" מזמין חגיגה של איטיות, חוכמת פרקים ובגרות גופנית על המזרן.',
    ],
    summaryInsightsEn: [
      'A jam community functions like a gentle rock polisher smoothing ego edges into care.',
      'Power-With softens veteran-newcomer imbalances and performative pressure.',
      '"Rings in a Tree" welcomes mature joints and varied physical tempos equally.',
    ],
    messages: [
      {
        id: 'mv2-6-1',
        senderName: 'מדריך סומטי (ci-eye)',
        isGuide: true,
        text: 'לפי חנה ארנדט, כוח נולד רק כשאנשים פועלים יחד בהסכמה. כיצד תרמת לאחרונה לקצב שמכבד גם גופים מבוגרים, איטיים או זהירים בחדר?',
        timeStr: '18:20',
        contextTip: 'נושא ליבה v2.0 · Hannah Arendt · Rings in a Tree',
      },
    ],
  },
];

export const WEEKLY_SESSIONS_BASELINE: DaySessionData[] = [
  { dayLabel: 'א׳', dayLabelEn: 'Sun', hours: 1.5, depthRating: 4.5 },
  { dayLabel: 'ב׳', dayLabelEn: 'Mon', hours: 0.5, depthRating: 3.8 },
  { dayLabel: 'ג׳', dayLabelEn: 'Tue', hours: 2.0, depthRating: 4.9 },
  { dayLabel: 'ד׳', dayLabelEn: 'Wed', hours: 0.0, depthRating: 0.0 },
  { dayLabel: 'ה׳', dayLabelEn: 'Thu', hours: 1.8, depthRating: 4.6 },
  { dayLabel: 'ו׳', dayLabelEn: 'Fri', hours: 2.5, depthRating: 5.0 },
  { dayLabel: 'ש׳', dayLabelEn: 'Sat', hours: 1.2, depthRating: 4.2 },
];

export const BASELINE_MILESTONES: ProgressMilestone[] = [
  {
    id: 'm1',
    title: 'חוקר/ת הריקוד הקטן',
    titleEn: 'Small Dance Explorer',
    description: 'עמידה קשובה והבחנה במיקרו-התאמות השלד מול כוח המשיכה',
    descriptionEn: 'Practiced quiet standing and skeletal micro-adjustments with gravity',
    isUnlocked: true,
    unlockedDate: 'פעיל בגוף',
    unlockedDateEn: 'Embodied',
    category: 'מכניקה ותנועה',
    categoryEn: 'Mechanics & Behavior',
  },
  {
    id: 'm2',
    title: 'בהירות שני הנהרות וקילוף',
    titleEn: 'Two Rivers & Keluf Clarity',
    description: 'סימון 3 מצבי הזרוע ופעימות רגע / סליחה / שלום בחופשיות',
    descriptionEn: 'Practiced 3-arm non-verbal consent and Rega / Slicha / Shalom',
    isUnlocked: true,
    unlockedDate: 'פעיל בגוף',
    unlockedDateEn: 'Embodied',
    category: 'אתיקה ורגש',
    categoryEn: 'Ethics & Emotion',
  },
  {
    id: 'm3',
    title: 'טנסגריטי וספירלות קרקע',
    titleEn: 'Tensegrity & Floor Spirals',
    description: 'פיזור עומס רך לאדמה והמשכת תנופה במעבר משקל',
    descriptionEn: 'Spiraled weight cleanly into floor rebound without bracing',
    isUnlocked: true,
    unlockedDate: 'פעיל בגוף',
    unlockedDateEn: 'Embodied',
    category: 'מכניקה',
    categoryEn: 'Mechanics',
  },
  {
    id: 'm4',
    title: 'מבט Soft Focus ו־360°',
    titleEn: 'Soft Focus & 360° Skin',
    description: 'שמירת קשב היקפי פתוח דרך העור גם בתנועה מורכבת',
    descriptionEn: 'Sustained 360° dorsal skin listening across full room tempo',
    isUnlocked: false,
    category: 'תפיסה',
    categoryEn: 'Perception',
  },
];

const DAY_LABELS_HE = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
const DAY_LABELS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function buildRollingWeeklySessions(records: MovementRecord[]): DaySessionData[] {
  const now = new Date();
  const days: DaySessionData[] = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - offset);
    const startMs = d.getTime();
    const endMs = startMs + 24 * 60 * 60 * 1000;
    const dayRecords = records.filter((r) => r.timestampMs >= startMs && r.timestampMs < endMs);
    const hours = Number(
      dayRecords.reduce((sum, r) => sum + (r.durationMinutes || 0) / 60, 0).toFixed(1),
    );
    const depthRating = dayRecords.length
      ? Number(
          (
            dayRecords.reduce((sum, r) => {
              const bal = normalizeRecordAxes(r);
              const avgDev =
                (Math.abs(bal.mechanics) +
                  Math.abs(bal.perception) +
                  Math.abs(bal.behavior) +
                  Math.abs(bal.ethics)) /
                4;
              return sum + Math.max(1.5, Math.min(5, 5 - avgDev * 0.65));
            }, 0) / dayRecords.length
          ).toFixed(1),
        )
      : 0;
    const weekday = d.getDay();
    days.push({
      dayLabel: DAY_LABELS_HE[weekday],
      dayLabelEn: DAY_LABELS_EN[weekday],
      hours,
      depthRating,
    });
  }
  return days;
}

function computeTopRecurringParameters(
  records: MovementRecord[],
  resolveParam: (id: string) => import('../types/contactWays').MatrixParameter | undefined = getMatrixParameterById,
): RecurringParameterTrend[] {
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const recentWithFlags = records.filter(
    (r) => r.timestampMs >= cutoff && Array.isArray(r.flaggedParameters) && r.flaggedParameters.length > 0,
  );
  const source = recentWithFlags.length
    ? recentWithFlags
    : records.filter((r) => Array.isArray(r.flaggedParameters) && r.flaggedParameters.length > 0);

  const counts = new Map<
    string,
    { total: number; states: Record<AxisRegulationState, number> }
  >();

  source.forEach((rec) => {
    rec.flaggedParameters?.forEach((fp) => {
      const existing = counts.get(fp.paramId) || {
        total: 0,
        states: { under: 0, flow: 0, over: 0 },
      };
      existing.total += 1;
      existing.states[fp.state] = (existing.states[fp.state] || 0) + 1;
      counts.set(fp.paramId, existing);
    });
  });

  const ranked: RecurringParameterTrend[] = [];
  counts.forEach((stats, paramId) => {
    const param = resolveParam(paramId);
    if (!param) return;
    let dominantState: AxisRegulationState = 'flow';
    if (stats.states.under > stats.states.flow && stats.states.under >= stats.states.over) {
      dominantState = 'under';
    } else if (stats.states.over > stats.states.flow && stats.states.over > stats.states.under) {
      dominantState = 'over';
    }
    ranked.push({
      param,
      count: stats.total,
      dominantState,
    });
  });

  return ranked.sort((a, b) => b.count - a.count).slice(0, 3);
}

export function calculateSomaticProgress(
  records: MovementRecord[],
  profile: DancerProfile,
  resolveParam: (id: string) => import('../types/contactWays').MatrixParameter | undefined = getMatrixParameterById,
): SomaticProgress {
  const count = Math.max(records.length, 1);
  const avg = (getter: (r: MovementRecord) => number, fallback: number) =>
    records.length === 0
      ? fallback
      : Math.min(100, Math.max(0, (records.reduce((s, r) => s + getter(r), 0) / count) * 10));

  const normalizedList = records.map(normalizeRecordAxes);
  const avgBal = (axis: ReflectionAxisId): number =>
    normalizedList.length === 0
      ? 0
      : clampBalance(normalizedList.reduce((sum, b) => sum + b[axis], 0) / normalizedList.length);

  const axisBalances: AxisBalances = {
    mechanics: avgBal('mechanics'),
    perception: avgBal('perception'),
    behavior: avgBal('behavior'),
    ethics: avgBal('ethics'),
  };

  const attunementScore = avg((r) => r.attunementLevel, 88);
  const weightShareScore = avg((r) => r.weightSharingLevel, 84);
  const boundaryScore = avg((r) => r.boundaryClarityLevel, 92);
  const fallingMomentumScore = avg((r) => r.fallingMomentumLevel, 86);
  const groundingScore = avg((r) => r.groundingLevel, 90);
  const nonVerbalScore = avg((r) => r.tactileAttentionLevel, 90);

  const overallIndex =
    (attunementScore +
      weightShareScore +
      boundaryScore +
      fallingMomentumScore +
      groundingScore +
      nonVerbalScore) /
    6;

  return {
    attunementScore,
    weightShareScore,
    boundaryScore,
    fallingMomentumScore,
    groundingScore,
    nonVerbalScore,
    overallIndex,
    axisBalances,
    topRecurringParameters: computeTopRecurringParameters(records, resolveParam),
    levelTitle: profile.levelTitle,
    levelTitleEn: 'Integrative Presence — Here & Now Flow',
    nextLevelTitle: 'הקשבה רב-שכבתית ומחקר סומטי עמוק',
    nextLevelTitleEn: 'Multi-Axis Embodied Research',
    levelProgressPct: Math.min(99, Math.round(54 + records.length * 6.5)),
    textualNarrative:
      'מפת הנוכחות מראה יציבות שלדית נעימה בציר האתיקה והתפיסה, לצד סקרנות פעילה בדינמיקת המשקל והתנופה (Under ↔ Flow ↔ Over).',
    textualNarrativeEn:
      'Presence map highlights grounded clarity across Ethics and Perception, with lively curiosity tuning Mechanics and LMA dynamics.',
    weeklySessions: buildRollingWeeklySessions(records),
    milestones: BASELINE_MILESTONES.map((m) =>
      m.id === 'm4' && records.length >= 5
        ? { ...m, isUnlocked: true, unlockedDate: 'פעיל לאחרונה', unlockedDateEn: 'Recently active' }
        : m,
    ),
  };
}

export const SOMATIC_GUIDE_TOPICS: SomaticGuideTopic[] = [
  // LENS 1: Philosophy & Architecture
  {
    id: 'GUIDE_APP_OVERVIEW',
    guideSection: 'philosophy',
    titleHe: 'מדריך EYE-on-CI · מלווה למידה דיגיטלי ומבנה המטריצה',
    titleEn: 'EYE-on-CI · Digital Learning Companion & Matrix Architecture',
    subtitleHe: 'מלווה למידה דיגיטלי ל-4 צירים וסטי פרמטרים מרובים (Schema v2) במודל Under ↔ Flow ↔ Over',
    subtitleEn: 'A digital learning companion for multi-set 4-axis matrices (Schema v2) in Under ↔ Flow ↔ Over',
    goalHe: 'להעניק לרקדנים ומדריכים שפה גופנית רגישה ונטולת שיפוטיות המבחינה בין תת-ויסות (Under) לעודף (Over), עם אפשרות לבחור סט צירים ופרמטרים מותאם אישית.',
    goalEn: 'Offer dancers and teachers a compassionate qualitative compass distinguishing Under-response from Over-response, with selectable 4-axis parameter sets.',
    mechanismHe: 'מאגר פרמטרים אחוד (120+ מושגים, ניתן להרחבה עד 300) וסטי 4 צירים מרובים (Schema v2) בעלי 3 רמות (היכרות · הרחבה · חקר) לפי מכסות הסט הנבחר ומחוון Under (-5) ↔ Flow (0) ↔ Over (+5).',
    mechanismEn: 'Unified parameter pool (120+ concepts, expandable up to 300) and multiple 4-axis sets (Schema v2) with 3 dynamic tiers (Intro · Expansion · Research) and Under (-5) ↔ Flow (0) ↔ Over (+5) sliders.',
    explanationHe:
      'במקום לדרג תנועה מ־1 עד 10, EYE-on-CI רואה כל אתגר בקונטקט דרך שתי נטיות קוטביות: תת-תגובה (Under — החזקה, קפיאה, ריצוי, ניתוק) או תגובת יתר (Over — קריסה, הצפה, דחיפה, משטור נוקשה). נקודת האיזון היא מרכז ה־Flow (0) — נוכחות ערה, קשובה וזורמת.\n\nמבנה נתונים מאוחד (Schema v2), ריבוי שפות וסטי 4 צירים מרובים:\nהאפליקציה מסתנכרנת מול מאגר פרמטרים אחוד (120+ מושגים, ניתן להרחבה עד 300) ומציגה בכל עת סט פעיל בן 4 צירים בצבעים קבועים (מכניקה, סומטיקה/תפיסה, יחסים/זמן, יצירה/אתיקה). ממשק האפליקציה זמין ב־10 שפות, והסטים תומכים בתרגומים רב-לשוניים (Schema v2) המגיעים מאפליקציית המטריצה — עם גיבוי אוטומטי לאנגלית עבור מושגים שטרם תורגמו. ניתן להחליף סט צירים ופרמטרים בכל עת ממסך "פרופיל ← סט צירים ופרמטרים פעיל" או לייבא קובץ JSON מאוחד (eye-on-ci-all-sets-*.json). מעבר בין סטים שומר במלואו על כל ההיסטוריה, היומנים והרפלקציות הקודמות בזכות מזהי פרמטרים קנוניים אחידים.\n\nארבעת צירי ברירת המחדל:\n• המכניקה והפיזיקה — העברת משקל, נקודת מגע מתגלגלת, השתרשות, שחרור משקל ויישור שלדי.\n• המגע, התכווננות ותפיסה — העור כאיבר חישה, עקיבה והובלה, נוכחות וקשב טקטילי.\n• הזמן, התפתחות ולמידה — גישוש והזמנה, אמנות ההמתנה, פרידה וסגירה ושאלת מחקר.\n• האתיקה, גבולות, רגש ומבני כוח — אחריות עצמית, היכולת לומר "לא", "כן" שלם והסכמה מתחדשת.\n\nבמסך התיעוד מוצג בכל רגע ציר אחד להתמקדות רגועה, ומתחתיו רמת "היכרות" לצד כפתור קטן "הרחב עוד" החושף בהדרגה גם את רמות ההרחבה והחקר בהתאם למכסות הסט הפעיל.',
    explanationEn:
      'Rather than grading movement 1–10, EYE-on-CI recognizes two polar tendencies: Under-regulation (bracing, freeze, appeasement) or Over-regulation (weight dumping, flooding, rigid control). Poise lives at the central Flow ring (0).\n\nUnified Multi-Set Architecture (Schema v2) & 10-Language Support:\nThe app syncs with a unified parameter pool (120+ concepts, expandable up to 300) and projects an active 4-axis set with fixed slot colors (Mechanics, Somatic/Touch, Relational/Time, Creative/Ethics). The interface is available in 10 languages, and sets read multilingual Schema v2 translations authored in the Somatic Matrix app with automatic English fallback when a concept is not yet translated. You can switch active sets anytime under "Profile → Active Axis & Parameter Set" or load an exported JSON bundle (eye-on-ci-all-sets-*.json). Switching sets preserves 100% of your prior journal entries and reflections thanks to canonical parameter IDs.\n\nThe 4 Default System Axes:\n• Advanced Mechanics & Physics — Weight Sharing, Rolling Point of Contact, Earth Body, Yielding, Skeletal Alignment.\n• Touch, Attunement & Perception — Skin as a Sensing Organ, Pacing & Leading, Presence, Tactile Attention.\n• Time, Evolution & Behavioral Learning — Invitation, Art of Waiting, Decelerando, Physical Inquiry.\n• Ethics, Boundaries, Emotion & Power Dynamics — First Rule of CI, Power of No, Wholehearted Yes, Continuous Consent.\n\nIn +Log, one axis is shown at a time for calm focus, starting with Intro alongside a compact "Expand more" button that progressively reveals Expansion and Research tiers according to your active set quotas.',
    ratingLevels: [],
    practicalTipsHe: [
      'אין צורך למלא הכל: בחר ציר אחד שנגע בך היום, פתח את רמת "היכרות" והתמקד בפרמטר הראשון — השתמש בחץ הקטן למעבר לפרמטר הבא בעוד שאר הפרמטרים מיטשטשים בעדינות ברקע.',
      'לחץ על שם הסט הפעיל בראש האפליקציה או במסך הפרופיל כדי לעבור בין סטים שונים של 4 צירים ופרמטרים מבלי לאבד היסטוריה ולראות באילו שפות תוכן הסט מתורגם.',
      'בחירת השפה בראש האפליקציה (מתוך 10 שפות) מועברת אוטומטית דרך ?lang= גם כשעוברים למטריצה הסומטית או לארכיון הידע.',
      'להתקנת קיצור דרך בנייד: לחץ על "התקנת קיצור דרך למסך הבית" במסך הראשי — ההתקנה משתמשת ישירות בכתובת הפעילה של האפליקציה (ב־Safari דרך שתף ← הוסף למסך הבית, ובאנדרואיד דרך Chrome ← התקן אפליקציה).',
    ],
    practicalTipsEn: [
      'No need to log everything: pick one axis that stood out today, open Intro and focus on the first parameter — use the small arrow to step to the next parameter while the rest gently blurs.',
      'Tap the active set badge in the header or go to Profile to switch between multiple 4-axis sets without losing any history and view available content languages per set.',
      'Your selected UI language (from 10 supported languages) is automatically forwarded via ?lang= when opening the Somatic Matrix or Knowledge Archive.',
      'To install on mobile: tap "Install Shortcut to Home Screen" on the Home screen — it installs directly from the live app URL (Safari Share → Add to Home Screen, or Chrome → Install app).',
    ],
    quickActions: [
      { labelHe: 'איך מתחילים? הדרכה קצרה', labelEn: 'How to Begin? Quick Guide', target: 'onboarding_guide', accentColor: '#0F766E' },
      { labelHe: 'התחל תיעוד עכשיו (+תעוד)', labelEn: 'Start Reflection (+Log)', target: 'reflection', reflectionMode: 'quick', accentColor: '#0D9488' },
      { labelHe: 'כאן ועכשיו + תרגול מותאם', labelEn: 'Here & Now + Smart Score', target: 'progress', accentColor: '#0369A1' },
      { labelHe: 'אפשרויות שמירה (מקומי / ענן)', labelEn: 'Storage Options', target: 'storage', accentColor: '#B45309' },
    ],
  },
  {
    id: 'GUIDE_STRUCTURE_MAP',
    guideSection: 'philosophy',
    titleHe: '4 מסלולי השימוש באפליקציה',
    titleEn: 'The 4 Guided User Tracks',
    subtitleHe: 'כאן ועכשיו · +תעוד לפי המטריצה · יומן ומגמות · חקר ומאגר ידע',
    subtitleEn: 'Here & Now · Matrix +Log · Movement Journal · Inquiry & Knowledge Base',
    explanationHe:
      '• מסלול 1 (כאן ועכשיו): צ׳ק-אין תחושתי קצר, תרגולי Scores מונחים, והדפסת תוצרים פיזיים לשיעור (כרטיסיות PDF מצורפות ומחולל קלפי רפלקציה וציטוטים מתוך הסט הפעיל בצבעוניות פשוטה המותאמת גם לשחור-לבן) — לצד כפתור "הרחבה" לחשיפת כרטיסיות הסקרנות, הכוונה, מפת הנוכחות והרגעים התומכים.\n• מסלול 2 (+תעוד): התבוננות שקטה בציר אחד בכל פעם מתוך 4 צירי המטריצה (3 פרמטרים ראשונים כברירת מחדל לצד כפתור "הרחב עוד" לחשיפת הרחבה וחקר), הזזת מחוון עדין לכל פרמטר וכתיבת הערות ותובנת מפתח.\n• מסלול 3 (יומן תנועה): היסטוריית מפגשים עם תפריט חיפוש וסינון משולב בכותרת, מפת 4 הצירים (Under ↔ Flow ↔ Over) וזיהוי פרמטרים חוזרים ב־30 הימים האחרונים.\n• מסלול 4 (חקר): גישה ישירה לחקר המטריצה ולמאגר הידע, לצד כרטיסיות לימוד ודיאלוגים מבוססי מחקר.',
    explanationEn:
      '• Track 1 (Here & Now): compact somatic check-in, guided Scores, and Physical Class Printables (attached PDF decks + custom Reflection & Quotation card builder from your active set in simple print-safe color & B&W) — with an Expand toggle revealing curiosity cards, intentions, presence map, and supportive moments.\n• Track 2 (+Log): calm focus on one axis at a time across the 4 Matrix axes (showing 3 core Intro parameters by default with an "Expand more" button for Expansion and Research), per-concept sliders, and session notes.\n• Track 3 (Movement Journal): session history with an integrated header search & filter menu, 4-Axis Presence Map, and Top Recurring Parameters over the past 30 days.\n• Track 4 (Inquiries): direct access to the Matrix Explorer and Knowledge Base alongside research-grounded study dialogues.',
    ratingLevels: [],
    practicalTipsHe: [
      'בשלב "פרטי מפגש ותובנות" בתוך +תעוד תראה את שמות הצירים והפרמטרים שסימנת ותוכל ללחוץ עליהם כדי לשלב אותם מיד בהערות.',
    ],
    practicalTipsEn: [
      'In Session Details & Insights inside +Log, your touched Matrix axes and concepts appear as clickable chips you can insert directly into your notes.',
    ],
    quickActions: [
      { labelHe: 'יומן התנועה ומגמות 30 יום', labelEn: 'Journal & 30-Day Trends', target: 'records', accentColor: '#0369A1' },
      { labelHe: 'פתח מרחב חקר ומאגר ידע', labelEn: 'Open Inquiries & Knowledge Base', target: 'inquiries', accentColor: '#0F766E' },
    ],
  },

  // LENS 2: 4 Macro-Axes & 120 Concepts Hierarchical Matrix
  {
    id: 'AXIS_MECHANICS',
    guideSection: 'axes_matrix',
    titleHe: 'המכניקה והפיזיקה (30 מושגים)',
    titleEn: 'Advanced Mechanics & Physics (30 Concepts)',
    subtitleHe: 'מנתח את ההיענות לכוחות הפיזיקליים, לביו-מכניקה השלדית ולבינה הגופנית של הרקדן',
    subtitleEn: 'Physical forces, skeletal biomechanics, and embodied intelligence (Intro 1–3 · Advanced 4–8 · Research 9–30)',
    axisType: 'mechanics',
    explanationHe:
      'מנתח את ההיענות לכוחות הפיזיקליים, לביו-מכניקה השלדית ולבינה הגופנית של הרקדן (30 מושגים: היכרות 1–3, מתקדם 4–8, חקר 9–30).\n• היכרות: העברת משקל (Weight Sharing), נקודת מגע מתגלגלת (Rolling Point of Contact), השתרשות (Earth Body).\n• מתקדם: שחרור משקל (Yielding), יישור שלדי, כוחות דחיסה וגזירה, ספירלה ומומנטום, מרכז כובד ורצפה כפרטנר.\n• חקר: 22 מושגי עומק בביו-מכניקה, הריקוד הקטן, גלגול בטוח, משקל נגדי וטנסגריטי.',
    explanationEn:
      'Examines physical forces, skeletal biomechanics, and embodied intelligence across 30 tiered concepts (Intro 1–3, Advanced 4–8, Research 9–30).\n• Intro: Weight Sharing, Rolling Point of Contact, Earth Body.\n• Advanced: Yielding, Skeletal Alignment, Compression & Shear, Spiral Momentum, Floor as Partner.\n• Research: 22 deeper biomechanical concepts including Small Dance, Counterbalance, and Tensegrity.',
    ratingLevels: [
      { range: 'Under (-5..-1)', labelHe: 'תת-תגובה: החזקה עצמית וניתוק', labelEn: 'Under-Response: Self-Holding & Bracing', descriptionHe: 'החזקה עצמית, פרטנר "קל" מדי, נקודה סטטית והסתמכות על כוח שרירי מתיש.', descriptionEn: 'Holding own weight tightly, static contact point, and muscular resistance.', color: '#B45309' },
      { range: 'Flow (0)', labelHe: 'תגובה אינטגרטיבית (Flow)', labelEn: 'Integrative Flow', descriptionHe: 'משקל רספונסיבי, נקודת מגע מתגלגלת ונושמת, השתרשות והעברת עומסים דרך העצמות.', descriptionEn: 'Responsive weight sharing, rolling contact point, and skeletal load transfer.', color: '#0F766E' },
      { range: 'Over (+1..+5)', labelHe: 'תגובת יתר: קריסה ודחיפה כוחנית', labelEn: 'Over-Response: Collapse & Forceful Push', descriptionHe: 'קריסה והפלת משקל פתאומית, "דבק" המונע גלגול נזיל ודחיפה חודרנית.', descriptionEn: 'Sudden weight dumping, sticky pressure blocking rolling, and forceful pushing.', color: '#BE123C' },
    ],
    practicalTipsHe: [
      'התחילו ב-3 מושגי ההיכרות (העברת משקל, נקודת מגע מתגלגלת, השתרשות) והמשיכו למתקדם ולחקר לפי הסקרנות.',
    ],
    practicalTipsEn: [
      'Begin with the 3 Intro concepts (Weight Sharing, Rolling Point, Earth Body) and open Advanced or Research as curiosity grows.',
    ],
    quickActions: [
      { labelHe: 'פתח טיימר הריקוד הקטן', labelEn: 'Launch Small Dance', target: 'score', scoreId: 'small_dance', accentColor: '#0F766E' },
      { labelHe: 'תעד בציר המכניקה והפיזיקה', labelEn: 'Log Mechanics & Physics', target: 'reflection', reflectionMode: 'deep', accentColor: '#0F766E' },
    ],
  },
  {
    id: 'AXIS_PERCEPTION',
    guideSection: 'axes_matrix',
    titleHe: 'המגע, התכווננות ותפיסה (30 מושגים)',
    titleEn: 'Touch, Attunement & Perception (30 Concepts)',
    subtitleHe: 'עוסק בטכניקות הפנימיות, ברשתות הקשב ובמגע כערוץ חווייתי וקוגניטיבי',
    subtitleEn: 'Internal techniques, attention networks, and touch as an experiential and cognitive channel',
    axisType: 'perception',
    explanationHe:
      'עוסק בטכניקות הפנימיות, ברשתות הקשב ובמגע כערוץ חווייתי וקוגניטיבי (30 מושגים: היכרות 1–3, מתקדם 4–8, חקר 9–30).\n• היכרות: העור כאיבר חישה, עקיבה והובלה (Pacing & Lead), נוכחות ברגע (Presence).\n• מתקדם: קשב טקטילי, כוונון פנימי (Tuning In), הפיכות המגע, אמפתיה קינסטטית וראייה היקפית (Soft Focus).\n• חקר: 22 מושגי עומק בתפיסה חישתית, הקשבה נוזלית, טונוס דיאלוגי והישות השלישית.',
    explanationEn:
      'Maps internal techniques, attention networks, and touch as an experiential channel across 30 tiered concepts (Intro 1–3, Advanced 4–8, Research 9–30).\n• Intro: Skin as a Sensing Organ, Pacing & Leading, Presence.\n• Advanced: Tactile Attention, Tuning In, Reversibility of Touch, Kinesthetic Empathy, Soft Focus.\n• Research: 22 deeper perceptual concepts including fluid listening and the Third Entity.',
    ratingLevels: [
      { range: 'Under (-5..-1)', labelHe: 'תת-תגובה: מעטפת אטומה ופסיביות', labelEn: 'Under-Response: Closed Barrier & Passivity', descriptionHe: 'העור כמעטפת אטומה, פסיביות ללא הצעת כיוון וקשב מפוזר או נודד.', descriptionEn: 'Skin as closed barrier, passive waiting without direction, and scattered focus.', color: '#B45309' },
      { range: 'Flow (0)', labelHe: 'תגובה אינטגרטיבית (Flow)', labelEn: 'Integrative Flow', descriptionHe: 'עור רגיש הקורא את הפרטנר והרצפה, חילופין נזילים של הובלה ועקיבה ועיגון ב"כאן ועכשיו".', descriptionEn: 'Sensitive skin reading partner and floor, fluid pacing & leading, and somatic presence.', color: '#0F766E' },
      { range: 'Over (+1..+5)', labelHe: 'תגובת יתר: הובלה רודנית והצפה', labelEn: 'Over-Response: Rigid Leading & Flooding', descriptionHe: 'הובלה רודנית ונוקשה, קשב חודרני ומציף ("סינוור") וטשטוש גבולות רגשי.', descriptionEn: 'Domineering rigid lead, intrusive attention, and emotional enmeshment.', color: '#0369A1' },
    ],
    practicalTipsHe: [
      'בצעו 4 דקות של כוונון סנסורי לפני כניסה לריקוד כדי להעביר את הקשב אל העור ואל הראייה ההיקפית.',
    ],
    practicalTipsEn: [
      'Run the 4-minute Sensory Tuning checklist before entering the dance to shift attention into skin and soft focus.',
    ],
    quickActions: [
      { labelHe: 'הפעל כוונון סנסורי 4 דק׳', labelEn: 'Launch 4-Min Tuning', target: 'score', scoreId: 'sensory_tuning', accentColor: '#0369A1' },
      { labelHe: 'תעד בציר המגע והתפיסה', labelEn: 'Log Touch & Perception', target: 'reflection', reflectionMode: 'deep', accentColor: '#0369A1' },
    ],
  },
  {
    id: 'AXIS_BEHAVIOR',
    guideSection: 'axes_matrix',
    titleHe: 'הזמן, התפתחות ולמידה (30 מושגים)',
    titleEn: 'Time, Evolution & Behavioral Learning (30 Concepts)',
    subtitleHe: 'מנתח את מבנה התהליך הפדגוגי, למידה אוטונומית (Heutagogy) והתפתחות במעגל החיים',
    subtitleEn: 'Pedagogical structure, autonomous learning (Heutagogy), and lifecycle evolution',
    axisType: 'behavior',
    explanationHe:
      'מנתח את מבנה התהליך הפדגוגי, למידה אוטונומית (Heutagogy) והתפתחות במעגל החיים (30 מושגים: היכרות 1–3, מתקדם 4–8, חקר 9–30).\n• היכרות: גישוש והזמנה (Invitation), אמנות ההמתנה, פרידה וסגירה (Decelerando).\n• מתקדם: שאלת מחקר גופנית, זמן גוף מול זמן שעון, למידה עצמאית, הפסקה כאינטגרציה והשתהות.\n• חקר: 22 מושגי עומק בהתפתחות ארוכת-טווח, "טבעות בעץ", ארכיטיפים של למידה ודיאגנוזה אישית.',
    explanationEn:
      'Examines pedagogical flow, autonomous learning (Heutagogy), and lifecycle growth across 30 tiered concepts (Intro 1–3, Advanced 4–8, Research 9–30).\n• Intro: Invitation, The Art of Waiting, Decelerando.\n• Advanced: Physical Inquiry, Body Time vs. Clock Time, Autonomous Learning, Integration Pauses.\n• Research: 22 longitudinal growth concepts including Rings in the Tree and Personal Diagnosis.',
    ratingLevels: [
      { range: 'Under (-5..-1)', labelHe: 'תת-תגובה: פסיביות ושחזור הרגלים', labelEn: 'Under-Response: Passivity & Habitual Autopilot', descriptionHe: 'המתנה פסיבית ללא סימון כוונה, ניתוק פתאומי ושחזור אוטומטי של הרגלים ישנים.', descriptionEn: 'Passive waiting without signaling intention, abrupt exits, and repeating old habits.', color: '#B45309' },
      { range: 'Flow (0)', labelHe: 'תגובה אינטגרטיבית (Flow)', labelEn: 'Integrative Flow', descriptionHe: 'הצעות תנועה עדינות המאפשרות בחירה, ערנות מלאה בתוך השקט, שאלת מחקר ואינטגרציה.', descriptionEn: 'Gentle invitations allowing choice, alert stillness, focused physical inquiry, and integration.', color: '#0F766E' },
      { range: 'Over (+1..+5)', labelHe: 'תגובת יתר: דחיפות וניתוח-יתר', labelEn: 'Over-Response: Urgency & Over-Analysis', descriptionHe: 'פלישה כוחנית, פחד מרגעי שקט, קושי להיפרד וניתוח-יתר המשתק ספונטניות.', descriptionEn: 'Forceful intrusion, fear of stillness, difficulty parting, and paralyzing over-analysis.', color: '#BE123C' },
    ],
    practicalTipsHe: [
      'נהלו את המפגש במודל התלת-שלבי: כוונה וגבולות (5 דק׳), חקירה גופנית (10 דק׳), ורפלקציה ואינטגרציה (5 דק׳).',
    ],
    practicalTipsEn: [
      'Structure practice with the 3-Phase Model: Intention & Boundaries (5m), Embodied Inquiry (10m), Integration (5m).',
    ],
    quickActions: [
      { labelHe: 'הפעל טיימר מרפאת 20 דקות', labelEn: 'Start 20-Min Clinic Timer', target: 'score', scoreId: 'clinic_1on1', accentColor: '#B45309' },
      { labelHe: 'תעד בציר הזמן והלמידה', labelEn: 'Log Time & Learning', target: 'reflection', reflectionMode: 'deep', accentColor: '#B45309' },
    ],
  },
  {
    id: 'AXIS_ETHICS',
    guideSection: 'axes_matrix',
    titleHe: 'האתיקה, גבולות, רגש ומבני כוח (30 מושגים)',
    titleEn: 'Ethics, Boundaries, Emotion & Power Dynamics (30 Concepts)',
    subtitleHe: 'עוסק בבניית אמון, מניעת פגיעה, ניווט פערי סמכות וממדים רגשיים, פוליטיים וקהילתיים',
    subtitleEn: 'Trust building, harm prevention, power dynamics, emotion, and community ethics',
    axisType: 'ethics',
    explanationHe:
      'עוסק בבניית אמון, מניעת פגיעה, ניווט פערי סמכות וממדים רגשיים, פוליטיים וקהילתיים (30 מושגים: היכרות 1–3, מתקדם 4–8, חקר 9–30).\n• היכרות: אחריות עצמית (החוק הראשון), היכולת לומר "לא", אמירת "כן" שלם.\n• מתקדם: הסכמה מפורשת ומתחדשת, תיקון וסליחה ("רגע, סליחה, שלום"), מטאפורת הדלת, בהירות גבול והקשבה רגשית.\n• חקר: 22 מושגי עומק בנטרול פערי כוח, אתיקה קהילתית, פגיעות מודעת ופוליטיקה של מגע.',
    explanationEn:
      'Brings ethics, boundaries, emotion, and power dynamics into somatic practice across 30 tiered concepts (Intro 1–3, Advanced 4–8, Research 9–30).\n• Intro: First Rule of CI, The Power of No, Wholehearted Yes.\n• Advanced: Explicit & Continuous Consent, Rupture & Repair (Rega, Slicha, Shalom), The Internal Latch, Boundary Clarity.\n• Research: 22 deeper ethical concepts including power asymmetries and community stewardship.',
    ratingLevels: [
      { range: 'Under (-5..-1)', labelHe: 'תת-תגובה: ויתור על גבול וריצוי', labelEn: 'Under-Response: Boundary Surrender & Appeasement', descriptionHe: 'ויתור על הגבול האישי, קושי לומר "לא", "כן" מזויף מתוך ריצוי או עטיית שריון הגנתי.', descriptionEn: 'Giving up personal boundaries, fear of saying "No", appeasement, or defensive armoring.', color: '#B45309' },
      { range: 'Flow (0)', labelHe: 'תגובה אינטגרטיבית (Flow)', labelEn: 'Integrative Flow', descriptionHe: 'אחריות עצמית מלאה, אמירת "לא" שקטה ובוטחת המזינה "כן" שלם, הסכמה מתחדשת וחמלה.', descriptionEn: 'Full self-responsibility, calm "No" nurturing wholehearted "Yes", continuous consent, and repair.', color: '#0F766E' },
      { range: 'Over (+1..+5)', labelHe: 'תגובת יתר: נוקשות, משטור ופטרונות', labelEn: 'Over-Response: Policing, Rigidity & Paternalism', descriptionHe: 'שימוש ב"לא" ככלי תוקפני, אפוטרופסות פטרונית, אווירת פיקוח או פרימת גבולות מציפה.', descriptionEn: 'Aggressive boundary weaponization, paternalistic control, or overwhelming boundary dissolution.', color: '#BE123C' },
    ],
    practicalTipsHe: [
      'זכרו את מטאפורת הדלת: הידית ממוקמת תמיד בצד הפנימי של הגוף, ותרגול "רגע, סליחה, שלום" מחזיר ביטחון.',
    ],
    practicalTipsEn: [
      'Remember the Internal Latch: the door handle is always on the inside, and "Rega, Slicha, Shalom" restores safety.',
    ],
    quickActions: [
      { labelHe: 'סימולטור שני הנהרות', labelEn: 'Two Rivers Simulator', target: 'score', scoreId: 'two_rivers', accentColor: '#BE123C' },
      { labelHe: 'הפעל תרגול קילוף התפוז', labelEn: 'Launch Keluf Score', target: 'score', scoreId: 'keluf', accentColor: '#B45309' },
    ],
  },

  // LENS 3: Interactive Guided Scores Library
  {
    id: 'SCORE_SMALL_DANCE',
    guideSection: 'scores',
    titleHe: '1. הריקוד הקטן (The Small Dance · פקסטון)',
    titleEn: '1. The Small Dance (Steve Paxton)',
    subtitleHe: 'טיימר מודרך בן 4 שלבים עם מדריך נשימה ופעמון עדין',
    subtitleEn: '4-stage guided standing score with breathing aura & soft chimes',
    explanationHe:
      'מכוונן את השלד בעמידה שקטה לחישת המיקרו-רפלקסים מול כוח המשיכה לפני תחילת מגע.',
    explanationEn:
      'Calibrates skeletal reflexes in quiet standing so you feel earth support before initiating weight contact.',
    ratingLevels: [],
    practicalTipsHe: ['הפעל בכל פתיחת בוקר או בכניסה לג׳אם ערב.'],
    practicalTipsEn: ['Run whenever entering a quiet morning warm-up or studio jam.'],
    quickActions: [
      { labelHe: 'הפעל את הריקוד הקטן עכשיו', labelEn: 'Launch Small Dance Timer', target: 'score', scoreId: 'small_dance', accentColor: '#0F766E' },
    ],
  },
  {
    id: 'SCORE_SENSORY_TUNING',
    guideSection: 'scores',
    titleHe: '2. צ׳ק-ליסט כוונון סנסורי 4 דקות',
    titleEn: '2. Sensory Tuning-In Checklist (4 Min)',
    subtitleHe: 'כבידה (1m) → 90% מים (1m) → עור 360° (1m) → ראיית Soft Focus (1m)',
    subtitleEn: 'Gravity (1m) → 90% Water (1m) → 360° Skin (1m) → Soft Focus (1m)',
    explanationHe:
      'ארבע דקות של מעבר שיטתי מתודעת משימות צרה להקשבה נוזלית והיקפית.',
    explanationEn:
      'Four continuous minutes shifting deliberately from narrow task focus into fluid panoramic perception.',
    ratingLevels: [],
    practicalTipsHe: ['שימושי במיוחד כשהגענו לג׳אם ישר מיום עבודה מנטלי.'],
    practicalTipsEn: ['Ideal when arriving straight from analytical desk work onto mats.'],
    quickActions: [
      { labelHe: 'הפעל כוונון 4 דקות', labelEn: 'Launch Sensory Tuning', target: 'score', scoreId: 'sensory_tuning', accentColor: '#0369A1' },
    ],
  },
  {
    id: 'SCORE_TWO_RIVERS',
    guideSection: 'scores',
    titleHe: '3. תרגול "שני הנהרות" ו־3 מצבי הזרוע (קיו)',
    titleEn: '3. Two Rivers Non-Verbal Consent Trainer',
    subtitleHe: 'סימולטור והנחיה זוגית ליד פתוחה (כן) · אמה מורמת (המתן) · כף יד מושטת (לא)',
    subtitleEn: 'Interactive Open Palm (Yes) · Raised Forearm (Wait) · Extended Palm (No)',
    explanationHe:
      'מאמן תקשורת הסכמה מהירה, מכובדת ונטולת מבוכה דרך שלושה אותות גוף מוסכמים.',
    explanationEn:
      'Builds instant fluency across three clean arm signals so boundary changes require zero apology.',
    ratingLevels: [],
    practicalTipsHe: ['לחץ על שלושת הכרטיסים האינטראקטיביים בתוך הטיימר לתרגול מהיר בזוגות.'],
    practicalTipsEn: ['Tap through the 3 interactive arm cards inside the modal while practicing in pairs.'],
    quickActions: [
      { labelHe: 'פתח סימולטור שני הנהרות', labelEn: 'Launch Two Rivers Trainer', target: 'score', scoreId: 'two_rivers', accentColor: '#BE123C' },
    ],
  },
  {
    id: 'SCORE_KELUF',
    guideSection: 'scores',
    titleHe: '4. "קילוף התפוז" (Keluf · Zohar R.)',
    titleEn: '4. Orange Peeling (Keluf · Zohar R.)',
    subtitleHe: '5 פעימות: קילוף מניירות · חישת פלחים · רגע · סליחה · שלום',
    subtitleEn: '5 Pulses: Peel · Segments · Rega · Slicha · Shalom',
    explanationHe:
      'מסגרת רכה לחשיפת מגע אותנטי ללא צורך ב"רקדנות" מרשימה, תוך מתן מקום ברור להפסקת ויסות.',
    explanationEn:
      'A gentle partner score peeling performative pressure and welcoming clear Rega/Slicha recovery pauses.',
    ratingLevels: [],
    practicalTipsHe: ['תעד בסיום איזה שלב מקילוף התפוז ליווה את המפגש בתוך +תעוד.'],
    practicalTipsEn: ['Log which Keluf pulse colored your duet inside +Log afterward.'],
    quickActions: [
      { labelHe: 'הפעל תרגול קילוף התפוז', labelEn: 'Launch Keluf Score', target: 'score', scoreId: 'keluf', accentColor: '#B45309' },
    ],
  },
  {
    id: 'SCORE_LMA_RESILIENCY',
    guideSection: 'scores',
    titleHe: '5. זיקות לאבאן לוויסות רגשי (Tsachor & Shafir)',
    titleEn: '5. LMA Emotional Resiliency (Dynamic)',
    subtitleHe: 'מתאים את הרצף חי לפי הטון שלך ב"כאן ועכשיו"',
    subtitleEn: 'Automatically tailored to your active Here & Now tone',
    explanationHe:
      '• טון רך/שקט ← עלייה, התרוממות וקלילות (Rise / Light).\n• טון מבקש קרקע ← שקיעה והתכנסות (Sink / Enclose).\n• טון סקרן/חי ← פתיחה צדדית ועקיפות (Side-Open / Spread / Indirect).',
    explanationEn:
      '• Tender/Calm → Upwards/Rise/Light.\n• Ground-seeking → Downwards/Sink/Enclose.\n• Curious/Energized → Side-Open/Spread/Indirect.',
    ratingLevels: [],
    practicalTipsHe: ['שנה טון בכאן ועכשיו וצפה בהנחיה המדויקת בטיימר משתנה עבורך מיד.'],
    practicalTipsEn: ['Change your Here & Now tone and watch this score re-adapt immediately.'],
    quickActions: [
      { labelHe: 'הפעל LMA לפי הטון שלי', labelEn: 'Launch Tone-Matched LMA', target: 'score', scoreId: 'lma_resiliency', accentColor: '#0369A1' },
      { labelHe: 'החלף טון בכאן ועכשיו', labelEn: 'Switch Tone in Here & Now', target: 'progress', accentColor: '#0F766E' },
    ],
  },
  {
    id: 'SCORE_CLINIC_1ON1',
    guideSection: 'scores',
    titleHe: '6. מרפאת מחקר 1:1 (20 דקות אוטומטי)',
    titleEn: '6. 1:1 Embodied Clinic Timer (20 Min)',
    subtitleHe: '5 דק׳ שאלה וחוזה → 10 דק׳ חקירה → 5 דק׳ עצירה ואינטגרציה',
    subtitleEn: '5m Contract → 10m Guided Inquiry → 5m Stop & Integration',
    explanationHe:
      'טיימר אוטומטי מלא למחקר 1:1 עם צליל פעמון רך במעבר בין שלבים וחיבור ישיר למטריצת 120 המושגים ב־+תעוד.',
    explanationEn:
      'Automated 20-minute duet laboratory with gentle bells between chapters and direct handoff to the 120-concept Matrix in +Log.',
    ratingLevels: [],
    practicalTipsHe: ['הניחו את המכשיר בצד המזרן והיעזרו בפעמונים לסימון המעבר לשלב האינטגרציה.'],
    practicalTipsEn: ['Set the screen softly at mat edge and let chimes guide phase shifts hands-free.'],
    quickActions: [
      { labelHe: 'הפעל טיימר מרפאת 20 דקות', labelEn: 'Start 20-Min Clinic Timer', target: 'score', scoreId: 'clinic_1on1', accentColor: '#B45309' },
      { labelHe: 'תעד ממצאים ב־+תעוד', labelEn: 'Log Findings in +Log', target: 'reflection', reflectionMode: 'deep', accentColor: '#0F766E' },
    ],
  },

  // LENS 4: Manager & CMS Operations
  {
    id: 'GUIDE_MANAGER_WORKFLOW',
    guideSection: 'manager',
    titleHe: 'סטודיו מנהל — כותרות, תרגולים ומטריצת 120 המושגים',
    titleEn: 'Manager Studio — CMS, Scores & 120-Concept Matrix',
    subtitleHe: 'ניהול כותרות, חיבור Score לכרטיסיות תרגול, הדגשת מושגים ומשוב קהילתי',
    subtitleEn: 'Manage titles, link Scores to Practice Cards, highlight Matrix concepts & reply to feedback',
    explanationHe:
      'בסטודיו המנהל ניתן לשייך כל כרטיסיית תרגול לאחד מ־4 צירי המטריצה ולקשר לה תרגול אינטראקטיבי מתוך 6 ה־Scores, לייבא חומרי לימוד, לצפות במשובי משתמשים ולהצמיד הערות הנחיה למושגים מתוך 120 מושגי המטריצה.',
    explanationEn:
      'In Manager Studio, assign Practice Cards to any of the 4 canonical Matrix axes, link any of the 6 Interactive Scores directly, import study materials, reply to user feedback, and annotate concepts across the 120-concept Matrix.',
    ratingLevels: [],
    practicalTipsHe: [
      'בדוק את לשונית "דגשי מטריצה (120)" בסטודיו כדי להצמיד הערת הנחיה למושגים מסוימים.',
    ],
    practicalTipsEn: [
      'Use Matrix Highlights (120) in Studio to pin teaching notes onto specific study concepts.',
    ],
    quickActions: [
      { labelHe: 'עבור לסטודיו מנהל', labelEn: 'Open Manager Studio', target: 'manager', accentColor: '#0F766E' },
      { labelHe: 'שלח משוב / הצעה', labelEn: 'Send Feedback', target: 'feedback', accentColor: '#B45309' },
      { labelHe: 'אודות ופרטי פיתוח (Zohar R.)', labelEn: 'About & Developer Contact', target: 'about', accentColor: '#0369A1' },
    ],
  },
  {
    id: 'GUIDE_TRACKING_TYPES',
    guideSection: 'philosophy',
    titleHe: 'מסך +תעוד: ציר אחד בכל פעם, 3 רמות ושלב ההערות',
    titleEn: '+Log Screen: Single-Axis Focus, 3 Tiers & Session Notes',
    subtitleHe: 'מיקוד שקט בציר פעיל אחד, 3 רמות דינמיות לפי הסט הנבחר (היכרות · הרחבה · חקר) ושילוב פרמטרים בהערות',
    subtitleEn: 'Calm single-axis focus, 3 dynamic set tiers (Intro · Expansion · Research), background blur & parameter chips',
    goalHe: 'לאפשר תיעוד סומטי רגוע וממוקד ללא הצפה חזותית — מנגיעה מהירה במושג אחד ועד חקירת עומק של כל הפרמטרים בציר לפי הסט הפעיל.',
    goalEn: 'Enable calm, focused somatic logging without visual overwhelm — from touching a single concept to exploring every parameter in the active set.',
    mechanismHe: 'בחירת ציר אחד מתוך 4 בצבעי הצירים הקבועים · 3 רמות (היכרות / הרחבה / חקר) לפי מכסות הסט הפעיל · סליידר Under ↔ Flow ↔ Over לכל פרמטר · ערפול רקע אוטומטי למיקוד.',
    mechanismEn: 'Single active axis in fixed slot colors · 3 tiers (Intro / Expansion / Research) matching active set quotas · per-parameter Under ↔ Flow ↔ Over slider · automatic focus blur.',
    explanationHe:
      'איך בנוי מסך התיעוד המעודכן:\n• ציר אחד בכל פעם לפי הסט הפעיל: בראש המסך בוחרים אחד מתוך 4 הצירים של הסט הנבחר בפרופיל (בצבעי הצירים הקבועים). ניתן לעבור בין הצירים בלחיצה או דרך כפתורי "ציר קודם / ציר הבא".\n• 3 רמות פירוט דינמיות: בתוך כל ציר מופיעות שלוש רמות — היכרות, הרחבה (מתקדם) וחקר — שמכסות הפרמטרים שלהן נקבעות אוטומטית לפי הסט הפעיל (`tier1Max / tier2Max / tier3Max`). כשאף רמה אינה פתוחה, חץ הפתיחה של רמת "היכרות" מודגש ומהבהב בעדינות כהזמנה להתחיל.\n• מיקוד חזותי וערפול רקע: בעת פתיחת ציר, פרמטר או תיבת פירוט, שאר חלקי המסך מתערפלים בעדינות כדי לאפשר קשב מלא.\n• שלב "פרטי מפגש ותובנות": מציג את 4 צירי הסט הפעיל לבחירת הציר המרכזי ואת הפרמטרים שסימנת כתגיות לחיצות — לחיצה על כל פרמטר משלבת את שמו ישירות בתוך הערות הרפלקציה.',
    explanationEn:
      'How the updated +Log screen works:\n• One Axis at a Time from the Active Set: Select any of the 4 axes defined by your active Profile set (in fixed slot colors). Move between axes directly or with Prev/Next buttons.\n• 3 Dynamic Progressive Tiers: Inside each axis, three tiers — Intro, Expansion, and Research — adapt automatically to the active set thresholds (`tier1Max / tier2Max / tier3Max`). When no tier is open, the Intro arrow gently pulses as an invitation to begin.\n• Visual Focus & Background Blur: Opening an axis, parameter detail, or section softly blurs surrounding elements so you can focus.\n• Session Details & Insights Step: Displays your active set axes and clickable chips for your touched parameters — tap any chip to insert it directly into your reflection notes.',
    ratingLevels: [],
    practicalTipsHe: [
      'אפשר להסתפק בציר אחד ובמושג אחד מרמת "היכרות" — איכות ההתבוננות חשובה יותר מכמות הסעיפים.',
      'כפתור "מפת 4 הצירים" בראש מסך התיעוד פותח תצוגה חיה של האיזון שלך בסשן הנוכחי.',
    ],
    practicalTipsEn: [
      'Touching a single axis and one Intro concept is enough — quality of attention matters more than quantity.',
      'The "4-Axes Map" button at the top of +Log toggles a live radar view of your current session balance.',
    ],
    quickActions: [
      { labelHe: 'פתח מסך +תעוד עכשיו', labelEn: 'Open +Log Now', target: 'reflection', reflectionMode: 'quick', accentColor: '#0F766E' },
    ],
  },
  {
    id: 'GUIDE_RECORDS_MODES',
    guideSection: 'philosophy',
    titleHe: 'יומן התנועה: היסטוריה, 4 תצוגות ומגמות 30 יום',
    titleEn: 'Movement Journal: History, 4 Views & 30-Day Trends',
    subtitleHe: 'עיון ברפלקציות שמורות, סינון לפי 4 צירי המטריצה וזיהוי 3 פרמטרים חוזרים',
    subtitleEn: 'Browse saved reflections, filter by the 4 Matrix axes, and track top 3 recurring parameters',
    explanationHe:
      'יומן התנועה מרכז את כל הרפלקציות ששמרת ומאפשר להתבונן בהתפתחות שלך לאורך זמן:\n• 4 מצבי תצוגה: כרטיסיות, ציר זמן, חלוקה לפי ציר מרכזי או טבלה קומפקטית.\n• חיפוש וסינון: חיפוש חופשי לפי כותרת, שם שותף/ה או מסגרת ג׳אם, וסינון לפי 4 צירי המטריצה.\n• 3 מגמות חוזרות ב־30 הימים האחרונים: זיהוי אוטומטי של שלושת המושגים מהמטריצה שסימנת בתדירות הגבוהה ביותר, יחד עם כפתור ישיר להפעלת תרגול Score מאזן.',
    explanationEn:
      'The Movement Journal gathers all your saved reflections so you can observe longitudinal patterns:\n• 4 View Modes: Cards, Timeline, Pillars by primary Matrix axis, or Compact list.\n• Search & Filter: Search by title, partner, or jam, and filter across the 4 Matrix axes.\n• Top 3 Recurring Trends (30 Days): Automatically highlights the 3 Matrix concepts you logged most often, paired with a balancing Guided Score launcher.',
    ratingLevels: [],
    practicalTipsHe: [
      'לחץ על אייקון ה-i ליד כל רשומה ביומן כדי לראות תקציר מהיר ותובנת מפתח בבועת הסבר מותאמת לנייד ולמחשב.',
    ],
    practicalTipsEn: [
      'Tap the i icon next to any journal entry to view a quick summary and key takeaway bubble.',
    ],
    quickActions: [
      { labelHe: 'פתח את יומן התנועה', labelEn: 'Open Movement Journal', target: 'records', accentColor: '#0369A1' },
    ],
  },
  {
    id: 'GUIDE_INQUIRIES_MODES',
    guideSection: 'philosophy',
    titleHe: 'מסך חקר: מאגר ידע, מטריצה סומטית ו־4 אופני לימוד',
    titleEn: 'Inquiries Screen: Knowledge Base, Somatic Matrix & 4 Study Modes',
    subtitleHe: 'קישורים ישירים למאגר הידע ולמטריצה הסומטית לצד שיחה חיה, שאלות, תובנות וכרטיסיות',
    subtitleEn: 'Direct links to Knowledge Base and Somatic Matrix alongside Chat, Q&A, Insights & Flashcards',
    explanationHe:
      'מסך החקר מחבר בין העמקה עיונית לחקירה גופנית חיה:\n• חיבור לאפליקציות חקר וארכיון משלימות: בראש המסך מופיעים שני כפתורים ישירים — "מאגר ידע" (ספריית מחקר, מקורות ותכנים להעמקת הידע בקונטקט אימפרוביזציה) ו"מטריצה סומטית" (כלי מיפוי וחקירה מובנה של 4 הצירים ו־120 מושגי התנועה לאורך מנעד Under ↔ Flow ↔ Over).\n• 4 אופני לימוד בכל נושא חקר: שיחה חיה עם המדריך הסומטי, שאלות ותשובות, תובנות ליבה וכרטיסייה מתהפכת.',
    explanationEn:
      'The Inquiries screen bridges theoretical study and embodied exploration:\n• Connected Research & Archive Apps: Direct buttons at the top open the "Knowledge Base" (study library and references) and the "Somatic Matrix" (structured 4-axis, 120-concept mapping tool across Under ↔ Flow ↔ Over).\n• 4 Study Modes per Inquiry: Live Chat, Q&A accordion, Core Insights, and interactive Flashcards.',
    ratingLevels: [],
    practicalTipsHe: [
      'השתמש בכפתורי "מאגר ידע" ו"מטריצה סומטית" בראש מסך החקר כדי להעמיק במושג שעלה לך בזמן התיעוד.',
    ],
    practicalTipsEn: [
      'Use the "Knowledge Base" and "Somatic Matrix" buttons at the top of Inquiries to dive deeper into any concept from your reflection.',
    ],
    quickActions: [
      { labelHe: 'פתח מסך חקר', labelEn: 'Open Inquiries', target: 'inquiries', accentColor: '#B45309' },
    ],
  },
  {
    id: 'GUIDE_PROGRESS_RADAR',
    guideSection: 'philosophy',
    titleHe: 'כאן ועכשיו: טון נוכחות, תרגול מותאם ומפת 4 הצירים',
    titleEn: 'Here & Now: Presence Tone, Matched Score & 4-Axis Map',
    subtitleHe: 'בחירת הטון הגופני ברגע זה, הפעלת Score מותאם, כרטיסיות סקרנות ומפת הנוכחות',
    subtitleEn: 'Choose your current somatic tone, launch a matched Score, explore curiosity cards & view the 4-Axis Map',
    explanationHe:
      'מסך "כאן ועכשיו" מיועד לעצירה קצרה לפני מפגש תנועה או במהלכו:\n• טון הנוכחות ברגע זה: בחירה מתוך 5 מצבים תחושתיים (שקט ומקורקע, סקרן ופתוח, רך ועדין, חי ואנרגטי, מבקש קרקע) המתאימה מיד תרגול Score מונחה.\n• ספריית 6 תרגולי ה־Scores וכרטיסיות סקרנות: גישה מהירה לטיימרים מודרכים ולשאלות מחקר גופניות שניתן לאמץ ככוונה למפגש הקרוב.\n• מפת הנוכחות (4 צירים) וקצב שבועי: תצוגה חזותית של האיזון המצטבר שלך על פני 4 צירי המטריצה לצד קצב המפגשים השבועי ורגעים שתמכו בך בדרך.',
    explanationEn:
      'The Here & Now screen offers a brief check-in before or between dances:\n• Presence Tone: Select from 5 somatic tones to immediately receive a tailored Guided Score recommendation.\n• 6 Guided Scores & Curiosity Cards: Launch interactive timers or adopt a somatic research question as your near-term intention.\n• 4-Axis Presence Map & Weekly Rhythm: View your cumulative balance across the 4 Matrix axes alongside weekly session activity and supportive moments.',
    ratingLevels: [],
    practicalTipsHe: [
      'לפני כניסה לג׳אם, בחר טון ב"כאן ועכשיו" והפעל תרגול קצר של 4 דקות או את הריקוד הקטן.',
    ],
    practicalTipsEn: [
      'Before entering a jam, pick your tone in Here & Now and run a 4-minute Sensory Tuning or Small Dance.',
    ],
    quickActions: [
      { labelHe: 'פתח כאן ועכשיו', labelEn: 'Open Here & Now', target: 'progress', accentColor: '#0F766E' },
    ],
  },
  {
    id: 'GUIDE_ABOUT_APP',
    guideSection: 'philosophy',
    titleHe: 'אודות האפליקציה, פילוסופיית הרפלקציה, זכויות יוצרים ופיתוח (זהר רבינוביץ׳)',
    titleEn: 'About the App, Reflection Philosophy, License & Development (Zohar Rabinovitch)',
    subtitleHe: 'על מהות הרפלקציה, הצעות תרגול, התייעצות אנושית ובינה, מאגר הידע, 10 שפות, תנאי רישיון ומפתח האפליקציה',
    subtitleEn: 'Reflection philosophy, practice suggestions, AI & human guidance, Knowledge Base, 10 languages, license & developer',
    explanationHe:
      'רוח האפליקציה ומטרתה:\nאפליקציה זו נוצרה ברוח הקונטאקט, עם כוונה ללוות ולקדם למידה אישית תוך אפשור בחירה והתאמה של איך ומתי. מטרתה ליצור בסיס ידע נגיש מתרומה של ניסיון וזווית ראייה של תורמי התוכן. הממשק זמין כרגע ב־10 שפות, והמטריצה ובסיס הידע תומכים בתרגומים רב-לשוניים (Schema v2) עם גיבוי אוטומטי לאנגלית. ההתנסות ואופן היישום פתוחים לכם להתאמה. המשוב שלכם חשוב לבנייה המשותפת.\n\nמהות הרפלקציה והתרגול:\nEYE-on-CI מציעה מרחב רפלקציה סומטי לקונטקט אימפרוביזציה ודיאלוג גופני. במקום דירוג הישגי מספרי, הרעיון הוא פיתוח קשב עדין המבחין בין תת-תגובה (Under) לעודף (Over), תוך חתירה לנקודת האיזון במרכז ה־Flow. הצעות התרגול ו־6 ה־Scores המודרכים מאפשרים מעבר מהיר מצ׳ק-אין תחושתי לעבודה מעשית.\n\nהתייעצות אנושית או עם בינה:\nהאפליקציה משלבת יועץ סומטי חכם (הנעזר במודלי שפה בטוחים) לצד אפשרות למשוב והתייעצות עם מורים ושותפים לדרך, ומעודדת חקירה עמוקה של שאלות אישיות וקבוצתיות.\n\nמתרגל מתקדם, וותיקים ומתעמקים:\n• למתרגל מתקדם: אפשרות להרחבת המנעד דרך פתיחת רמות הרחבה וחקר בכל אחד מ־4 הצירים, וכן בחירת סט צירים ופרמטרים מותאם מתוך פרופיל המשתמש (Schema v2).\n• לוותיקים ומתעמקים: חיבור הדוק בין מאגר הידע המרכזי (Master Matrix) ומסמך הנתונים המאוחד (matrices/eye_on_ci או קובץ JSON מיוצא eye-on-ci-all-sets-*.json) לבין האפליקציה. עריכת המושגים ותרגומם לשפות נוספות מתבצעים ישירות באפליקציית המטריצה, בעוד EYE-on-CI קוראת אותם באופן חי ומציגה אוטומטית את שפת המשתמש (עם גיבוי לאנגלית כשאין עדיין תרגום למושג).\n\nתנאי רישיון וזכויות יוצרים (CC BY-NC-ND 4.0):\n© כל זכויות היוצרים שמורות ל־EYE-on-CI ולזוהר רבינוביץ׳. ניתן לשתף ולהפיץ את האפליקציה והתכנים כפי שהם בציון קרדיט ליוצר — ללא מסחור (שימוש לא-מסחרי בלבד) וללא שינוי ונגזרות ללא אישור מראש בכתב.\n\nאודות המפתח:\nזוהר רבינוביץ׳ – הרפתקן, מכור לאתגרים. היום אני בוחר אותם ברכות ומודה בנימוס לאלה שלא נבחרו. מנחה אלתור וקונטקט משנת 1994. רוקד חלקים בי וחי חלקים ממה שרוקד.\nהאתגר שלי היום הוא להביא למפגש מיצוי — חליטה של מינימום הנחיות שתניע אצל הרוקדים תהליך משמעותי המאפשר התקדמות אישית מהמקום בו האדם נמצא.\nבוגר החוג לתנועה ב־JAMD, השתתף בהפקות מחול שונות, השתלם בטיפול בתנועה, מגע וגשטלט. כיום מלמד ומטפל בקליניקה פרטית, לצד עיסוק בהוראה ובטכנולוגיות למידה.\nמוזמנים ליצור קשר דרך המשוב באפליקציה או ישירות למייל: Zohar R. · zoharrb@gmail.com.',
    explanationEn:
      'Spirit & Purpose:\nThis app was created in the spirit of Contact Improvisation, intended to accompany and support personal learning while enabling choice and adaptation of how and when you practice. Its goal is to build an accessible knowledge base enriched by the lived experience and perspectives of its contributors. The interface is currently available in 10 languages, and the Matrix supports multilingual Schema v2 translations with automatic English fallback. Your exploration and way of applying it are open for you to shape, and your feedback is vital to this shared creation.\n\nReflection Philosophy & Practice:\nEYE-on-CI offers a somatic reflection environment for Contact Improvisation. Beyond numeric grading, the practice cultivates a qualitative compass between Under and Over, aiming at balanced Flow. Guided Scores and practice suggestions support immediate transition from bodily check-in to practice.\n\nHuman & AI Inquiries:\nThe app integrates an intelligent somatic guide alongside peer and teacher feedback channels to deepen inquiry into personal and shared physical questions.\n\nAdvanced Practitioners & Veteran Dancers:\n• For Advanced Dancers: Deepening range across 4 axes through progressive Expansion and Research tiers, plus choosing an active 4-axis parameter set in Profile (Schema v2).\n• For Veterans & Deep Inquirers: Direct integration between the Master Knowledge Base, unified Schema v2 data (`matrices/eye_on_ci` or exported `eye-on-ci-all-sets-*.json`), and the app. Matrix concepts and their translations are edited exclusively in the Somatic Matrix app, while EYE-on-CI reads them live and displays the user’s selected language (gracefully falling back to English when a concept is not yet translated).\n\nLicense & Copyright Terms (CC BY-NC-ND 4.0):\n© All copyrights reserved to EYE-on-CI & Zohar Rabinovitch. Shareable in its original form with attribution — strictly Non-Commercial and No Derivatives or modifications without prior written permission.\n\nAbout the Developer:\nZohar Rabinovitch — Adventurer and challenge enthusiast; today I choose them gently and politely thank the ones left unchosen. Facilitating improvisation and Contact Improvisation since 1994. Dancing parts of myself and living parts of what I dance.\nMy challenge today is to bring a distillation to each encounter — an infusion of minimal prompts that sparks a meaningful process for dancers, enabling personal growth right from where each person stands.\nGraduate of the Movement Department at JAMD, performed in various dance productions, and trained in movement therapy, touch work, and Gestalt. Today teaching and practicing in a private clinic alongside work in education and learning technologies.\nFeel free to reach out through the in-app feedback or directly by email: Zohar R. · zoharrb@gmail.com.',
    ratingLevels: [],
    practicalTipsHe: [
      'השתמשו בכפתור העין העליון (למנהלים) או במדריך המלא כדי לחקור לעומק את כל שכבות המטריצה והידע.',
      'תנאי הרישיון (CC BY-NC-ND 4.0): זכויות יוצרים — ניתן לשתף עם קרדיט, ללא מסחור וללא שינוי ונגזרות.',
      'לכל פנייה או סיוע אישי, צרו קשר עם זוהר במייל zoharrb@gmail.com.',
    ],
    practicalTipsEn: [
      'Use the top eye toggle (for managers) or Guide Hub to explore all matrix layers and knowledge base files.',
      'License Terms (CC BY-NC-ND 4.0): Copyright — shareable with attribution, non-commercial, no modifications or derivatives.',
      'For any questions or support, contact Zohar at zoharrb@gmail.com.',
    ],
    quickActions: [
      { labelHe: 'פתח פתיח המדריך והאינדקס', labelEn: 'Open Guide Hub & Index', target: 'onboarding_guide', accentColor: '#0F766E' },
      { labelHe: 'פתח מאגר ידע (Master Matrix)', labelEn: 'Open Knowledge Base', target: 'inquiries', accentColor: '#0369A1' },
    ],
  },
  {
    id: 'GUIDE_PROFILE_INTENTIONS',
    guideSection: 'philosophy',
    titleHe: 'פרופיל: בחירת סט צירים ופרמטרים פעיל, כוונות, שפה ואחסון',
    titleEn: 'Profile: Active Axis & Parameter Set, Intentions, Language & Storage',
    subtitleHe: 'בחירת סט 4 צירים פעיל (Schema v2), תגיות שפות זמינות, טעינת JSON, גבולות, ענן ו־10 שפות ממשק',
    subtitleEn: 'Choose active 4-axis set (Schema v2), set language badges, JSON import, boundaries, cloud sync & 10 UI languages',
    explanationHe:
      'במסך הפרופיל וההגדרות ניתן להתאים את האפליקציה לצרכים האישיים שלך:\n• סט צירים ופרמטרים פעיל (Schema v2): בחר מבין כלל הסטים המסונכרנים ממסמך המטריצה (`matrices/eye_on_ci`) או טען קובץ ייצוא JSON (`eye-on-ci-all-sets-*.json`). כל כרטיס סט מציג את שמות 4 הצירים בצבעיהם הקבועים, תגיות שפות התוכן הזמינות בסט (כגון HE · EN · ES), כמות הפרמטרים בכל ציר ומכסות 3 הרמות (היכרות / הרחבה / חקר). הבחירה נשמרת אוטומטית בפרופיל (ובאחסון המקומי בדפדפן) ומעדכנת מיד את כל מסכי האפליקציה — תוך שמירה מלאה על כל היסטוריית הלמידה, היומנים והרפלקציות הקודמות בזכות מזהי פרמטרים אחידים (`parameter.id`). בכל עת ניתן ללחוץ על "איפוס לברירת המחדל של המערכת".\n• פרטי רקדן והעדפות גבולות: תיעוד אישי של תפקידך במרחב, העדפות תקשורת וגבולות וכוונות התרגול שלך.\n• אחסון מקומי מול סנכרון ענן: ניתן לעבוד במצב מקומי מלא על המכשיר או להתחבר לחשבון לסנכרון הרפלקציות והסט הנבחר בענן בין מכשירים.\n• שפה ומקומיות (10 שפות): החלפה מהירה בין עברית, אנגלית, איטלקית, גרמנית, ספרדית, אוקראינית, פורטוגזית, רוסית, קוריאנית ויפנית. השפה מועברת גם באמצעות `?lang=` במעבר בין EYE-on-CI, אפליקציית המטריצה וארכיון הידע.',
    explanationEn:
      'Customize your personal practice environment in Profile & Settings:\n• Active Axis & Parameter Set (Schema v2): Pick from all synced sets (`matrices/eye_on_ci`) or upload an exported JSON bundle (`eye-on-ci-all-sets-*.json`). Each set card previews its 4 axes in fixed slot colors, available content language badges (e.g. HE · EN · ES), parameter counts, and 3-tier quotas (Intro / Expansion / Research). Your choice is saved to your profile (and localStorage fallback) and immediately updates every screen — while preserving 100% of your prior learning history, journals, and reflections via canonical parameter IDs (`parameter.id`). You can reset to the system default at any time.\n• Dancer Identity & Boundary Preferences: Record your role, boundary communication preferences, and practice intentions.\n• Local vs. Cloud Storage: Keep reflections locally on your device or sign in to sync your reflections and active set across devices.\n• Language & Locality (10 Languages): Switch anytime between Hebrew, English, Italian, German, Spanish, Ukrainian, Portuguese, Russian, Korean, and Japanese. Your selected language also carries over via `?lang=` when opening the Somatic Matrix or Knowledge Archive.',
    ratingLevels: [],
    practicalTipsHe: [
      'מעבר בין סטים שומר במלואו על כל הרפלקציות והיומנים שכבר תיעדת — גם פרמטרים היסטוריים שלא נמצאים בסט החדש ימשיכו להופיע בשמם המלא מתוך המאגר האחוד.',
      'אם שפת הממשק שבחרת עדיין אינה מתורגמת בתוך תוכן המטריצה, מושגי המטריצה יוצגו באנגלית בצורה נקייה עד שיתורגמו באפליקציית המטריצה.',
      'לחץ על אייקון הענן בראש האפליקציה בכל עת כדי לבדוק או לשנות את מצב השמירה שלך.',
    ],
    practicalTipsEn: [
      'Switching sets preserves 100% of your past reflections and journals — historical parameters outside the active set still display their full titles from the unified pool.',
      'If your chosen UI language is not yet translated inside a Matrix set, Matrix concepts cleanly fall back to English until translations are published in the Somatic Matrix app.',
      'Click the cloud icon in the top header anytime to inspect or switch your storage mode.',
    ],
    quickActions: [
      { labelHe: 'פתח פרופיל ובחירת סט צירים', labelEn: 'Open Profile & Set Selector', target: 'profile', accentColor: '#0369A1' },
      { labelHe: 'הסבר על אחסון מקומי וענן', labelEn: 'Storage Options Explainer', target: 'storage', accentColor: '#0F766E' },
    ],
  },
];

const LEGACY_TOPIC_ALIAS: Record<string, SomaticGuideTopicId> = {
  AXIS_WEIGHT_SHARING: 'AXIS_MECHANICS',
  AXIS_FALLING_MOMENTUM: 'AXIS_MECHANICS',
  AXIS_ATTUNEMENT: 'AXIS_PERCEPTION',
  AXIS_TACTILE_ATTENTION: 'AXIS_PERCEPTION',
  AXIS_GROUNDING: 'AXIS_BEHAVIOR',
  AXIS_EMOTION: 'AXIS_ETHICS',
  AXIS_BOUNDARIES: 'AXIS_ETHICS',
  GUIDE_PROGRESS_WEEKLY: 'GUIDE_PROGRESS_RADAR',
  GUIDE_HOME_DASHBOARD: 'GUIDE_APP_OVERVIEW',
  GUIDE_HOME_RECOMMENDATIONS: 'GUIDE_APP_OVERVIEW',
  GUIDE_CARDS_SUGGESTIONS: 'GUIDE_PROGRESS_RADAR',
  PARAM_LIVE_RADAR: 'GUIDE_TRACKING_TYPES',
  PARAM_TWO_RIVERS: 'SCORE_TWO_RIVERS',
  PARAM_KELUF: 'SCORE_KELUF',
  PARAM_CONTACT_POINTS: 'GUIDE_TRACKING_TYPES',
  PARAM_REFLECTION_NOTES: 'GUIDE_TRACKING_TYPES',
};

export function getGuideTopicById(id: SomaticGuideTopicId): SomaticGuideTopic {
  const mappedId = LEGACY_TOPIC_ALIAS[id] || id;
  return SOMATIC_GUIDE_TOPICS.find((t) => t.id === mappedId) || SOMATIC_GUIDE_TOPICS[0];
}

export const DEFAULT_SITE_CONFIG: SiteContentConfig = {
  id: 'main',
  brandName: 'EYE-on-CI',
  brandTaglineHe: 'מלווה למידה דיגיטלי',
  brandTaglineEn: 'Digital Learning Companion',
  homeKickerHe: 'כאן ועכשיו ב־EYE-on-CI',
  homeKickerEn: 'EYE-on-CI · Here & Now',
  homeTitleHe: 'מרחב רך להקשבה, תנועה ואימפרוביזציה במגע',
  homeTitleEn: 'A Soft Space for Listening, Movement & Contact',
  homeSubtitleHe:
    'רפלקציה תלת-קוטבית (Under ↔ Flow ↔ Over) על פני 4 צירים ו־120 מושגים במיפוי היררכי מדורג, 6 תרגולי Scores מודרכים ונוכחות עדינה.',
  homeSubtitleEn:
    'Tri-polar reflection (Under ↔ Flow ↔ Over) across 4 somatic axes & 120 tiered concepts, 6 guided Scores, and mindful presence.',
  practiceSectionTitleHe: 'כרטיסיות תרגול ו־6 ה־Scores המודרכים',
  practiceSectionTitleEn: 'Practice Cards & 6 Interactive Scores',
  aboutTitleHe: 'אודות EYE-on-CI',
  aboutTitleEn: 'About EYE-on-CI',
  aboutDescriptionHe:
    'אפליקציה זו נוצרה ברוח הקונטאקט, עם כוונה ללוות ולקדם למידה אישית תוך אפשור בחירה והתאמה של איך ומתי. מטרתה ליצור בסיס ידע נגיש מתרומה של ניסיון וזווית ראייה של תורמי התוכן. הממשק זמין כרגע ב־10 שפות, והמטריצה ובסיס הידע תומכים בתרגומים רב-לשוניים (Schema v2) עם גיבוי אוטומטי לאנגלית. ההתנסות ואופן היישום פתוחים לכם להתאמה. המשוב שלכם חשוב לבנייה המשותפת.\n\nזוהר רבינוביץ׳ – הרפתקן, מכור לאתגרים. היום אני בוחר אותם ברכות ומודה בנימוס לאלה שלא נבחרו. מנחה אלתור וקונטקט משנת 1994. רוקד חלקים בי וחי חלקים ממה שרוקד.\nהאתגר שלי היום הוא להביא למפגש מיצוי — חליטה של מינימום הנחיות שתניע אצל הרוקדים תהליך משמעותי המאפשר התקדמות אישית מהמקום בו האדם נמצא.\nבוגר החוג לתנועה ב־JAMD, השתתף בהפקות מחול שונות, השתלם בטיפול בתנועה, מגע וגשטלט. כיום מלמד ומטפל בקליניקה פרטית, לצד עיסוק בהוראה ובטכנולוגיות למידה.',
  aboutDescriptionEn:
    'This app was created in the spirit of Contact Improvisation, intended to accompany and support personal learning while enabling choice and adaptation of how and when you practice. Its goal is to build an accessible knowledge base enriched by the lived experience and perspectives of its contributors. The interface is currently available in 10 languages, and the Matrix supports multilingual Schema v2 translations with automatic English fallback. Your exploration and way of applying it are open for you to shape, and your feedback is vital to this shared creation.\n\nZohar Rabinovitch — Adventurer and challenge enthusiast; today I choose them gently and politely thank the ones left unchosen. Facilitating improvisation and Contact Improvisation since 1994. Dancing parts of myself and living parts of what I dance.\nMy challenge today is to bring a distillation to each encounter — an infusion of minimal prompts that sparks a meaningful process for dancers, enabling personal growth right from where each person stands.\nGraduate of the Movement Department at JAMD, performed in various dance productions, and trained in movement therapy, touch work, and Gestalt. Today teaching and practicing in a private clinic alongside work in education and learning technologies.',
  aboutPhilosophyHe:
    'ללא דירוגי הישגיות וללא מבחן: שיא הבשלות היא איכות Flow מאוזנת וקשובה בין תת-תגובה לעודף, עם זכות תמידית להאט ולפגוש "ידית דלת" פתוחה.',
  aboutPhilosophyEn:
    'Beyond numeric performance scores: seeking living Flow between Under-holding and Over-intensity, with an always-open door handle to pause with grace.',
  developerName: 'Zohar R.',
  developerRoleHe: 'יוזם, עיצוב סומטי ופיתוח אפליקציה',
  developerRoleEn: 'Creator, Somatic Design & App Engineering',
  developerEmail: 'zoharrb@gmail.com',
  developerWebsite: 'https://zoharrb-ci.github.io/An-EYE-on-Contact-Improvisation-/',
  authorEmail: 'zoharrb@gmail.com',
};
