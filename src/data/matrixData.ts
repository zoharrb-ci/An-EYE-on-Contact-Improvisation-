import {
  AppLanguageCode,
  AxisRegulationState,
  GuidedScoreConfig,
  GuidedScoreId,
  HereAndNowTone,
  MatrixConceptTier,
  MatrixParameter,
  ReflectionAxisId,
} from '../types/contactWays';
import { trLang } from '../i18n/languages';

type RawParamTuple = [
  titleHe: string,
  titleEn: string,
  underHe: string,
  underEn: string,
  flowHe: string,
  flowEn: string,
  overHe: string,
  overEn: string,
  promptHe: string,
  promptEn: string,
  scoreId?: GuidedScoreId,
];

function getTierForIndex(index: number): MatrixConceptTier {
  if (index <= 3) return 'intro';
  if (index <= 8) return 'expansion';
  return 'research';
}

function buildAxisParams(axisId: ReflectionAxisId, rows: RawParamTuple[]): MatrixParameter[] {
  return rows.map((row, idx) => {
    const index = idx + 1;
    return {
      id: `${axisId}-${String(index).padStart(2, '0')}`,
      axisId,
      index,
      tier: getTierForIndex(index),
      title: { he: row[0], en: row[1] },
      underDesc: { he: row[2], en: row[3] },
      flowDesc: { he: row[4], en: row[5] },
      overDesc: { he: row[6], en: row[7] },
      reflectionPrompt: { he: row[8], en: row[9] },
      suggestedScoreId: row[10],
    };
  });
}

// א. ציר המכניקה והפיזיקה (Advanced Mechanics & Physics) — 30 מושגים
const MECHANICS_RAW: RawParamTuple[] = [
  [
    "העברת משקל (Weight Sharing)",
    "Weight Sharing",
    "החזקה עצמית; פרטנר \"קל\" מדי",
    "Self-holding; overly \"light\" partner",
    "משקל רספונסיבי; הישענות מאוזנת",
    "Responsive weight; balanced leaning",
    "קריסה; הפלת משקל פתאומית",
    "Collapsing; sudden weight dumping",
    "מעבר מבוקר של מרכז הכובד אל מחוץ לבסיס התמיכה העצמי והישענות הדרגתית על השותף. מייצר מערכת פיזיקלית אחודה ודורש הבחנה בין משקל אקטיבי (גיוס טונוס שרירי תומך) למשקל פסיבי (התמסרות לכבידה ללא קריסה). (פרק 2 (המכניקה הסומטית – סעיף 2: חלוקת משקל) ופרק 2 (סולם SEAM – מעורבות וויסות משקל, סמריטר ופיין) · טבלה א׳ שורה #1)",
    "Controlled transfer of center of gravity beyond one's own base of support into gradual leaning with a partner. Creates a unified physical system distinguishing active weight (supportive muscular tone) from passive weight (yielding to gravity without collapsing). (Ch. 2 Somatic Mechanics & SEAM Scale · Table A #1)",
    "small_dance"
  ],
  [
    "נקודת מגע (Rolling Point)",
    "Rolling Point",
    "נקודה סטטית, קופצנית או מנותקת",
    "Static, jumpy, or disconnected contact point",
    "נקודה מתגלגלת, נושמת ומוליכה",
    "Rolling, breathing, and conductive point of contact",
    "\"דבק\"; לחץ המונע גלגול נזיל",
    "\"Glue\"; excessive pressure blocking fluid rolling",
    "הציר המרכזי של הריקוד: נקודת הממשק הטקטילית נעה ברציפות על פני קווי המתאר של שני הגופים ופועלת כלולאת משוב (Perception-Action Loop) סגורה המעבירה מידע קינמטי מיידי על שינויי לחץ וזווית. (פרק 2 (המכניקה הסומטית – סעיף 1: נקודת המגע המתגלגלת) · טבלה א׳ שורה #2)",
    "The central axis of the dance: the tactile interface rolls continuously across the contours of both bodies as a closed perception-action loop transmitting instant kinematic feedback on pressure and angle shifts. (Ch. 2 Somatic Mechanics – Rolling Point of Contact · Table A #2)",
    "small_dance"
  ],
  [
    "השתרשות (Earth Body)",
    "Earth Body",
    "ניתוק מהקרקע; תחושת חוסר בסיס",
    "Disconnection from the ground; lack of base",
    "אמון עמוק בגוף ובאדמה כשותפים",
    "Deep trust in the body and the earth as partners",
    "כבדות כופה; השתרשות התוקעת תנועה",
    "Heavy anchoring that stalls movement",
    "תפיסת הקשר עם הרצפה לא כמגע טכני עם משטח דומם, אלא כהשתרשות . הכבידה והקרקע נתפסים כשותפים חיים לדיאלוג המעניקים בסיס תמיכה יציב לפני כל מפגש עם פרטנר. (פרק 1 (אקו-פילוסופיה וגוף האדמה – Earth Body) · טבלה א׳ שורה #12)",
    "Experiencing the floor not as an inert surface, but as a living dialogue partner with gravity that provides a grounded base of support before any partner encounter. (Ch. 1 Eco-Philosophy & Earth Body · Table A #12)",
    "small_dance"
  ],
  [
    "שחרור משקל (Yielding)",
    "Yielding",
    "התנגדות שרירית לשחרור כובד",
    "Muscular resistance to releasing weight",
    "כניעה רכה ומשוחררת לכבידה",
    "Soft, active release into gravity",
    "שמיטת משקל כבדה וחסרת שליטה",
    "Uncontrolled, heavy dropping of weight",
    "יכולת הרקמות להרפות מהחזקת יתר ולהתמסר לכוח המשיכה מתוך נוכחות פעילה (Yielding ולא Collapsing), כך שהמשקל זורם אל הקרקע או אל השותף ומייצר תגובת דחיפה חוזרת. (פרק 1 (Body-Mind Centering® – בוני ביינברידג׳ כהן) ופרק 2 (המכניקה הסומטית) · טבלה א׳ שורה #29)",
    "The tissues' capacity to release over-holding and surrender to gravity with active presence (Yielding rather than Collapsing), allowing weight to pour into the earth or partner and generate rebound support. (Ch. 1 BMC® & Ch. 2 Somatic Mechanics · Table A #29)",
    "small_dance"
  ],
  [
    "יישור שלדי (Alignment)",
    "Alignment",
    "הסתמכות על כוח שרירי מתיש",
    "Relying on exhausting muscular force",
    "העברת עומסים ישירה דרך העצמות",
    "Direct load transmission through the bones",
    "נוקשות שלדית ככלי חסימה",
    "Skeletal rigidity used as a blocking brace",
    "ארגון העצמות והמפרקים בקו כוח רציף מול כוח הכובד, המאפשר לשאת ולהעביר משקל דרך השלד במינימום מאמץ שרירי וללא שחיקה. (פרק 1 (BMC® – תמיכת העצמות והארכיטקטורה הפנימית) ופרק 5 (הריקוד הקטן) · טבלה א׳ שורה #3)",
    "Organizing bones and joints along a continuous line of force with gravity, enabling weight bearing and transfer through the skeleton with minimal muscular effort. (Ch. 1 BMC® Skeletal Support & Ch. 5 The Small Dance · Table A #3)",
    "small_dance"
  ],
  [
    "מרכז כובד (Center of Gravity)",
    "Center of Gravity",
    "מרכזים מבודדים; הימנעות מהישענות",
    "Isolated centers; avoiding mutual leaning",
    "תיאום מרכזים; Counter-balance יציב",
    "Coordinated centers; stable counterbalance",
    "משיכה או דחיפה כוחנית של האחר",
    "Forceful pulling or pushing of the partner",
    "הנקודה באגן שבה מתרכזת מסת הגוף. תיאום בין שני מרכזי כובד מאפשר ליצור משקל נגדי (Counterbalance) או מרכז כובד משותף אחד המניע את הדואט בקלות. (פרק 2 (המכניקה הסומטית – סעיף 2: מרכז הכובד ומשקל נגדי) · טבלה א׳ שורה #6)",
    "The pelvic center where body mass converges. Coordinating two centers of gravity enables stable counterbalance or a shared center of mass that moves the duet effortlessly. (Ch. 2 Somatic Mechanics – Center of Gravity & Counterbalance · Table A #6)",
    "small_dance"
  ],
  [
    "ויסות לחץ מגע (Pressure)",
    "Pressure Modulation",
    "מגע מרפרף ללא העברת אינפורמציה",
    "Skimming touch without kinematic information",
    "לחץ מדויק המאפשר דיאלוג בטוח",
    "Calibrated pressure enabling safe dialogue",
    "דחיפה (Pushing) חודרנית וכופה",
    "Intrusive, forceful pushing",
    "מודולציה עדינה של עוצמת הלחץ בנקודת המגע: לחץ ברור מספיק כדי להזרים מידע קינמטי ותחושת ביטחון, אך משוחרר מדחיפה כוחנית. (פרק 2 (סולם SEAM – ויסות משקל ומנופי כוח, סמריטר ופיין) · טבלה א׳ שורה #25)",
    "Fine modulation of pressure at the contact point: clear enough to transmit kinematic information and safety, yet free from forceful pushing. (Ch. 2 SEAM Scale – Weight & Force Modulation · Table A #25)",
    "small_dance"
  ],
  [
    "ניהול נפילה (Falling Dynamics)",
    "Falling Dynamics",
    "עצירת הנפילה בשרירים מתוך בהלה",
    "Panicked muscular bracing against falling",
    "מציאת מקור העלייה בתוך הנפילה",
    "Finding the source of rising inside the fall",
    "קריסה חסרת טונוס (\"סמרטוט\")",
    "Toneless collapse (\"ragdoll\" drop)",
    "תפיסת כוח המשיכה כהזמנה מתמשכת ליפול בבטחה דרך קימוט כצעיף (Creasing), גלגול ככדור (Ball Rolling) או החלקת בננה (Extension), ומציאת מקור העלייה מתוך המומנטום מטה. (פרק 2 (סעיף 3: ניהול הנפילה – מרטין קיו) ופרק 5 (סעיף 5: מעבדת טכניקות נפילה) · טבלה א׳ שורה #8)",
    "Meeting gravity as a continuous invitation to fall safely through creasing, ball-rolling, or banana-sliding extension, finding the rebound upward within downward momentum. (Ch. 2 & Ch. 5 Falling Lab – Martin Keogh · Table A #8)",
    "small_dance"
  ],
  [
    "הריקוד הקטן (The Small Dance)",
    "The Small Dance",
    "התעלמות מתנודות שיווי המשקל",
    "Ignoring micro-balance oscillations",
    "עדות ערה לרפלקסים בעמידה",
    "Awake witnessing of standing reflexes",
    "מאמץ לייצר יציבות קפואה וסטטית",
    "Straining to enforce frozen, static stability",
    "הקשבה סומטית מעודנת לתנודות המיקרוסקופיות של היציבה ולרפלקסים של השלד השומרים על שיווי משקל בעמידה מול כוח המשיכה ללא מאמץ שרירי מודע. (פרק 1 (סטיב פקסטון – הריקוד הקטן) ופרק 5 (סעיף 1: הריקוד הקטן – The Small Dance) · טבלה א׳ שורה #10)",
    "Subtle somatic listening to microscopic postural sways and skeletal reflexes that maintain standing balance with gravity without conscious muscular straining. (Ch. 1 & Ch. 5 Steve Paxton – The Small Dance · Table A #10)",
    "small_dance"
  ],
  [
    "ויסות טונוס (Tone Regulation)",
    "Tone Regulation",
    "רפיון (Flaccid); היעדר תמיכה",
    "Flaccidity; lack of structural support",
    "טונוס אדפטיבי; רכות קולטת ונושאת",
    "Adaptive tone; receptive yet weight-bearing softness",
    "דריכות יתר; \"רעש\" שרירי חוסם",
    "Hyper-tension; muscular \"noise\" blocking flow",
    "היכולת לשנות בזמן אמת את מתח הרקמות והשרירים – מרכות קולטת וזמינה ועד לתמיכה קפיצית ואלסטית הנושאת משקל ללא נוקשות. (פרק 1 (BMC® – איכות הרקמות והטונוס השרירי) ופרק 2 (תיאוריית הקרום המשתנה) · טבלה א׳ שורה #5)",
    "Real-time modulation of tissue and muscle tone—from receptive softness to elastic, springy support that carries weight without stiffness. (Ch. 1 BMC® Tissue Tone & Ch. 2 Mutable Membrane · Table A #5)",
    "small_dance"
  ],
  [
    "ניהול מומנטום (Momentum)",
    "Momentum Management",
    "תנועה מקוטעת ופחד מתנע",
    "Choppy movement and fear of momentum",
    "זרימה עם המומנטום המשותף",
    "Riding and redirecting shared momentum",
    "תנועה פראית וחסרת יכולת בלימה",
    "Runaway speed without braking capacity",
    "שימוש בתנע ובתנופה המשותפת כדי לנוע בחיסכון אנרגטי: הסטת וקטורים והתמזגות עם התנע ברוח האייקידו במקום בלימתו בכוח שרירי. (פרק 1 (סטיב פקסטון \"מגנזיום\" ואמנויות לחימה – אייקידו) · טבלה א׳ שורה #4)",
    "Using shared momentum for energy-efficient motion: redirecting force vectors in the spirit of Aikido rather than stopping momentum with brute muscular force. (Ch. 1 Steve Paxton & Aikido · Table A #4)",
    "small_dance"
  ],
  [
    "מעבר בסיסי תמיכה (Base Shifts)",
    "Base Shifts",
    "היתקעות בבסיס תמיכה יחיד",
    "Stuck in a single base of support",
    "מעבר נזיל בין רצפה, שותף ואוויר",
    "Fluid transitions between floor, partner, and air",
    "חוסר יציבות כרוני עקב דילוג פזיז",
    "Chronic instability from reckless leaping",
    "יכולת להעביר את בסיס התמיכה של הגוף באופן רציף ובטוח בין משטח הרצפה, חלקי גופו של הפרטנר ומעוף באוויר. (פרק 2 (המכניקה הסומטית – בסיס תמיכה ומרכז כובד) · טבלה א׳ שורה #27)",
    "Capacity to shift the body's base of support continuously and safely between the floor, the partner's structure, and aerial flight. (Ch. 2 Somatic Mechanics – Base of Support · Table A #27)",
    "small_dance"
  ],
  [
    "ניצול שטח פנים (Surface Area)",
    "Surface Area",
    "מגע בנקודות גרמיות חדות בלבד",
    "Contact limited to sharp bony points",
    "הגדלת שטח הפנים לריכוך המגע",
    "Widening surface area to distribute load softly",
    "מגע רחב ופולשני המשתק תנועה",
    "Smothering broad contact that immobilizes movement",
    "פיזור העומס והמשקל על פני משטחי גוף רחבים ומתעגלים במקום ריכוז לחץ כואב במפרקים או בעצמות בולטות. (פרק 5 (מעבדת טכניקות נפילה – פיזור עומסים על פני שטח פנים רחב) · טבלה א׳ שורה #21)",
    "Spreading load and weight across wide, curved body surfaces rather than concentrating painful pressure on joints or bony prominences. (Ch. 5 Falling Lab – Load Distribution · Table A #21)",
    "small_dance"
  ],
  [
    "הובלה מהמרכז (Core Initiation)",
    "Core Initiation",
    "תנועה המובלת מקצות הגפיים",
    "Movement pulled purely from peripheral limbs",
    "תנועה הנובעת ממרכז הכובד",
    "Movement initiated from the pelvic core",
    "דחיפה כוחנית מהאגן ללא התאמה",
    "Forceful pelvic shoving without attunement",
    "הנעת הגוף מתוך מרכז המסה באגן ובליבה במקום משיכה או דחיפה מבודדת מהידיים והכתפיים. (פרק 2 (המכניקה הסומטית – מרכז הכובד ו-LMA/BESS) · טבלה א׳ שורה #23)",
    "Initiating movement from the pelvic center of mass and core rather than isolated pulling or pushing with hands and shoulders. (Ch. 2 Somatic Mechanics & LMA/BESS · Table A #23)",
    "small_dance"
  ],
  [
    "מרחב תנועה (Kinesphere)",
    "Kinesphere",
    "צמצום המרחב האישי פנימה",
    "Shrinking personal movement space inward",
    "מודעות מלאה לנפח התנועה החיצוני",
    "Full 3D awareness of personal movement volume",
    "פלישה אגרסיבית לקינספרה של האחר",
    "Aggressive invasion of the partner's kinesphere",
    "בועת המרחב התלת-ממדית המקיפה את הגוף בטווח הגפיים (מושג מתוך ניתוח התנועה של לאבאן LMA), והמפגש הקשוב בין שתי קינספרות. (פרק 2 (מערכת ניתוח התנועה של לאבאן LMA / BESS – ממד המרחב Space) · טבלה א׳ שורה #26)",
    "The 3D spatial bubble surrounding the body within limb reach (Laban Movement Analysis), and the attentive meeting of two overlapping kinespheres. (Ch. 2 LMA/BESS Space Dimension · Table A #26)",
    "small_dance"
  ],
  [
    "התאמת מהירות (Speed Tuning)",
    "Speed Tuning",
    "איטיות קפואה או בריחה למהירות",
    "Frozen slowness or escaping into haste",
    "מהירות המותאמת למומנטום ולבטיחות",
    "Pace calibrated to momentum and safety",
    "מהירות מופרזת המונעת חישה והקשבה",
    "Excessive speed preventing sensing and listening",
    "כיול קצב ומהירות התנועה ביחס לרמת המיומנות, לבטיחות המפגש וליכולת המערכת העצבית לקלוט ולעבד את המידע התחושתי. (פרק 2 (סולם SEAM – סנכרון תזמוני ו-LMA ממד הזמן) · טבלה א׳ שורה #28)",
    "Calibrating movement tempo to skill level, safety, and the nervous system's capacity to integrate sensory feedback in real time. (Ch. 2 SEAM Timing Synchrony & LMA Time · Table A #28)",
    "small_dance"
  ],
  [
    "חיכוך והחלקה (Friction & Slide)",
    "Friction & Slide",
    "היצמדות נוקשה המונעת מעברים",
    "Sticky clinging that blocks transitions",
    "שימוש בחיכוך לניתוב וקטורים",
    "Using friction and slide to channel vectors",
    "החלקה לא מבוקרת (Skating) ואובדן בסיס",
    "Uncontrolled skating and loss of support base",
    "ויסות כוח החיכוך בין הבגדים, העור והרצפה כדי לנתב וקטורים של תנועה או לבלום נפילה באופן חלק ומבוקר. (פרק 2 (נקודת המגע המתגלגלת) ופרק 5 (נפילת בננה – שימוש בחיכוך לבלימה) · טבלה א׳ שורה #7)",
    "Modulating friction between fabric, skin, and floor to channel movement vectors or brake a slide smoothly and safely. (Ch. 2 Rolling Point & Ch. 5 Banana Slide Braking · Table A #7)",
    "small_dance"
  ],
  [
    "תנועה פשוטה (Pedestrian)",
    "Pedestrian Movement",
    "\"רקדנות\" מלאכותית ומעוצבת",
    "Artificial, stylized \"danciness\"",
    "פשטות פונקציונלית חסרת יומרה",
    "Unpretentious, functional movement simplicity",
    "זלזול בדיוק המכני לטובת רפיון",
    "Careless sloppiness neglecting mechanical precision",
    "ויתור על מניירות אסתטיות של בלט או מחול מודרני לטובת תנועה אנושית יומיומית, פונקציונלית וישירה. (פרק 1 (סטיב פקסטון וקולקטיב Judson Dance Theater – Pedestrian Movement) · טבלה א׳ שורה #16)",
    "Setting aside stylized dance mannerisms in favor of direct, everyday functional human movement. (Ch. 1 Steve Paxton & Judson Dance Theater – Pedestrian Movement · Table A #16)",
    "small_dance"
  ],
  [
    "מרחב ספרי (Spherical Space)",
    "Spherical Space",
    "תנועה ליניארית במישור אחד",
    "Flat, single-plane linear movement",
    "תנועה תלת-ממדית מוכנה לכל כיוון",
    "3D omni-directional readiness",
    "אובדן התמצאות עקב סחרור יתר",
    "Disorientation from excessive spinning",
    "חוויית המרחב ככדור תלת-ממדי של 360 מעלות שבו למעלה ולמטה מתחלפים בחופשיות, והגוף ערוך להתגלגל ולהתמצא בכל זווית. (פרק 1 (אמנויות לחימה – אייקידו ותפיסת המרחב הספרי של פקסטון וננסי סטארק סמית׳) · טבלה א׳ שורה #13)",
    "Experiencing space as a 360-degree 3D sphere where up and down interchange freely and the body is ready to roll and orient at any angle. (Ch. 1 Aikido & Spherical Space – Paxton & Stark Smith · Table A #13)",
    "small_dance"
  ],
  [
    "ארכיטקטורה פנימית (Bones)",
    "Internal Bone Architecture",
    "עיוורון למבנה השלדי של האחר",
    "Blindness to the partner's skeletal structure",
    "קריאת מבנה העצמות דרך המגע",
    "Reading skeletal lines directly through touch",
    "נעילה קשיחה של מפרקי הפרטנר",
    "Rigid locking of the partner's joints",
    "היכולת לחוש דרך המגע את קווי השלד והמפרקים של הפרטנר ולהציע תמיכה או משקל ישירות אל ציר העצמות שלו. (פרק 1 (BMC® ודניאל לפקוף – השאלה הפיזית בעצמות וברקמות) · טבלה א׳ שורה #19)",
    "Sensing the partner's skeletal lines and joints through contact, offering weight or support directly into their bone axis. (Ch. 1 BMC® & Daniel Lepkoff – Physical Question in the Bones · Table A #19)",
    "small_dance"
  ],
  [
    "מסת נוזלים (Fluid Mass)",
    "Fluid Mass",
    "גוף מוצק, \"יבש\" ושברירי",
    "Solid, \"dry\", and brittle body state",
    "גוף כ\"שק מים\"; רקמות זמינות",
    "Body as a buoyant water-bag; available tissues",
    "אובדן מבנה; \"טביעה\" ברכות",
    "Loss of structure; drowning in formlessness",
    "תפיסת הגוף כמערכת נוזלית (90–95% מים ברוח BMC), המאפשרת לתנופה ולמשקל לעבור כגל רציף דרך הרקמות ללא נוקשות. (פרק 1 (Body-Mind Centering® – מסת הנוזלים Fluid Mass) ופרק 5 (קליניקת המחקר הגופני) · טבלה א׳ שורה #9)",
    "Experiencing the body as a fluid system (BMC® Fluid Mass), allowing momentum and weight to travel like a continuous wave through tissues without rigidity. (Ch. 1 BMC® Fluid Mass & Ch. 5 Embodied Clinic · Table A #9)",
    "small_dance"
  ],
  [
    "קואורדינציה רב-גפית (Multi-Limb Coordination)",
    "Multi-Limb Coordination",
    "גפיים מנותקות הפועלות בכאוס",
    "Disconnected limbs moving chaotically",
    "סנכרון תנועתי של גפיים ומרכז",
    "Connected coordination of limbs, head, tail, and core",
    "תנועתיות יתר מנופפת (\"פלאילינג\")",
    "Flailing hyper-mobility of the limbs",
    "קישוריות פנימית בין ארבע הגפיים, הראש והזנב אל מרכז הגוף, כך שכל איבר זמין לתמיכה או להستת תנופה באופן הרמוני. (פרק 2 (מערכת LMA / BESS – ממד הגוף Body וקישוריות סומטית) · טבלה א׳ שורה #20)",
    "Internal connectivity linking all four limbs, head, and tail to the core so every part is available for harmonious support or momentum redirection. (Ch. 2 LMA/BESS Body Connectivity · Table A #20)",
    "small_dance"
  ],
  [
    "אינרציה והתמדה (Inertia)",
    "Inertia",
    "קפיאה; קושי בייצור תנופה",
    "Freezing; difficulty generating momentum",
    "רכיבה על כוח ההתמדה לחיסכון",
    "Riding inertia for effortless economy of motion",
    "היסחפות חסרת שליטה בכוח המסה",
    "Unchecked sweeping away by mass inertia",
    "ניצול נטייתו הטבעית של גוף בתנועה להתמיד בתנועתו, כך שהרקדנים \"רוכבים\" על האנרגיה הקינטית הקיימת במקום להתאמץ מחדש בכל רגע. (פרק 2 (רובד ראשון – המכניקה הסומטית: מומנטום ואינרציה) · טבלה א׳ שורה #17)",
    "Harnessing a moving body's natural tendency to stay in motion, letting dancers ride existing kinetic energy instead of muscling anew each moment. (Ch. 2 Somatic Mechanics – Momentum & Inertia · Table A #17)",
    "small_dance"
  ],
  [
    "כוח צנטריפוגלי (Centrifugal)",
    "Centrifugal Force",
    "היצמדות לסיבוב קטן ומכווץ",
    "Cramped, tight rotational clinging",
    "שימוש בסיבוב למעוף וקלילות",
    "Using spiral rotation for lift and lightness",
    "הטחה מסוכנת של השותף בחלל",
    "Dangerous slinging of the partner through space",
    "שימוש בתנועה ספירלית ומעגלית סביב ציר משותף כדי לייצר קלילות, ריחוף והרמות נטולות מאמץ שרירי. (פרק 1 (מופע הפתיחה \"מגנזיום\" ואייקידו – תנועה ספירלית וכוחות סיבוביים) · טבלה א׳ שורה #18)",
    "Using spiral and circular motion around a shared axis to generate buoyancy, suspension, and effortless lifts. (Ch. 1 \"Magnesium\" & Aikido Spiral Forces · Table A #18)",
    "small_dance"
  ],
  [
    "מיקרו-תנודות שיווי משקל (Micro-Balance Oscillations)",
    "Micro-Balance Oscillations",
    "ניסיון נואש לשמור על סטטיות",
    "Desperate attempt to remain rigidly static",
    "משחק סקרן עם תנודות היציבה",
    "Curious play with subtle postural oscillations",
    "ערעור מתמיד וטורדני של היציבה",
    "Restless, disruptive destabilizing of posture",
    "שימוש בסטיות הזעירות משיווי המשקל כזרעים לתנועה חדשה במקום לחסום אותן במתח שרירי סטטי. (פרק 1 ופרק 5 (סטיב פקסטון – הריקוד הקטן ומיקרו-תנודות של היציבה) · טבלה א׳ שורה #24)",
    "Allowing tiny departures from balance to become seeds for new movement rather than locking them down with static muscular tension. (Ch. 1 & Ch. 5 Steve Paxton – The Small Dance · Table A #24)",
    "small_dance"
  ],
  [
    "בינה חייתית (Animal Mind)",
    "Animal Mind",
    "שליטה שכלית מוגזמת בתנועה",
    "Over-intellectualized control of movement",
    "תגובה רפלקסיבית מהירה ממחשבה",
    "Reflexive response faster than verbal thought",
    "תנועה גסה חסרת קשב תפיסתי",
    "Rough reactivity lacking perceptual listening",
    "האינטליגנציה הרפלקסיבית והאינסטינקטיבית הפועלת מתחת לעצמי החברתי המעוצב, דרך ערוצים תחושתיים-מוטוריים מהירים מהמחשבה המילולית. (פרק 1 (סטיב פקסטון והאינטליגנציה החייתית – Animal Intelligence) · טבלה א׳ שורה #15)",
    "Reflexive, instinctive intelligence operating beneath the social persona through sensorimotor pathways faster than verbal calculation. (Ch. 1 Steve Paxton – Animal Intelligence · Table A #15)",
    "small_dance"
  ],
  [
    "חישת הפלחים (Segmental Sense)",
    "Segmental Sense",
    "מגע שטחי בעור בלבד",
    "Superficial skin-only contact",
    "חישת הארגון המבני של השותף",
    "Sensing the partner's internal structural segments",
    "מניפולציה כוחנית על מבנה האחר",
    "Forceful manipulation of the partner's structure",
    "זיהוי ה\"פלחים\" – הארגון הפיזי הפנימי ודפוסי התגובה של השותף – מתוך הקשבה למבנה שלו וללא ניסיון לפרק או לכפות עליו תנועה. (פרק 1 (זוהר רבינוביץ׳ – מטאפורת קילוף התפוז וזיהוי ה\"פלחים\") · טבלה א׳ שורה #14)",
    "Recognizing the \"segments\"—the partner's internal structural organization and response patterns—through respectful listening without forcing or pulling apart. (Ch. 1 Zohar Rabinowitz – Orange Peeling Metaphor · Table A #14)",
    "keluf"
  ],
  [
    "קילוף שכבות (Peeling Layers)",
    "Peeling Layers",
    "ריקוד עם \"מסכות\" הגנה סגנוניות",
    "Dancing behind stylistic protective masks",
    "הסרת קישוטים למגע ישיר בליבה",
    "Shedding ornamentation for direct core contact",
    "חשיפה פולשנית ללא הגנה ובסיס",
    "Invasive exposure without grounding or safety",
    "קילוף הדרגתי של שכבות הגנה ומסכות סגנוניות של \"רקדן\" כדי לפגוש את האמת הפשוטה של המשקל והמגע האנושי החשוף. (פרק 1 (זוהר רבינוביץ׳ – \"קלפתי תפוז\" ודיוק המגע) · טבלה א׳ שורה #11)",
    "Gradually peeling away defensive layers and dancerly mannerisms to meet the simple truth of weight and honest human contact. (Ch. 1 Zohar Rabinowitz – Orange Peeling · Table A #11)",
    "keluf"
  ],
  [
    "מודל טנסגריטי (Tensegrity)",
    "Tensegrity Model",
    "גוף \"קורס\" ללא מתח שלדי פנימי",
    "Collapsed structure lacking internal tensile tone",
    "מתח שלדי רציף המחלק עומסים",
    "Continuous elastic tension distributing load evenly",
    "מתח מוגזם המייצר נוקשות מבנית",
    "Over-tightening creating rigid structural lock",
    "שלמות מבנית מבוססת מתח (Tensile Integrity): הרשת הפאציאלית והשרירית עוטפת את העצמות במתח אלסטי אחיד המפזר עומסים בכל הגוף. (פרק 2 (סעיף 4: הרשת הפאציאלית והשלדית כמוליכת תנודות) · טבלה א׳ שורה #22)",
    "Tensile Integrity: the fascial and muscular web wraps the skeleton in continuous elastic tension that distributes loads across the whole body. (Ch. 2 Fascial & Skeletal Network · Table A #22)",
    "small_dance"
  ],
  [
    "דיוק מכני (Mechanical Truth)",
    "Mechanical Truth",
    "תנועה עמומה שאינה נשמעת לפיזיקה",
    "Vague movement ignoring physical forces",
    "תקשורת פיזית מדויקת ופשוטה",
    "Clear, honest physical communication",
    "ניסיון טכנוקרטי \"לתקן\" את האחר",
    "Technocratic urge to \"correct\" the partner",
    "חתירה אל \"האמת המכנית\" של המשקל והכוחות הפיזיקליים הפועלים בנקודת המגע, ללא זיוף או העמדת פנים תנועתית. (פרק 1 (זוהר רבינוביץ׳ – חתירה אל \"האמת המכנית\" של המשקל) · טבלה א׳ שורה #30)",
    "Seeking the \"mechanical truth\" of weight and physical forces at the point of contact, without faking or performative pretense. (Ch. 1 Zohar Rabinowitz – Mechanical Truth of Weight · Table A #30)",
    "small_dance"
  ]
];

// ב. ציר המגע, התכווננות ותפיסה (Touch, Attunement & Perception) — 30 מושגים
const PERCEPTION_RAW: RawParamTuple[] = [
  [
    "העור כאיבר חישה (Skin Sensing)",
    "Skin Sensing",
    "העור כמעטפת אטומה ומחסום",
    "Skin experienced as a sealed barrier",
    "עור רגיש הקורא את הפרטנר והרצפה",
    "Sensitive skin reading partner and floor",
    "רגישות יתר הגורמת לנסיגה ממגע",
    "Hypersensitivity causing withdrawal from touch",
    "חוויית מעטפת העור כקרום חי, נושם וחצי-חדיר הקולט מידע עשיר על כיוון, חום, טונוס ומרקם מהרצפה ומהשותף. (פרק 2 (תיאוריית \"הקרום המשתנה\" – The Mutable Membrane) ופרק 5 (כוונון סנסורי) · טבלה ב׳ שורה #3)",
    "Experiencing the skin envelope as a living, breathing, semi-permeable membrane receiving rich cues of direction, warmth, tone, and texture from floor and partner. (Ch. 2 The Mutable Membrane & Ch. 5 Sensory Tuning · Table B #3)",
    "sensory_tuning"
  ],
  [
    "עקיבה והובלה (Pacing & Lead)",
    "Pacing & Leading",
    "פסיביות מוחלטת ללא הצעת כיוון",
    "Total passivity without offering direction",
    "חילופין נזילים של הובלה ועקיבה",
    "Fluid alternation of leading and following",
    "הובלה רודנית ונוקשה ללא קשב",
    "Domineering, rigid leading without listening",
    "פירוק ההפרדה הנוקשה בין מוביל למובל: תהליך תנודתי של נטילת סוכנות והתמסרות לה עד להתמוססות ההובלה (Dissolution of Leadership). (פרק 1 (סטיב פקסטון), פרק 2 (סוכנות בין-קינסטתית) ופרק 5 (משחק המראה – ליאור נוי) · טבלה ב׳ שורה #13)",
    "Dissolving the rigid divide between leader and follower: a fluid interplay of taking agency and yielding until leadership itself dissolves into co-movement. (Ch. 1 Paxton, Ch. 2 Inter-Kinesthetic Agency & Ch. 5 Mirror Game · Table B #13)",
    "sensory_tuning"
  ],
  [
    "נוכחות ברגע (Presence)",
    "Somatic Presence",
    "תודעה הנודדת לעבר או לעתיד",
    "Mind wandering to past or future plans",
    "עיגון מלא ב\"כאן ועכשיו\" הסומטי",
    "Full anchoring in the somatic Here and Now",
    "קיבעון ברגע המונע זיהוי מהלכים",
    "Tunnel fixation blocking broader trajectory awareness",
    "נוכחות מלאה ב\"כאן ועכשיו\" הגופני והעדפת החישה והפעולה המיידית על פני ניתוח מילולי או תכנון עתידי. (פרק 1 (פסיכותרפיית גוף-נפש וגשטאלט – אריה בורשטיין וג׳יימס קפנר: כאן ועכשיו) · טבלה ב׳ שורה #12)",
    "Full presence in the bodily Here and Now, prioritizing immediate sensing and responsive action over verbal analysis or future planning. (Ch. 1 Somatic Gestalt – Bursztyn & Kepner · Table B #12)",
    "sensory_tuning"
  ],
  [
    "קשב טקטילי (Tactile Attention)",
    "Tactile Attention",
    "קשב מפוזר; מגע טכני ומנותק",
    "Scattered attention; mechanical, detached touch",
    "\"ציור\" והקרנת קשב דרך המגע",
    "Casting and radiating attention through touch",
    "קשב חודרני ומציף (\"סינוור\")",
    "Intrusive, overwhelming focus (\"glare\")",
    "העיקרון שלפיו \"תשומת לב היא כוח טקטילי\" (Attention is Tactile): הקשב הגופני פועל כאיבר חישה אקטיבי המקרין כוונה ומעצב את גבולות המפגש. (פרק 1 (ניטה ליטל – Nita Little: Attention is Tactile / Casting Attention) · טבלה ב׳ שורה #1)",
    "The principle that \"Attention is Tactile\": bodily attention acts as an active sensing organ that casts intention and shapes the relational container. (Ch. 1 Nita Little – Attention is Tactile / Casting Attention · Table B #1)",
    "sensory_tuning"
  ],
  [
    "כוונון פנימי (Tuning In)",
    "Tuning In",
    "כניסה לריקוד ללא הכנה סנסורית",
    "Rushing into dance without sensory preparation",
    "שימוש ב\"צ'ק-ליסט לפני טיסה\"",
    "Practicing the sensory \"Pre-Flight Checklist\"",
    "שהייה ממושכת בבדיקה המונעת מפגש",
    "Endless self-checking that avoids partner contact",
    "הכנה סנסורית ומדיטטיבית לפני הכניסה לריקוד: פתיחת השמיעה, ריכוך המבט, חישת העור והעמקת הקשב אל השלד והנוזלים. (פרק 1 (ננסי סטארק סמית׳ – Underscore) ופרק 5 (סעיף 6: כוונון סנסורי / Pre-Flight Checklist) · טבלה ב׳ שורה #5)",
    "Meditative sensory preparation before entering a dance: opening hearing, softening gaze, awakening skin, and deepening awareness into bones and fluids. (Ch. 1 Underscore & Ch. 5 Pre-Flight Checklist · Table B #5)",
    "sensory_tuning"
  ],
  [
    "קשר עין (Gaze & Eye Contact)",
    "Gaze & Eye Contact",
    "הימנעות ממבט או בהייה קפואה",
    "Gaze avoidance or frozen staring",
    "שימוש מותאם במבט לתיאום ואמון",
    "Attuned use of gaze for orientation and trust",
    "מבט חודרני המחליף את הקשב הגופני",
    "Intrusive gaze overriding proprioceptive listening",
    "שימוש גמיש ומכוון במבט ובאוריינטציה מרחבית לכינון קשר ראשוני ואמון, מבלי שהראייה תשתלט על ההקשבה הפרופריוצפטיבית. (פרק 2 (סולם SEAM – אוריינטציה מרחבית, וממצאי Dual-Brain EEG על קשב חברתי ומבט) · טבלה ב׳ שורה #16)",
    "Flexible, attuned use of gaze and spatial orientation to establish initial connection and trust without letting vision dominate proprioceptive listening. (Ch. 2 SEAM Spatial Orientation & Dual-Brain EEG · Table B #16)",
    "sensory_tuning"
  ],
  [
    "רציפות קשב (Continuous Focus)",
    "Continuous Focus",
    "קשב מקוטע הנודד לעיתים קרובות",
    "Fragmented focus drifting into mind-wandering",
    "תשומת לב יציבה הזורמת עם התנועה",
    "Steady attention flowing continuously with motion",
    "מתח מנטלי קפוץ מרוב ריכוז",
    "Clenched mental strain from over-concentration",
    "שמירה על רצף תודעתי ער בתוך התנועה המשותפת, המונע גלישה לנדידת מחשבות (Mind Wandering) או טייס אוטומטי. (פרק 1 (ננסי סטארק סמית׳ – מדיטציה בתנועה) ופרק 4 (מניעת Mind Wandering) · טבלה ב׳ שורה #9)",
    "Maintaining an awake continuum of awareness inside shared movement, preventing drift into mind-wandering or mechanical autopilot. (Ch. 1 Moving Meditation & Ch. 4 Preventing Mind Wandering · Table B #9)",
    "sensory_tuning"
  ],
  [
    "תחושת בית (Feeling at Home)",
    "Feeling at Home",
    "חיפוש מתמיד אחר גירויים חיצוניים",
    "Restless chasing after external stimulation",
    "חזרה לביטחון ולשקט שבמגע",
    "Returning to safety and quietness inside contact",
    "הימנעות מאתגר והסתגרות במוכר",
    "Retreating into comfort zones to avoid challenge",
    "היכולת למצוא עוגן פנימי, נינוחות ושקט בתוך המגע והתנועה, כך שהגוף נחווה כבית בטוח גם בתוך אי-ודאות. (סיכום ומסקנות אינטגרטיביות (\"למצוא תמיד את הדרך חזרה הביתה\") · טבלה ב׳ שורה #24)",
    "Finding an internal anchor, ease, and quietness inside touch and motion so the body feels like a safe home even amidst uncertainty. (Integrative Conclusion – \"Finding the Way Back Home\" · Table B #24)",
    "sensory_tuning"
  ],
  [
    "חישה היקפית (Peripheral Sense)",
    "Peripheral Sense",
    "מיקוד ראייתי צר (Oculocentric)",
    "Narrow, tunnel-vision focus (oculocentric)",
    "\"ראייה דרך הגוף\"; ערנות סביבתית",
    "\"Seeing through the body\"; 360° room awareness",
    "הצפה חושית; אובדן המרכז העצמי",
    "Sensory overload; losing one's own center",
    "פתיחת החושים לקשב כפול: השקעה עמוקה בדיאלוג עם השותף ובו-זמנית ערנות היקפית למרחב הג׳אם כולו. (פרק 5 (כוונון סנסורי – ראייה רכה 360 מעלות) ופרק 6 (קשב כפול בג׳אם) · טבלה ב׳ שורה #2)",
    "Opening the senses to dual awareness: deep immersion in the partner dialogue alongside peripheral attentiveness to the entire jam space. (Ch. 5 360° Soft Focus & Ch. 6 Dual Awareness in the Jam · Table B #2)",
    "sensory_tuning"
  ],
  [
    "הפיכות המגע (Reversibility)",
    "Reversibility of Touch",
    "חוויית הנגיעה כפעולה חד-כיוונית",
    "Experiencing touch as a one-way act",
    "הפנמה ש\"לגעת זה להינגע בו-זמנית\"",
    "Embodying that \"to touch is to be touched simultaneously\"",
    "אובדן מוחלט של נפרדות הסובייקט",
    "Complete loss of self-other boundary distinction",
    "עקרון היסוד הפנומנולוגי של מוריס מרלו-פונטי: ההבנה שאי אפשר לגעת באחר מבלי להינגע על ידו באותו רגע עצמו. (פרק 1 (פנומנולוגיה של הגוף – מוריס מרלו-פונטי: Reversibility of Touch) · טבלה ב׳ שורה #8)",
    "Maurice Merleau-Ponty's foundational phenomenological principle: recognizing that one cannot touch another without simultaneously being touched in that very instant. (Ch. 1 Phenomenology of the Body – Reversibility of Touch · Table B #8)",
    "sensory_tuning"
  ],
  [
    "אמפתיה קינסטטית (Empathy)",
    "Kinesthetic Empathy",
    "תנועה מכנית ללא הידהוד רגשי",
    "Mechanical movement without emotional resonance",
    "חיבור אמפתי דרך טונוס הגוף",
    "Empathic resonance through bodily tone and rhythm",
    "הצפה רגשית (Enmeshment) וטמיעה",
    "Emotional flooding and enmeshment",
    "שימוש בחישה הפרופריוצפטיבית כדי לחוש באופן גופני את מצבו של האחר דרך טונוס וקצב, תוך שמירה על הבחנה בין עצמי לאחר (Self-Other Distinction). (פרק 2 (ממדים רגשיים ובין-אישיים – סעיף 1: אמפתיה קינסטטית וממצאי Dual-Brain EEG) · טבלה ב׳ שורה #6)",
    "Using proprioceptive sensing to feel the partner's state through tone and rhythm while preserving clear self-other distinction. (Ch. 2 Emotional & Interpersonal Dimensions – Kinesthetic Empathy & Dual-Brain EEG · Table B #6)",
    "sensory_tuning"
  ],
  [
    "מחוות מינוריות (Minor Gestures)",
    "Minor Gestures",
    "התעלמות מנשימה, דופק ורעד",
    "Overlooking subtle breath, pulse, and micro-tremors",
    "הקשבה עדינה לתמורות זעירות",
    "Delicate listening to microscopic shifts",
    "ייחוס דרמה ומשמעות לכל רעד קל",
    "Over-dramatizing every slight tremor",
    "קשב לשינויים מיקרוסקופיים בנשימה, בדופק ובטונוס של השותף לפני שהם הופכים לתנועה גדולה וגלויה במרחב. (פרק 2 (הגוף כפעמון מקשיב) ופרק 6 (פוליטיקה של מחוות מינוריות) · טבלה ב׳ שורה #4)",
    "Attending to microscopic shifts in the partner's breath, pulse, and tone before they unfold into large, visible movements in space. (Ch. 2 The Body as a Listening Bell & Ch. 6 Politics of Minor Gestures · Table B #4)",
    "sensory_tuning"
  ],
  [
    "גישוש סבלני (Patient Probing)",
    "Patient Probing",
    "חדירה מהירה ובוטה למגע עמוק",
    "Abrupt, hasty push into deep contact",
    "גישוש עדין הממתין להיענות השלד",
    "Gentle probing that waits for skeletal response",
    "היסוס יתר המונע יצירת מגע ראשוני",
    "Excessive hesitation preventing initial contact",
    "כניסה הדרגתית ומכבדת דרך שכבות הרקמה, הממתינה להיענות פנימית של השלד והנשימה לפני העמקת המשקל. (פרק 1 (זוהר רבינוביץ׳ – קילוף שכבות סבלני וטאי צ׳י Push Hands) · טבלה ב׳ שורה #25)",
    "Gradual, respectful entry through tissue layers that waits for an internal response from skeleton and breath before deepening weight. (Ch. 1 Zohar Rabinowitz – Patient Peeling & Tai Chi Push Hands · Table B #25)",
    "sensory_tuning"
  ],
  [
    "מרחב אחורי (Back Space)",
    "Back Space Awareness",
    "התעלמות מהמרחב שמאחורי הגב",
    "Neglecting the space behind the back",
    "מודעות מלאה למרחב דרך עור הגב",
    "Full spatial awareness through the dorsal skin",
    "חרדה מהמרחב האחורי המכווצת גוף",
    "Anxiety about back space causing bodily contraction",
    "פיתוח מודעות פרופריוצפטיבית וטקטילית למרחב שמאחורי הגוף, המאפשרת להישען לאחור ולהתגלגל בביטחון. (פרק 1 (תפיסת המרחב הספרי וננסי סטארק סמית׳) · טבלה ב׳ שורה #17)",
    "Cultivating proprioceptive and tactile awareness of the space behind the body, enabling confident backward leaning and rolling. (Ch. 1 Spherical Space & Nancy Stark Smith · Table B #17)",
    "sensory_tuning"
  ],
  [
    "השהיית שיפוט (Suspension)",
    "Suspending Judgment",
    "צנזורה עצמית וניסיון להיראות יפה",
    "Self-censorship and trying to look graceful",
    "נוכחות חשופה, פשוטה ולא שיפוטית",
    "Unfiltered, simple, non-judgmental presence",
    "זלזול מוחלט בבטיחות ובאסתטיקה",
    "Reckless disregard for safety and care",
    "שחרור מהצורך להרשים או לבקר את עצמי ואת השותף, לטובת עמדת חקירה פנומנולוגית פתוחה וסקרנית. (פרק 1 (מרד הג׳דסון בבלט המסורתי) וסיכום המסמך · טבלה ב׳ שורה #19)",
    "Releasing the need to impress or critique oneself or the partner in favor of an open, curious phenomenological inquiry. (Ch. 1 Judson Dance Theater & Conclusion · Table B #19)",
    "sensory_tuning"
  ],
  [
    "חוסן ותיקון (Rupture & Repair)",
    "Rupture & Repair",
    "שיבוש מוביל לקיפאון ומבוכה",
    "Misattunement leads to freeze and awkwardness",
    "שימוש בשיבוש כפתח ליצירתיות",
    "Turning misattunement into a doorway for creativity",
    "ניסיון כוחני ומבוהל \"לתקן\" מגע",
    "Panicked, forceful attempt to \"fix\" contact",
    "היכולת לפגוש רגעי אי-התכווננות (Misattunement) ודיס-סנכרון ללא בהלה, ולהפוך את התיקון התנועתי (Repair) למנוע של חוסן ויצירתיות. (פרק 2 (תהליכי התכווננות, אי-התכווננות ותיקון) ופרק 4 (דיס-סנכרון ויצירתיות – אסף בכרך) · טבלה ב׳ שורה #18)",
    "Meeting moments of misattunement and desynchrony without panic, turning movement repair into an engine of resilience and fresh emergence. (Ch. 2 Attunement & Repair & Ch. 4 Asaf Bachrach · Table B #18)",
    "lma_resiliency"
  ],
  [
    "מקצב פנימי (Internal Rhythm)",
    "Internal Rhythm",
    "תנועה לפי תכתיב חיצוני מאולץ",
    "Moving to a forced external tempo",
    "חיבור לקצב הנשימה והדופק הטבעי",
    "Connecting to organic breath and heart rhythm",
    "התעלמות מוחלטת מהמקצב של הפרטנר",
    "Ignoring the partner's rhythm entirely",
    "הקשבה למקצבים הפיזיולוגיים והאוטונומיים (נשימה, דופק HRV) ולסנכרון התזמוני הצומח מתוך המפגש. (פרק 2 (סולם SEAM – סנכרון תזמוני וצימוד אוטונומי HRV/EDA) · טבלה ב׳ שורה #29)",
    "Listening to physiological and autonomic rhythms (breath, HRV pulse) and the timing synchrony emerging organically from the duet. (Ch. 2 SEAM Timing Synchrony & Autonomic Coupling · Table B #29)",
    "sensory_tuning"
  ],
  [
    "המרחב כשותף (Space as Partner)",
    "Space as Partner",
    "המרחב נתפס כחלל ריק ודומם",
    "Space perceived as an empty, inert void",
    "דיאלוג חי עם נפח החלל והאדמה",
    "Living dialogue with spatial volume and earth",
    "הצפה מהמרחב המאבדת את הקשר",
    "Getting lost in space and losing partner contact",
    "חוויית החלל סביב הגופים כנפח פעיל ותומך שניתן להישען לתוכו ולעצב אותו יחד. (פרק 1 (ניטה ליטל – Casting Attention ואקו-פילוסופיה) · טבלה ב׳ שורה #20)",
    "Experiencing the space around the bodies as an active, supportive volume that can be leaned into and sculpted together. (Ch. 1 Nita Little – Casting Attention & Eco-Philosophy · Table B #20)",
    "sensory_tuning"
  ],
  [
    "עיכוב תגובה (Inhibition)",
    "Response Inhibition",
    "תגובה אוטומטית, אימפולסיבית",
    "Automatic, impulsive habitual reaction",
    "עצירת ההרגל לגילוי ה\"לא נודע\"",
    "Pausing habit to discover the \"Not Known Yet\"",
    "השהיה מוגזמת המובילה לקפיאה",
    "Excessive inhibition leading to paralysis",
    "פיתוח \"סגולת שלילה בין-קינסטתית\" (Negative Capability): השהיית הדפוס האוטומטי ויכולת לשהות במצב של \"אי-ידיעה גופנית עדיין\" (Embodied Not Knowing Yet). (פרק 2 (סוכנות בין-קינסטתית – טורנטס, בכרך ולארוש: Negative Capability) · טבלה ב׳ שורה #7)",
    "Cultivating inter-kinesthetic Negative Capability: inhibiting automatic habits to dwell in \"Embodied Not Knowing Yet\". (Ch. 2 Inter-Kinesthetic Agency – Torrents, Bachrach & Laroche · Table B #7)",
    "sensory_tuning"
  ],
  [
    "הקשבה לרקמות (Tissue Listening)",
    "Tissue Listening",
    "חשיבה מילולית על הצעד הבא",
    "Verbal planning of the next move",
    "שאלת מחקר המנוסחת בתוך הרקמות",
    "Physical inquiry formulated inside the tissues",
    "הצפה סומטית המשתקת את הפעולה",
    "Somatic overwhelm paralyzing action",
    "ניסוח שאלה פיזית מתמדת בתוך רקמות הגוף (עצמות, שרירים, פאציה ועצבים) במקום במיינד המילולי. (פרק 1 (דניאל לפקוף – Daniel Lepkoff: השאלה הפיזית ברקמות) ופרק 2 (הפעמון המקשיב) · טבלה ב׳ שורה #10)",
    "Formulating an ongoing physical question directly inside body tissues (bones, muscles, fascia, nerves) rather than in the verbal mind. (Ch. 1 Daniel Lepkoff & Ch. 2 The Listening Bell · Table B #10)",
    "sensory_tuning"
  ],
  [
    "תהודה רגשית (Resonance)",
    "Emotional Resonance",
    "מגע מנוכר ומרוחק רגשית",
    "Emotionally detached, cold contact",
    "שהייה ב\"טווח הזהב\" של השפעה",
    "Dwelling in the \"Golden Zone\" of mutual resonance",
    "טשטוש גבולות רגשי (Flooding)",
    "Emotional flooding and boundary blurring",
    "איזון בין השפעה הדדית (Mutual Influence במודל APIM) לבין ויסות עצמי רגשי, ללא הצפה או טשטוש גבולות. (פרק 2 (מודל APIM – שו לי, ומנועי התנועה הרגשיים של צחור ושפיר) ופרק 4 (טרייד-אוף סנכרון וויסות עצמי) · טבלה ב׳ שורה #14)",
    "Balancing mutual influence (APIM model) with emotional self-regulation, staying resonant without emotional flooding or boundary loss. (Ch. 2 APIM Model, Tsachor & Shafir & Ch. 4 Synchrony Trade-off · Table B #14)",
    "lma_resiliency"
  ],
  [
    "זיהוי דפוסים (Pattern Read)",
    "Pattern Reading",
    "חזרתיות עיוורת על הרגלים",
    "Blind repetition of unconscious habits",
    "זיהוי דפוסי הגנה שנחשפים במגע",
    "Recognizing holding and attachment patterns in touch",
    "שיפוטיות וביקורת כלפי דפוסי האחר",
    "Judgmental analysis of the partner's patterns",
    "קריאה קשובה ולא-שיפוטית של דפוסי החזקה, היקשרות והגנה הרשומים בגוף ונחשפים דרך ויסות המשקל והמרחב. (פרק 1 (זוהר רבינוביץ׳ – זיהוי ה\"פלחים\") ופרק 2 (שופר-אנגלהרד – דפוסי היקשרות ב-CI) · טבלה ב׳ שורה #15)",
    "Attentive, non-judgmental reading of holding, attachment, and defensive patterns inscribed in the body and revealed through weight and spatial regulation. (Ch. 1 Zohar Rabinowitz & Ch. 2 Shuper-Engelhard · Table B #15)",
    "sensory_tuning"
  ],
  [
    "דיוק תחושתי (Sensory Acuity)",
    "Sensory Acuity",
    "קהות חושית וחוסר רגישות",
    "Sensory numbness and dullness",
    "קריאת שינויי טמפרטורה וטונס",
    "Reading subtle shifts in warmth, conductivity, and tone",
    "פירוק מוגזם של התחושות לפרטים",
    "Over-dissecting sensations into fragments",
    "חדות הבחנה אינטרוצפטיבית ופרופריוצפטיבית המאפשרת לקלוט שינויים עדינים במוליכות, בחום ובמתח הרקמות. (פרק 2 (הפעמון המקשיב ומדדי מוליכות עורית EDA / NSTE) · טבלה ב׳ שורה #21)",
    "Interoceptive and proprioceptive acuity that detects subtle shifts in skin conductivity, warmth, and tissue tension. (Ch. 2 The Listening Bell & EDA/NSTE Metrics · Table B #21)",
    "sensory_tuning"
  ],
  [
    "ראייה דרך הגוף (Body Vision)",
    "Body Vision",
    "הסתמכות עיוורת על הראייה בלבד",
    "Relying solely on direct eyesight",
    "חישת הרצפה והסביבה דרך השותף",
    "Sensing floor and space through the partner's skeleton",
    "עצימת עיניים מוחלטת המסכנת אחרים",
    "Reckless eye-closing that endangers others in the room",
    "היכולת \"לראות\" את מיקום הרצפה ואת מבנה המרחב דרך שרשרת המגע השלדית של הפרטנר גם כשקו הראייה הישיר מוסתר. (פרק 1 (ניטה ליטל – קוגניציה מגולמת ותשומת לב טקטילית) · טבלה ב׳ שורה #22)",
    "The capacity to \"see\" the floor and surrounding space through the partner's skeletal contact chain even when direct sight is occluded. (Ch. 1 Nita Little – Embodied Cognition & Tactile Attention · Table B #22)",
    "sensory_tuning"
  ],
  [
    "סינון רעשים (Noise Reduction)",
    "Noise Reduction",
    "תנועה עמוסה במחוות חברתיות",
    "Movement cluttered with social appeasement gestures",
    "תנועה מזוקקת ונטולת קישוטים",
    "Distilled, unornamented somatic clarity",
    "יובש תנועתי מחוסר חיוניות",
    "Sterile dryness lacking vitality",
    "ניקוי ערוץ התקשורת הגופני מרעשי רקע, מחוות ריצוי חברתיות ומאמץ שרירי מיותר לטובת בהירות סומטית. (פרק 1 (סטיב פקסטון וזוהר רבינוביץ׳ – הסרת מסכות וקישוטים) · טבלה ב׳ שורה #23)",
    "Clearing the bodily communication channel of background noise, social appeasement gestures, and excess muscular effort for somatic clarity. (Ch. 1 Steve Paxton & Zohar Rabinowitz · Table B #23)",
    "sensory_tuning"
  ],
  [
    "תפיסת פלחים (Segmental View)",
    "Segmental Perception",
    "ראיית הגוף כגוש אחד בלתי מובחן",
    "Perceiving the body as a single undifferentiated block",
    "הבנת הארגון של מפרקים ושרירים",
    "Sensing the fine articulation of joints and segments",
    "התייחסות לפרטנר כמנגנון מכני מפורק",
    "Treating the partner as a disassembled mechanical object",
    "הבחנה תפיסתית עדינה בין אזורי הגוף השונים של השותף והאופן שבו הם מתארגנים זה ביחס לזה. (פרק 1 (זוהר רבינוביץ׳ – מטאפורת קילוף התפוז וזיהוי הפלחים) · טבלה ב׳ שורה #27)",
    "Fine perceptual differentiation between the partner's distinct body regions and how they organize in relation to one another. (Ch. 1 Zohar Rabinowitz – Orange Peeling & Segments · Table B #27)",
    "keluf"
  ],
  [
    "מודעות לנוזלים (Fluid Sensing)",
    "Fluid Sensing",
    "תחושת גוף מאובן ונוקשה",
    "Feeling petrified, rigid, and dry",
    "שימוש בנוזלי הגוף כמוליכי גלים",
    "Using body fluids as wave conductors",
    "התמוססות מוחלטת ללא יכולת תמיכה",
    "Total dissolution lacking structural support",
    "הקשבה לתנועת הנוזלים והנשימה התאית (Cellular Breathing) כמדיום המעביר הדהוד ותנועה בין שני הגופים. (פרק 1 (Body-Mind Centering® – בוני ביינברידג׳ כהן: מסת הנוזלים ונשימה תאית) · טבלה ב׳ שורה #28)",
    "Listening to fluid movement and cellular breathing as the medium transmitting resonance and motion between two bodies. (Ch. 1 BMC® – Fluid Mass & Cellular Breathing · Table B #28)",
    "sensory_tuning"
  ],
  [
    "מגע סינסתטי (Synesthetic Touch)",
    "Synesthetic Touch",
    "הפרדה נוקשה בין ערוצי החושים",
    "Rigid separation between sensory channels",
    "חיבור חושי המאפשר \"לראות\" במגע",
    "Cross-modal integration allowing touch to \"see\"",
    "בלבול תפיסתי המקשה על תפקוד",
    "Perceptual confusion hindering spatial orientation",
    "מיזוג בין-חושי שבו המגע מתרגם מיד לתמונה מרחבית והראייה נחווית כנגיעה רכה בחלל. (פרק 1 (מוריס מרלו-פונטי – הפנומנולוגיה של התפיסה וניטה ליטל) · טבלה ב׳ שורה #11)",
    "Inter-sensory fusion where touch translates immediately into spatial imagery and vision is experienced as a soft touch in space. (Ch. 1 Merleau-Ponty & Nita Little · Table B #11)",
    "sensory_tuning"
  ],
  [
    "אינטגרציה קוגניטיבית (Cognitive Integration)",
    "Cognitive Integration",
    "ניתוק בין החוויה להבנתה",
    "Disconnection between raw experience and insight",
    "תרגום התחושה לתובנה רפלקטיבית",
    "Translating somatic sensation into reflective insight",
    "עיסוק יתר מילולי בזמן התנועה",
    "Excessive verbalization during live movement",
    "הפעלת \"הקרום המטאפיזי\" (Metaphysical Membrane): עיבוד החוויה הסומטית והזיכרון הגופני לתובנה מודעת בסיום המחקר התנועתי. (פרק 2 (תיאוריית הקרום המשתנה – הקרום המטאפיזי) ופרק 5 (קליניקת המחקר הגופני שלב 3) · טבלה ב׳ שורה #26)",
    "Engaging the Metaphysical Membrane: distilling somatic experience and bodily memory into conscious reflective insight at the close of movement inquiry. (Ch. 2 Mutable Membrane & Ch. 5 Embodied Clinic Phase 3 · Table B #26)",
    "sensory_tuning"
  ],
  [
    "תפיסה ספרית (Spherical Gaze)",
    "Spherical Gaze",
    "ראיית מנהרה הממוקדת בנקודת המגע",
    "Tunnel vision locked onto the contact point",
    "קשב פנורמי ב-360 מעלות",
    "Panoramic 360-degree spherical awareness",
    "פיזור קשב המאבד את נקודת המגע",
    "Diffuse attention that loses the point of contact",
    "שילוב בין מיקוד טקטילי בנקודת המגע לבין תודעה מרחבית כדורית הפתוחה לכל הכיוונים בו-זמנית. (פרק 1 (סטיב פקסטון וננסי סטארק סמית׳) ופרק 5 (כוונון סנסורי 360 מעלות) · טבלה ב׳ שורה #30)",
    "Combining tactile focus at the point of contact with spherical spatial awareness open to all directions simultaneously. (Ch. 1 Paxton & Stark Smith & Ch. 5 360° Sensory Tuning · Table B #30)",
    "sensory_tuning"
  ]
];

// ג. ציר הזמן, התפתחות ולמידה (Time, Evolution & Behavioral Learning) — 30 מושגים
const BEHAVIOR_RAW: RawParamTuple[] = [
  [
    "גישוש והזמנה (Invitation)",
    "Invitation",
    "המתנה פסיבית ללא סימון כוונה",
    "Passive waiting without signaling intention",
    "הצעות תנועה עדינות המאפשרות בחירה",
    "Subtle movement invitations that leave room for choice",
    "פלישה כוחנית למרחב הפרטנר",
    "Forceful intrusion into the partner's space",
    "אופן פתיחת הדיאלוג התנועתי: הצעת מגע או כיוון המותירה לשותף מרחב בחירה חופשי להיענות, לשנות או לסרב. (פרק 1 (ננסי סטארק סמית׳ – Underscore) ופרק 2 (סולם SEAM – אוריינטציה מרחבית) · טבלה ג׳ שורה #8)",
    "Opening the movement dialogue: offering touch or direction that leaves the partner free agency to accept, redirect, or decline. (Ch. 1 Underscore & Ch. 2 SEAM Spatial Orientation · Table C #8)",
    "clinic_1on1"
  ],
  [
    "אמנות ההמתנה (The Art of Waiting)",
    "The Art of Waiting",
    "פסיביות רפויה; שינה בתוך הריקוד",
    "Slack passivity; zoning out inside the dance",
    "ערנות מלאה ומוכנה בתוך השקט",
    "Awake, receptive readiness inside stillness",
    "דחיפות תנועתית; פחד מרגעי שקט",
    "Movement urgency; fear of quiet pauses",
    "היכולת לשהות ברגעי שקט ואי-תנועה גלויה מתוך ערנות דרוכה ורכה, ולהמתין בסבלנות לתנועה הצומחת מתוך המפגש. (פרק 2 (סוכנות בין-קינסטתית – שהייה באי-ידיעה גופנית) · טבלה ג׳ שורה #1)",
    "The capacity to dwell in moments of stillness with soft, alert readiness, waiting patiently for movement to emerge organically from the encounter. (Ch. 2 Inter-Kinesthetic Agency · Table C #1)",
    "clinic_1on1"
  ],
  [
    "פרידה וסגירה (Decelerando)",
    "Decelerando & Closure",
    "ניתוק פתאומי, מבוהל או קטוע",
    "Abrupt, startled, or cut-off separation",
    "האטה הדרגתית וסיום רך ומכבד",
    "Gradual slowing down and respectful, clear completion",
    "קושי להיפרד; \"סחיטת\" זמן המפגש",
    "Clinging; dragging out the encounter past its close",
    "האטה מודעת והדרגתית של התנועה (Decelerando) המאפשרת להיפרד מהמגע ומהשותף מתוך שלמות, הודיה וסגירת המיכל. (פרק 1 (ננסי סטארק סמית׳ – Underscore) ופרק 5 (סעיף 7: טקס הסגירה וההאטה – Decelerando) · טבלה ג׳ שורה #7)",
    "Conscious, gradual slowing of movement (Decelerando) allowing release from contact and partner with completeness, gratitude, and container closure. (Ch. 1 Underscore & Ch. 5 Decelerando Closure · Table C #7)",
    "clinic_1on1"
  ],
  [
    "שאלת מחקר (Physical Inquiry)",
    "Physical Inquiry",
    "ריקוד עקר וחסר כוונה",
    "Aimless dancing lacking investigative focus",
    "הצבת שאלה גופנית ממוקדת",
    "Holding a clear, focused bodily research question",
    "נוקשות הנצמדת לשאלה ומונעת גילוי",
    "Rigid fixation on the question that blocks discovery",
    "הגדרת מוקד חקירה גופני ספציפי (\"מה בדיוק תרצה לחקור היום?\") המכוון את הקשב הסנסורי במהלך התרגול. (פרק 1 (דניאל לפקוף – השאלה הפיזית) ופרק 5 (סעיף 3: קליניקת המחקר הגופני – שלב 1) · טבלה ג׳ שורה #3)",
    "Defining a specific bodily focus of inquiry (\"What exactly are we researching in our tissues today?\") to guide sensory attention during practice. (Ch. 1 Daniel Lepkoff & Ch. 5 Embodied Clinic Phase 1 · Table C #3)",
    "clinic_1on1"
  ],
  [
    "סבלנות לניואנס (Nuance)",
    "Patience for Nuance",
    "כמיהה מתמדת לאקרובטיקה מהירה",
    "Constant craving for fast acrobatics",
    "הערכת דקויות זעירות של משקל",
    "Savoring subtle micro-nuances of weight and touch",
    "איטיות כפייתית שאינה קשובה למומנטום",
    "Compulsive slowness deaf to natural momentum",
    "ויתור על רדיפה אחרי שיאים אקרובטיים לטובת העמקה בדקויות העדינות של העברת משקל, נשימה ומגע. (פרק 1 (מרטין קיו – Old Growth) ופרק 6 (מעגל החיים וניואנסים) · טבלה ג׳ שורה #12)",
    "Letting go of chasing acrobatic highs in favor of deepening into the subtle nuances of weight transfer, breath, and touch. (Ch. 1 & Ch. 6 Martin Keogh – Old Growth · Table C #12)",
    "clinic_1on1"
  ],
  [
    "חקירת הלא-נודע (The Unknown)",
    "Exploring the Unknown",
    "היצמדות לאזורי נוחות בטוחים",
    "Clinging to familiar, predictable patterns",
    "נכונות לשהות באי-ודאות פורייה",
    "Willingness to dwell in fertile uncertainty",
    "נטילת סיכונים חסרי אחריות",
    "Reckless risk-taking without safety grounding",
    "ניווט בזמן אמת בתוך אי-ודאות תוך ויתור על כוריאוגרפיה ידועה מראש ופתיחות להתהוות ספונטנית (Emergence). (מבוא המסמך, פרק 1 (ניטה ליטל – Cultivating Emergence) ופרק 4 (דיס-סנכרון) · טבלה ג׳ שורה #22)",
    "Navigating uncertainty in real time by releasing pre-planned choreography and opening to spontaneous emergence. (Intro, Ch. 1 Nita Little – Cultivating Emergence & Ch. 4 Desynchrony · Table C #22)",
    "clinic_1on1"
  ],
  [
    "אמנות הסליחה (Repair & Release)",
    "Repair & Release",
    "כעס או אשמה על חציית גבול",
    "Lingering resentment or guilt after a misstep",
    "היכולת להרפות, לבקש סליחה ולהמשיך",
    "Pausing, acknowledging, releasing, and resuming cleanly",
    "התנצלויות מילוליות בלתי פוסקות",
    "Endless verbal apologizing that disrupts presence",
    "תרגול אמנות ה\"רגע, סליחה, שלום\": עצירה מכבדת, נסיגה והחזרת הפלחים למקומם כאשר המגע חושף פגיעות או חוצה גבול בשגגה. (פרק 1 (זוהר רבינוביץ׳ – אמנות ה\"רגע, סליחה, שלום\") · טבלה ג׳ שורה #17)",
    "Practicing the art of \"Wait, Sorry, Peace\" (Rega, Slicha, Shalom): respectful pause, stepping back, and restoring safety when touch crosses an edge. (Ch. 1 Zohar Rabinowitz · Table C #17)",
    "keluf"
  ],
  [
    "מבנה המפגש (3-Phase Model)",
    "3-Phase Session Container",
    "עבודה מבולבלת ללא כיוון",
    "Unfocused practice lacking structure",
    "מעבר מושכל: כוונה-מחקר-אינטגרציה",
    "Clear progression: Intention · Inquiry · Integration",
    "נוקשות פורמליסטית המאבדת חיוניות",
    "Formalistic rigidity that stifles vitality",
    "ניהול תהליך הלמידה בשלושה שלבים מובנים: הצבת כוונה וגבולות (5 דק׳), חקירה מבוססת-גוף (10 דק׳), ורפלקציה ואינטגרציה (5 דק׳). (פרק 5 (סעיף 3: קליניקת המחקר הגופני – המודל התלת-שלבי) · טבלה ג׳ שורה #10)",
    "Structuring learning in three clear phases: setting intention and boundaries (5 min), embodied inquiry (10 min), and reflective integration (5 min). (Ch. 5 Embodied Research Clinic – 3-Phase Model · Table C #10)",
    "clinic_1on1"
  ],
  [
    "זמן גוף מול שעון (Body Time)",
    "Body Time vs. Clock Time",
    "לחץ תזמון מנטלי מאיץ",
    "Hurried mental clock-pressure",
    "כניסה ל\"זמן גוף\" ספרי המרחיב רגע",
    "Entering expansive spherical \"Body Time\"",
    "אובדן מוחלט של מסגרת הזמן הכללית",
    "Total loss of awareness of the session container",
    "המעבר מזמן שעון ליניארי ודחוף אל זמן סומטי פנימי שבו הרגע מתרחב בהתאם לעומק הקשב והנשימה. (פרק 1 (מרטין קיו – זמן ספרי Spherical Time) · טבלה ג׳ שורה #2)",
    "Shifting from urgent linear clock-time into internal somatic time where each moment expands with the depth of breath and attention. (Ch. 1 Martin Keogh – Spherical Time · Table C #2)",
    "clinic_1on1"
  ],
  [
    "שינוי דפוסים (Pattern Shift)",
    "Pattern Shift",
    "שחזור אוטומטי של הרגלים ישנים",
    "Automatic replay of old movement habits",
    "זיהוי נקודות עיוורון ושינוי הרגל",
    "Spotting somatic blind spots and choosing new pathways",
    "ניסיון לשבור את כל ההרגלים בבת אחת",
    "Forcing erratic changes to break every habit at once",
    "אבחון נקודות עיוורון סומטיות (Blind Spots) ובחירה מודעת בנתיב תנועתי חדש במקום תגובת ההרגל האוטומטית. (פרק 5 (סעיף 3: קליניקת המחקר הגופני – אבחון נקודות עיוורון סומטיות) · טבלה ג׳ שורה #11)",
    "Diagnosing somatic blind spots and consciously choosing a fresh movement pathway instead of the automatic habitual reaction. (Ch. 5 Embodied Clinic – Somatic Blind Spots · Table C #11)",
    "clinic_1on1"
  ],
  [
    "רפלקציה ואינטגרציה (Integration)",
    "Reflection & Integration",
    "חזרה לשגרה ללא הפנמת ידע",
    "Leaving the floor without harvesting insights",
    "תרגום תנועה לידע קוגניטיבי עמיד",
    "Distilling movement experience into lasting somatic insight",
    "ניתוח יתר המשתק את הספונטניות",
    "Over-analysis that paralyzes spontaneity",
    "עצירה בסיום התרגול לבירור \"מה למדת על ארגון הגוף?\" וניסוח צעד מעשי אחד ליישום בהמשך. (פרק 1 (ננסי סטארק סמית׳ – Underscore Harvest) ופרק 5 (קליניקת המחקר שלב 3) · טבלה ג׳ שורה #4)",
    "Pausing at the end of practice to harvest \"What did I learn about bodily organization?\" and distilling one practical takeaway for next time. (Ch. 1 Underscore Harvest & Ch. 5 Clinic Phase 3 · Table C #4)",
    "clinic_1on1"
  ],
  [
    "אוטונומיה בלמידה (Heutagogy)",
    "Heutagogy (Self-Determined Learning)",
    "תלות מוחלטת בהוראות המורה",
    "Passive dependence on external teacher instructions",
    "לקיחת אחריות אישית על הלמידה",
    "Taking self-directed ownership of one's inquiry",
    "דחייה מרדנית של כל הנחיה מקצועית",
    "Defiant rejection of all guidance and lineage",
    "למידה מוכוונת-עצמי (Heutagogy) ברוח הקוד הפתוח של הקונטקט: הלומד הוא חוקר עצמאי המגדיר את שאלותיו וגבולותיו. (פרק 1 (טל שיבי – קוד פתוח ודמוקרטיזציה של התנועה) וכותרת ציר ג׳ · טבלה ג׳ שורה #9)",
    "Self-determined learning (Heutagogy) in the open-source spirit of Contact Improvisation: the practitioner is an autonomous researcher defining questions and boundaries. (Ch. 1 Tal Shibi & Axis C · Table C #9)",
    "clinic_1on1"
  ],
  [
    "שוטטות תנועתית (Wayfaring)",
    "Wayfaring",
    "תנועה מנקודה A ל-B בלבד",
    "Goal-fixated movement from point A to point B",
    "למידה תוך כדי שוטטות במסלול",
    "Discovering possibilities while wayfaring along the path",
    "אובדן כיוון מוחלט ללא יכולת התכנסות",
    "Aimless drifting unable to gather focus",
    "תנועה חוקרת שאינה מכוונת ליעד סופי ידוע מראש אלא מגלה אפשרויות תוך כדי תנועה ושיטוט משותף. (פרק 4 (מחזוריות סנכרון, דיס-סנכרון ושיטוט בתוך אי-ודאות) · טבלה ג׳ שורה #16)",
    "Exploratory movement not aimed at a predetermined destination, discovering pathways through shared wandering and unfolding transitions. (Ch. 4 Synchrony, Desynchrony & Wayfaring · Table C #16)",
    "clinic_1on1"
  ],
  [
    "יצירת שפה משותפת (Shared Somatic Language)",
    "Shared Somatic Language",
    "בדידות תנועתית וחוסר תקשורת",
    "Solitary movement without relational communication",
    "יצירת קודים סומטיים משותפים",
    "Co-creating a shared tactile vocabulary",
    "\"שיחתיות\" מילולית על חשבון הריקוד",
    "Verbal chatting replacing somatic dialogue",
    "בנייה הדרגתית של אוצר מילים גופני וטקטילי ייחודי הנוצר בין שני שותפים לאורך הדואט. (פרק 2 (מודל תלות-הגומלין APIM – השפעה הדדית וויסות משותף) · טבלה ג׳ שורה #19)",
    "Gradually building a unique bodily and tactile vocabulary co-created between two partners over the course of a duet. (Ch. 2 APIM Interdependence & Co-Regulation · Table C #19)",
    "clinic_1on1"
  ],
  [
    "קבלת ההשתנות (Impermanence)",
    "Impermanence",
    "ניסיון להיאחז ברגע ריקוד מופלא",
    "Clinging to a past peak moment in the dance",
    "שחרור נדיב של הרגע לטובת הבא",
    "Generously releasing each moment for the next to arise",
    "קלות דעת שאינה מעריכה רגעי שיא",
    "Skimming past resonant moments without depth",
    "הסכמה לשחרר תנועה או מצב הרמוני ברגע שהגיעו למיצוי, כדי לפנות מקום להתהוות חדשה. (פרק 1 (ניטה ליטל – התהוות ספונטנית) ופרק 4 (שבירת סנכרון סטטי) · טבלה ג׳ שורה #24)",
    "Willingness to let go of a movement or harmonious state once it fulfills itself, making space for fresh emergence. (Ch. 1 Nita Little & Ch. 4 Breaking Static Synchrony · Table C #24)",
    "clinic_1on1"
  ],
  [
    "גמישות קוגניטיבית (Shift)",
    "Cognitive & Somatic Flexibility",
    "עקשנות תנועתית וקיבעון מחשבתי",
    "Movement stubbornness and mental fixation",
    "יכולת להחליף פרספקטיבה מיידית",
    "Instant readiness to shift perspective and trajectory",
    "הפכפכות תנועתית ללא העמקה",
    "Fickle jumping between impulses without depth",
    "היכולת לעדכן מיד את כוונת התנועה כאשר המציאות הפיזית או תגובת השותף משתנות. (פרק 2 (תהליכי התכווננות ותיקון – בניית גמישות פסיכולוגית) · טבלה ג׳ שורה #28)",
    "Updating movement intention immediately when physical reality or the partner's response shifts. (Ch. 2 Attunement & Repair – Psychological Flexibility · Table C #28)",
    "clinic_1on1"
  ],
  [
    "הערכה עצמית סומטית (Somatic Self-Assessment)",
    "Somatic Self-Assessment",
    "שיפוטיות וביקורת עצמית משתקת",
    "Paralyzing self-criticism and judgment",
    "התבוננות סקרנית ומקבלת בהתקדמות",
    "Curious, compassionate witnessing of one's growth",
    "זחיחות עצמית ללא בדיקה עצמית",
    "Complacency without honest self-observation",
    "פיתוח עדות פנימית בהירה וחומלת המאפשרת לרקדן להעריך את מצבו הגופני וההתפתחותי ללא הלקאה עצמית. (פרק 5 (הריקוד הקטן – מצב של עדות Witnessing וקליניקת המחקר) · טבלה ג׳ שורה #21)",
    "Cultivating clear, compassionate internal witnessing that allows a dancer to assess bodily and developmental state without harsh self-judgment. (Ch. 5 The Small Dance Witnessing & Embodied Clinic · Table C #21)",
    "clinic_1on1"
  ],
  [
    "קציבת זמנים (Time Boxing)",
    "Time Boxing",
    "מריחת זמן מפוזרת ללא מסגרת",
    "Unfocused drifting without a time container",
    "מיצוי ממוקד של סבבי מחקר (20 דק')",
    "Focused 20-minute research containers",
    "קטיעה ברוטלית של תהליך בשל שעון",
    "Harsh mechanical cutoff ignoring bodily completion",
    "שימוש במסגרת זמן מוגדרת וממוקדת (כגון 20–30 דקות בקליניקת המחקר) כדי לזקק קשב ולמנוע התפזרות. (פרק 5 (סעיף 3: קליניקת המחקר הגופני – מסגרת 20 עד 30 דקות) · טבלה ג׳ שורה #26)",
    "Using a dedicated time container (such as 20–30 minutes in the Embodied Research Clinic) to distill attention and prevent scatter. (Ch. 5 Embodied Research Clinic · Table C #26)",
    "clinic_1on1"
  ],
  [
    "גריעה וצמצום (Subtracting)",
    "Subtracting",
    "עומס גירויים ותרגילים מורכבים",
    "Overloading with complex tricks and stimuli",
    "קילוף שכבות להגעה לפשטות הליבה",
    "Subtracting excess effort to reveal core simplicity",
    "צמצום יתר המוביל לדלות תנועתית",
    "Over-reduction leading to movement impoverishment",
    "למידה בדרך של גריעה: הסרת מאמץ עודף, טכניקות ראווה ורעש תנועתי כדי לחשוף את פשטות הליבה. (פרק 1 (זוהר רבינוביץ׳ – קילוף התפוז וגריעת שכבות הגנה) · טבלה ג׳ שורה #14)",
    "Learning via subtraction: removing excess effort, showy tricks, and movement noise to reveal core simplicity. (Ch. 1 Zohar Rabinowitz – Peeling the Orange · Table C #14)",
    "clinic_1on1"
  ],
  [
    "חתירה לליבה (Core Seeking)",
    "Core Seeking",
    "עיסוק במעטפת ובתדמית חיצונית",
    "Preoccupation with outer appearance and image",
    "חתירה עקבית למגע ישיר בליבה",
    "Consistent orientation toward honest core contact",
    "חדירה כפויה לליבה ללא מוכנות",
    "Forcing intimacy before readiness is established",
    "כוונה מתמשכת לפגוש את המהות האמיתית של המשקל והנוכחות האנושית מעבר למעטפת החברתית. (פרק 1 (זוהר רבינוביץ׳ – חתירה אל האמת המכנית ומפגש אנשים מקולפים) · טבלה ג׳ שורה #25)",
    "Sustained intention to meet the authentic truth of weight and human presence beyond social shells. (Ch. 1 Zohar Rabinowitz – Mechanical Truth & Peeled Encounter · Table C #25)",
    "clinic_1on1"
  ],
  [
    "ניווט בתוהו (Navigating Chaos)",
    "Navigating Chaos",
    "חרדה מהאנרכיה המובנית בג'אם",
    "Anxiety amidst the open jam's structured anarchy",
    "שמירה על מרכז פנימי בתוך ההמולה",
    "Maintaining a calm internal center amidst a busy jam",
    "הוספת כאוס וסכנה למרחב הקבוצתי",
    "Adding reckless chaos to the collective floor",
    "היכולת לפעול בשקט ובביטחון בתוך המרחב הפתוח של הג׳אם (\"אנרכיה מובנית\") תוך שמירה על מרכז פנימי וקשב סביבתי. (פרק 6 (הג׳אם כמרחב אנרכי מובנה וקשב כפול) · טבלה ג׳ שורה #18)",
    "Moving calmly and safely within the open jam's \"structured anarchy\" while keeping an internal center and 360° room awareness. (Ch. 6 The Jam as Structured Anarchy · Table C #18)",
    "clinic_1on1"
  ],
  [
    "התמרה של פציעה (Injury Shift)",
    "Injury & Limitation Shift",
    "ייאוש ונסיגה מפעילות עקב מגבלה",
    "Despair and withdrawal when facing a limitation",
    "שימוש במגבלה כשער למחקר חדש",
    "Welcoming physical limitation as a portal for new inquiry",
    "התעלמות מופקרת מכאב ומפציעה",
    "Reckless overriding of pain and injury signals",
    "אימוץ מגבלה פיזית או כאב כנקודת מוצא לחקירה סומטית עדינה המגלה מסלולי תנועה ואיכויות חדשות. (פרק 6 (מעגל החיים – כל גוף בכל מצב בריאותי מוצא את מקומו) · טבלה ג׳ שורה #13)",
    "Embracing a physical limitation or sensitivity as a starting point for gentle somatic inquiry that reveals new movement pathways. (Ch. 6 Lifecycle & Inclusive Bodies · Table C #13)",
    "clinic_1on1"
  ],
  [
    "בניית ציוני דרך (Cairns)",
    "Cairns (Learning Landmarks)",
    "חוסר זיכרון של תהליכי הלמידה",
    "Forgetting insights from session to session",
    "סימון תובנות משמעותיות ביומן",
    "Marking meaningful somatic milestones in the journal",
    "אובססיה לתיעוד הפוגעת בחוויה",
    "Obsessive logging that interrupts lived experience",
    "סימון אבני דרך ותובנות גופניות משמעותיות לאורך מסע הלמידה האישי כדי לבנות רצף התפתחותי. (פרק 1 (ננסי סטארק סמית׳ – הירוגליפים ו-Underscore) ופרק 5 (קליניקת המחקר) · טבלה ג׳ שורה #23)",
    "Marking key milestones and embodied insights along one's personal learning journey to build developmental continuity. (Ch. 1 Stark Smith Hieroglyphs & Ch. 5 Embodied Clinic · Table C #23)",
    "clinic_1on1"
  ],
  [
    "דרך הידיעה הגופנית (Embodied Knowing)",
    "Embodied Knowing",
    "למידה אינטלקטואלית מופשטת",
    "Abstract intellectualizing disconnected from sensation",
    "ידע המושרש עמוק ברקמות החיות",
    "Knowledge rooted directly in living tissues",
    "זלזול בכל הבנה תיאורטית ומדעית",
    "Dismissing all conceptual and scientific understanding",
    "תפיסת הגוף כסובייקט יודע וחוקר (Embodied Inquiry), שבו הידע התיאורטי מופנם וחי בתוך הרקמות. (מבוא המסמך (Embodied Inquiry) ופרק 1 (מוריס מרלו-פונטי וגשטאלט סומטי) · טבלה ג׳ שורה #29)",
    "Experiencing the body as a knowing, researching subject (Embodied Inquiry) where theoretical understanding lives inside the tissues. (Intro & Ch. 1 Merleau-Ponty & Somatic Gestalt · Table C #29)",
    "clinic_1on1"
  ],
  [
    "דיאגנוזה אישית (Self Diagnosis)",
    "Self-Diagnosis (Under / Flow / Over)",
    "עיוורון לדפוסי תנועה בעייתיים",
    "Blindness to recurring regulation imbalances",
    "זיהוי נקודות עיוורון ודיוקן",
    "Clear recognition of Under, Flow, and Over tendencies",
    "היפוכונדריה תנועתית וחיפוש פגמים",
    "Hyper-critical fault-finding in every movement",
    "שימוש במטריצת שלוש דרגות התגובה (Under / Flow / Over) ככלי לאבחון עצמי מדויק של דפוסי התנועה והקשר. (מבוא המסמך ופרק 3 (מערך מטריצות אבחוני בן 120 פרמטרים) · טבלה ג׳ שורה #30)",
    "Using the tri-polar response matrix (Under / Flow / Over) as an accurate self-reflection mirror for movement and relational patterns. (Intro & Ch. 3 120-Parameter Diagnostic Matrix · Table C #30)",
    "clinic_1on1"
  ],
  [
    "זמן ספרי (Spherical Time)",
    "Spherical Time",
    "תפיסת זמן ליניארית ודחופה",
    "Hurried, linear time perception",
    "שהייה במרחב זמן רב-ממדי",
    "Dwelling in multi-dimensional spherical time",
    "ניתוק מהמציאות ומהקשר הסביבתי",
    "Dissociation from room reality and context",
    "מושגו של מרטין קיו המתאר חוויית זמן מעגלית ורב-ממדית שבה עבר, הווה ופוטנציאל תנועתי מתקיימים יחד. (פרק 1 (מרטין קיו – Martin Keogh: זמן ספרי Spherical Time) · טבלה ג׳ שורה #20)",
    "Martin Keogh's concept describing a circular, multi-dimensional experience of time where past, present, and movement potential coexist. (Ch. 1 Martin Keogh – Spherical Time · Table C #20)",
    "clinic_1on1"
  ],
  [
    "למידה במעגל החיים (Lifecycle)",
    "Lifecycle Learning (Old Growth)",
    "אבל והכחשה של שינויי הגוף",
    "Denial or grief over changing bodily capacities",
    "גילוי איכויות תנועה חדשות ועמוקות",
    "Discovering deeper leverage, subtlety, and wisdom across life stages",
    "ניסיון להפגין נעורים במחיר פציעה",
    "Forcing youthful athleticism at the cost of injury",
    "התפתחות הריקוד לאורך עשורי החיים: החלפת מהירות וכוח שרירי של גיל צעיר בהקשבה עמוקה והבנה מבנית של מנופים. (פרק 1 ופרק 6 (מרטין קיו – הזדקנות בתוך הקונטקט \"Old Growth\") · טבלה ג׳ שורה #5)",
    "Evolving the dance across decades of life: trading raw muscular force for deep listening, structural leverage, and \"Old Growth\" wisdom. (Ch. 1 & Ch. 6 Martin Keogh – Old Growth · Table C #5)",
    "clinic_1on1"
  ],
  [
    "\"טבעות בעץ\" (Rings in the Tree)",
    "Rings in the Tree",
    "התעלמות מניסיון חיים מצטבר",
    "Disregarding accumulated life and somatic experience",
    "הבאת בגרות, ניואנסים ועומק למגע",
    "Bringing maturity, nuance, and depth into contact",
    "תחושת \"מומחה\" יהירה החוסמת למידה",
    "Arrogant \"expert\" stance that blocks fresh learning",
    "כל שנת חיים וריקוד מוסיפה \"טבעת בגזע\" – ניסיון מצטבר, סבלנות ורגישות לפרטים המעשירים את המפגש. (פרק 6 (מעגל החיים: הזדקנות בתוך הקונטקט – סעיף \"טבעות בעץ\") · טבלה ג׳ שורה #6)",
    "Every year of living and dancing adds a ring to the trunk—accumulated patience, nuance, and sensitivity that enrich the encounter. (Ch. 6 Lifecycle in CI – Rings in the Tree · Table C #6)",
    "clinic_1on1"
  ],
  [
    "למידה בין-דורית (Intergenerational)",
    "Intergenerational Learning",
    "זלזול ביתרונות גילאים אחרים",
    "Dismissing the gifts of other age groups",
    "הפריה הדדית בין ותיקים לצעירים",
    "Mutual enrichment between elders and newer dancers",
    "פטרונות של ותיקים מול מרדנות צעירים",
    "Elder condescension clashed with youthful recklessness",
    "מפגש מפרה בג׳אם ובסטודיו בין אנרגיית הנעורים לבין הבשלות והדיוק של רקדנים ותיקים. (פרק 6 (הג׳אם כמרחב רב-דורי ומעגל החיים Old Growth) · טבלה ג׳ שורה #15)",
    "Fertile exchange in the studio and jam between youthful vitality and the structural precision and maturity of seasoned dancers. (Ch. 6 Multi-Generational Jam & Old Growth · Table C #15)",
    "clinic_1on1"
  ],
  [
    "כיבוד השושלת (Lineage)",
    "Honoring the Lineage",
    "ניתוק מוחלט משורשי הצורה",
    "Complete disconnection from the roots of the form",
    "הכרה בשושלת הידע ובחלוציה",
    "Honoring the pioneers and evolving lineage since 1972",
    "דוגמטיות ושמרנות החוסמות חידוש",
    "Dogmatic orthodoxy that blocks living innovation",
    "הכרת תודה והבנה של שורשי הקונטקט אימפרוביזציה מ-1972 ועד היום, תוך המשך פיתוח חי ורענן של הצורה. (פרק 1 (תולדות, יסודות אידאיים וקולות מכוננים מפקסטון ועד ימינו) · טבלה ג׳ שורה #27)",
    "Gratitude and understanding for the roots of Contact Improvisation from 1972 to the present, while keeping the inquiry alive and evolving. (Ch. 1 History & Founding Voices · Table C #27)",
    "clinic_1on1"
  ]
];

// ד. ציר האתיקה, גבולות, רגש ומבני כוח (Ethics, Boundaries, Emotion & Power Dynamics) — 30 מושגים
const ETHICS_RAW: RawParamTuple[] = [
  [
    "אחריות עצמית (First Rule of CI)",
    "First Rule of CI (Self-Responsibility)",
    "ויתור על הגבול האישי למען הריקוד",
    "Sacrificing personal safety or boundaries for the dance",
    "נשיאה באחריות מלאה על שלומי ובטחוני",
    "Full responsibility for one's own safety and boundaries",
    "התכנסות אנוכית שאינה רואה את האחר",
    "Self-absorbed isolation oblivious to the partner",
    "החוק הראשון של הקונטקט אימפרוביזציה: כל רקדן נושא באחריות מוחלטת לעצמו – לבדוק את גבולותיו, לווסת את משקלו ולסרב לכל תנועה המסכנת אותו. (פרק 1 (דניאל לפקוף – כל דואט מושתת על סולו עצמאי) ופרק 6 (דיאלקטיקה של אחריות: החוק הראשון) · טבלה ד׳ שורה #5)",
    "The First Rule of Contact Improvisation: every dancer carries primary responsibility for their own safety—sensing edges, modulating weight, and declining unsafe trajectories. (Ch. 1 Daniel Lepkoff & Ch. 6 Dialectics of Responsibility · Table D #5)",
    "two_rivers"
  ],
  [
    "היכולת לומר \"לא\" (The Power of No)",
    "The Power of No",
    "קושי להציב גבול מפחד מדחייה",
    "Difficulty setting a boundary out of fear of rejection",
    "אמירת \"לא\" שקטה ובוטחת",
    "Calm, confident, guilt-free \"No\"",
    "שימוש ב\"לא\" ככלי תוקפני ומעניש",
    "Using \"No\" as an aggressive or punitive weapon",
    "משנתו של מרטין קיו (\"101 דרכים לומר לא בקונטקט\"): היכולת לסמן גבול או סירוב ברור – פיזית או מילולית – ללא אשמה וללא תוקפנות. (פרק 1 (מרטין קיו – 101 דרכים לומר לא בקונטקט) ופרק 5 (תרגיל שני הנהרות) · טבלה ד׳ שורה #2)",
    "Martin Keogh's teaching (\"101 Ways to Say No in Contact Improvisation\"): signaling a clear physical or verbal boundary without guilt or hostility. (Ch. 1 Martin Keogh & Ch. 5 The Two Rivers · Table D #2)",
    "two_rivers"
  ],
  [
    "היכולת לומר \"כן\" (Wholehearted Yes)",
    "Wholehearted Yes",
    "\"כן\" מזויף מתוך ריצוי וחשש",
    "Faked \"Yes\" driven by appeasement or fear",
    "\"כן\" מלא הניזון מביטחון בגבולות",
    "Wholehearted \"Yes\" rooted in trusted boundaries",
    "\"כן\" פזיז ללא בדיקת מוכנות הגוף",
    "Reckless \"Yes\" without checking bodily readiness",
    "רק כאשר קיימת חירות מלאה לומר \"לא\", ה\"כן\" הגופני הופך לאמיתי, שלם ומשוחרר מריצוי או פחד. (פרק 1 (מרטין קיו – \"לא\" ברור כתנאי הכרחי ליכולת לומר \"כן\" מלא) · טבלה ד׳ שורה #3)",
    "Only when there is complete freedom to say \"No\" does a bodily \"Yes\" become authentic, wholehearted, and free of appeasement. (Ch. 1 Martin Keogh · Table D #3)",
    "two_rivers"
  ],
  [
    "הסכמה מפורשת (Explicit Consent)",
    "Explicit Consent",
    "הסתמכות על הסכמה שבשתיקה בלבד",
    "Relying on silent assumptions alone",
    "איתותים פיזיים ומילוליים ברורים",
    "Clear physical and verbal consent signals",
    "נוקשות יתר החוסמת כל ספונטניות",
    "Bureaucratic rigidity blocking natural flow",
    "שימוש באיתותים גופניים ומילוליים בהירים לקביעת רמת הקרבה, העומס וההרמות המקובלים על שני השותפים. (פרק 5 (סעיף 2: תרגיל שני הנהרות וקליניקת המחקר שלב 1) ופרק 6 (הסכמה רב-שכבתית) · טבלה ד׳ שורה #1)",
    "Using clear bodily and verbal signals to establish mutually agreed levels of proximity, weight load, and lifts. (Ch. 5 The Two Rivers & Ch. 6 Multi-Layered Consent · Table D #1)",
    "two_rivers"
  ],
  [
    "דאגה לאחרים (Taking Care of Others)",
    "Taking Care of Others",
    "אדישות לפגיעותו של השותף",
    "Indifference to the partner's vulnerability",
    "עירנות מוגברת של המנוסה על סביבתו",
    "Heightened care by the more experienced or larger partner",
    "אפוטרופסות פטרונית הפוגעת באוטונומיה",
    "Paternalistic over-protection undermining agency",
    "הציווי המשלים לחוק הראשון: בעל הניסיון או הכוח הפיזי נושא באחריות מוסרית מוגברת להגן על השותף ולמנוע פגיעה. (פרק 6 (דיאלקטיקה של אחריות: \"החוק הראשון\" מול \"דאגו לאחרים\" – Take Care of Others) · טבלה ד׳ שורה #6)",
    "The complementary ethical imperative to the First Rule: the dancer with greater experience or physical mass carries heightened responsibility to safeguard the partner. (Ch. 6 Dialectics of Responsibility · Table D #6)",
    "two_rivers"
  ],
  [
    "גבולות פיזיים (Physical Boundaries)",
    "Physical Boundaries",
    "חוסר אונים מול תמרון מסוכן",
    "Helplessness when facing an unwanted maneuver",
    "שמיטת משקל ושימוש באותות לעצירה",
    "Lowering center or using clear hand signals to stop",
    "נוקשות פיזית הנרתעת מכל מגע עמוק",
    "Defensive bracing that recoils from all contact",
    "שימוש בכלים גופניים מיידיים – כגון הורדת מרכז הכובד לרצפה, שמיטת משקל כסירוב להרמה או פריסת כף יד לעצירה. (פרק 5 (תרגיל שני הנהרות) ופרק 6 (הסכמה רב-שכבתית ואיתותים פיזיים) · טבלה ד׳ שורה #17)",
    "Using immediate somatic tools—such as dropping the center of gravity to refuse a lift or extending an open palm to pause. (Ch. 5 The Two Rivers & Ch. 6 Physical Consent Signals · Table D #17)",
    "two_rivers"
  ],
  [
    "מרחב בטוח ואמיץ (Brave Space)",
    "Safe & Brave Space",
    "השתקת ביקורת ויצירת אווירת פחד",
    "Silencing feedback and creating a climate of fear",
    "אקלים מאפשר המעודד נטילת סיכונים",
    "Supportive container that empowers safe exploration",
    "אווירת \"פיקוח\" המשמידה יצירתיות",
    "Surveillance climate that crushes creativity",
    "ביסוס מיכל קבוצתי שבו גבולות ברורים ומוגנות מאפשרים לרקדנים להעז, ליפול ולחקור בחופשיות. (פרק 5 (תרגיל שני הנהרות – גבולות כתשתית המאפשרת לריקוד להתקיים) ופרק 6 · טבלה ד׳ שורה #9)",
    "Establishing a collective container where clear boundaries and psychological safety empower dancers to dare, fall, and explore freely. (Ch. 5 & Ch. 6 Brave Space · Table D #9)",
    "two_rivers"
  ],
  [
    "חמלה עצמית (Self-Compassion)",
    "Self-Compassion",
    "הלקאה עצמית על טעויות בריקוד",
    "Harsh self-blame over awkward moments",
    "קבלה אוהבת של מגבלות ופגיעות",
    "Warm acceptance of one's limits and vulnerability",
    "ויתור מוחלט על מאמץ ושיפור טכני",
    "Abandoning all commitment to growth and care",
    "יחס רך ומקבל כלפי הגוף שלי, מגבלותיו ורגעי חוסר התיאום כחלק טבעי מתהליך הלמידה. (פרק 6 (מעגל החיים וריפוי) וסיכום המסמך · טבלה ד׳ שורה #25)",
    "Gentle, accepting care toward one's own body, limits, and moments of misattunement as a natural part of learning. (Ch. 6 Lifecycle & Healing · Table D #25)",
    "two_rivers"
  ],
  [
    "הסכמה מתחדשת (Continuous Consent)",
    "Continuous Consent",
    "הסתמכות על הסכמה מהעבר",
    "Assuming past consent still applies automatically",
    "בדיקה שוטפת של ההסכמה בכל רגע",
    "Ongoing moment-to-moment attunement to consent",
    "בדיקה טורדנית המשמידה את שטף הריקוד",
    "Anxious, intrusive checking that breaks flow",
    "הבנה שהסכמה אינה חוזה חד-פעמי בתחילת הריקוד אלא תהליך דינמי הנבדק ומתחדש מרגע לרגע דרך ההקשבה הגופנית. (פרק 6 (אתיקה, הסכמה ופערי כוח – Continuous Consent) · טבלה ד׳ שורה #30)",
    "Understanding that consent is not a one-time contract at the start of a dance, but a living process renewed moment by moment through bodily listening. (Ch. 6 Continuous Consent · Table D #30)",
    "two_rivers"
  ],
  [
    "תיקון וסליחה (Rupture & Repair)",
    "Ethical Rupture & Repair",
    "ניתוק מבוהל לאחר חציית גבול",
    "Panicked flight after an accidental boundary crossing",
    "עצירה, בקשת סליחה והחזרת פלחים",
    "Immediate pause, acknowledgment, and restoring safety",
    "התנצלות תיאטרלית המנציחה מבוכה",
    "Performative over-apologizing that centers oneself",
    "אמנות ה\"רגע, סליחה, שלום\" של זוהר רבינוביץ׳: היכולת לעצור מיד כשנחצה גבול, להכיר בכך בכבוד ולהשיב את הביטחון למפגש. (פרק 1 (זוהר רבינוביץ׳ – \"קלפתי תפוז\" והחזרת פלחים למקומם) · טבלה ד׳ שורה #15)",
    "Zohar Rabinowitz's art of \"Rega, Slicha, Shalom\": pausing immediately when an edge is crossed, acknowledging it respectfully, and restoring trust. (Ch. 1 Zohar Rabinowitz · Table D #15)",
    "keluf"
  ],
  [
    "הבחנה בין אינטימיות למיניות (Intimacy vs. Sexuality)",
    "Intimacy vs. Sexuality",
    "עיוורון למסרים ארוטיים מבלבלים",
    "Blurring somatic intimacy with sexual pursuit",
    "מגע אינטימי נקי ללא מטרת רווח מיני",
    "Clean somatic intimacy free from sexual agenda",
    "ניצול מניפולטיבי של המגע לפיתוי",
    "Manipulative exploitation of touch for seduction",
    "הבחנתו של סטיב פקסטון (\"CI is not a gland game\"): היכולת לחוות קרבה גופנית, חום ורוך אנושי עמוק הנקיים מניצול או פריקת דחפים מיניים. (פרק 6 (אתיקה, הסכמה ופערי כוח – הבחנה בין אינטימיות למיניות) · טבלה ד׳ שורה #7)",
    "Steve Paxton's distinction (\"CI is not a gland game\"): experiencing deep bodily closeness, warmth, and human tenderness completely free from sexual agenda. (Ch. 6 Ethics & Boundaries · Table D #7)",
    "two_rivers"
  ],
  [
    "מטאפורת הדלת (The Internal Latch)",
    "The Internal Latch",
    "דלת פרוצה ללא יכולת סינון",
    "Unprotected open door without filtering capacity",
    "הידית ממוקמת בצד הפנימי של הגוף",
    "The door handle rests on the inside of one's own body",
    "נעילה הרמטית ומבוצרת מפני קשר",
    "Hermetically locked fortress shut against connection",
    "תפיסת קרום העצמי כדלת שהידית שלה נמצאת בצד הפנימי של הרקדן: רק הוא בוחר מתי, למי ועד כמה לפתוח את מרחבו הפנימי. (פרק 1 (מרטין קיו וזוהר רבינוביץ׳) ופרק 2 (תיאוריית הקרום המשתנה – קרום העצמי) · טבלה ד׳ שורה #12)",
    "Experiencing the self-membrane as a door whose latch is on the inside: only the dancer chooses when, to whom, and how far to open their inner space. (Ch. 1 Keogh & Rabinowitz & Ch. 2 Mutable Membrane · Table D #12)",
    "two_rivers"
  ],
  [
    "חשיפה ופגיעות (Vulnerability)",
    "Anchored Vulnerability",
    "עטיית שריון הגנתי קשיח",
    "Wearing rigid defensive body armor",
    "פגיעות אמיצה במפגש \"אנשים מקולפים\"",
    "Courageous, grounded openness in authentic encounter",
    "פרימת גבולות מציפה ללא החזקה",
    "Uncontained emotional exposure lacking self-holding",
    "הנכונות להסיר שריון ומסכות ולהיפגש כ\"אנשים מקולפים\" תוך שמירה על עוגן פנימי ויכולת החזקה עצמית. (פרק 1 (זוהר רבינוביץ׳ – \"קלפתי תפוז\") וסיכום המסמך (\"מפגש בין שני אנשים מקולפים\") · טבלה ד׳ שורה #14)",
    "Willingness to shed defensive armor and meet authentically while maintaining an internal anchor and self-containment. (Ch. 1 Zohar Rabinowitz & Conclusion · Table D #14)",
    "two_rivers"
  ],
  [
    "הסכמה מחייבת (Affirmative Consent)",
    "Affirmative Consent",
    "הנחה סבילה שהשותף מעוניין",
    "Passively assuming absence of resistance means consent",
    "בדיקה פעילה של נכונות למהלך הבא",
    "Actively verifying a felt bodily \"Yes\" before escalating",
    "חקירה מילולית בלתי פוסקת המשתקת תנועה",
    "Constant verbal interrogation paralyzing movement",
    "וידוא אקטיבי של היענות (\"כן\" גופני מורגש) לפני העלאת אינטנסיביות, משקל או גובה, במקום להניח שהיעדר התנגדות הוא הסכמה. (פרק 1 (קית׳ הנסי – הסכמה אקטיבית) ופרק 6 (הסכמה רב-שכבתית ומפורשת) · טבלה ד׳ שורה #16)",
    "Actively confirming a felt bodily \"Yes\" before increasing intensity, weight, or elevation, rather than assuming silence equals consent. (Ch. 1 Keith Hennessy & Ch. 6 Affirmative Consent · Table D #16)",
    "two_rivers"
  ],
  [
    "שוויון דמוקרטי (Radical Inclusion)",
    "Radical Inclusion",
    "אליטיזם של רקדנים ותיקים",
    "Cliquish elitism among advanced dancers",
    "דלת פתוחה ומרחב שוויוני לכל גוף",
    "Egalitarian, welcoming floor open to every body",
    "ביטול דרישות בטיחות בסיסיות",
    "Discarding essential safety orientation in the name of openness",
    "רוח ה-Modern Folk Dance של הקונטקט: ביטול ההיררכיה בין רקדן מקצועי לחובב ופתיחת המרחב לכל גוף. (פרק 1 (טל שיבי – מעבר ממחול מקצועי לריקוד קהילתי ודמוקרטיזציה של התנועה) · טבלה ד׳ שורה #20)",
    "The Modern Folk Dance spirit of CI: dissolving hierarchies between professional and amateur and welcoming every body into the inquiry. (Ch. 1 Tal Shibi – Democratization of Movement · Table D #20)",
    "two_rivers"
  ],
  [
    "צניעות הנוכחות (Humility)",
    "Somatic Humility",
    "יהירות, תצוגת ראווה וגרנדיוזיות",
    "Showmanship, ego display, and grandiosity",
    "נוכחות שקטה, משרתת ומדויקת",
    "Quiet, attentive presence in service of the duet",
    "ביטול עצמי מוחלט וחוסר ביטוי אישי",
    "Self-erasure and loss of personal agency",
    "ענווה גופנית מול כוחות הטבע ומול השותף: הקשבה המשרתת את הדיאלוג המשותף במקום תצוגת אגו. (פרק 1 (אקו-פילוסופיה – פיתוח ענווה והקשבה) · טבלה ד׳ שורה #29)",
    "Bodily humility before gravity and the partner: listening in service of shared dialogue rather than ego display. (Ch. 1 Eco-Philosophy – Humility & Listening · Table D #29)",
    "two_rivers"
  ],
  [
    "סולידריות אנושית (Solidarity)",
    "Human Solidarity",
    "ניכור והתעלמות ממצוקת השותף",
    "Alienation and indifference to a partner's distress",
    "ראיית האנושי והפגיע בכל אדם",
    "Empathic care and mutual solidarity in the community",
    "קריסה לתוך מצוקות האחר ללא עוגן",
    "Collapsing into another's distress without grounding",
    "רגישות אמפתית וערבות הדדית במרחב הסטודיו והקהילה, הרואה את האנושיות והפגיעות של כל משתתף. (פרק 2 (אימון מצטבר ב-CI והגברת תגובתיות אמפתית למצוקת הזולת) ופרק 6 · טבלה ד׳ שורה #27)",
    "Empathic sensitivity and mutual care in the studio and community, honoring the humanity and vulnerability of every participant. (Ch. 2 Empathic Responsiveness & Ch. 6 · Table D #27)",
    "two_rivers"
  ],
  [
    "מוסר סביבתי (Eco-Ethics)",
    "Eco-Ethics",
    "השארת חלל הג'אם מוזנח ומלוכלך",
    "Neglecting the studio space and collective environment",
    "השארת המרחב במצב טוב יותר משהיה",
    "Stewarding and leaving the studio better than found",
    "אובססיה סביבתית המכבידה על האירוע",
    "Rigid policing of minor studio details",
    "אחריות אקולוגית וקהילתית על המרחב הפיזי של הסטודיו והסביבה שבה מתקיים הג׳אם. (פרק 1 (אקו-פילוסופיה וגוף האדמה) · טבלה ד׳ שורה #24)",
    "Ecological and communal stewardship for the physical studio and environment hosting the jam. (Ch. 1 Eco-Philosophy & Earth Body · Table D #24)",
    "two_rivers"
  ],
  [
    "ניטרול פערי כוח (Power Imbalance)",
    "Neutralizing Power Imbalances",
    "התעלמות מפערי מעמד, ותק או גיל",
    "Blindness to teacher-student, seniority, or size asymmetries",
    "שקיפות מקצועית וביזור סמכות אקטיבי",
    "Active decentralization of authority and safeguarding",
    "\"גרומינג\" ומניפולציה של בעל הסמכות",
    "Manipulation or exploitation of status and authority",
    "מודעות ביקורתית לפערי כוח מבניים (מורה-תלמיד, ותיק-מתחיל, גודל פיזי) ונקיטת צעדים אקטיביים לביזור סמכות והגנה על הצד הפגיע. (פרק 1 (קית׳ הנסי – ביקורת פערי כוח) ופרק 6 (נטרול אקטיבי של פערי כוח) · טבלה ד׳ שורה #4)",
    "Critical awareness of structural power asymmetries (teacher-student, veteran-newcomer, body mass) and active steps to safeguard the more vulnerable partner. (Ch. 1 Keith Hennessy & Ch. 6 Power Dynamics · Table D #4)",
    "two_rivers"
  ],
  [
    "שקיפות מקצועית (Boundaries)",
    "Professional Transparency",
    "טשטוש גבולות המפגש המקצועי",
    "Blurring professional teaching or facilitation boundaries",
    "בהירות מוחלטת לגבי היקף המפגש",
    "Crystal-clear container and role boundaries",
    "פורמליזם קר ומנוכר המונע חום",
    "Cold, alienated formalism blocking human warmth",
    "הגדרה בהירה של מסגרת היחסים והגבולות בהוראה, במנטורינג ובטיפול תנועתי. (פרק 6 (אתיקה, הסכמה ופערי כוח – שקיפות מקצועית מרבית) · טבלה ד׳ שורה #10)",
    "Clear definition of relational containers and boundaries in teaching, mentoring, and somatic facilitation. (Ch. 6 Professional Transparency · Table D #10)",
    "two_rivers"
  ],
  [
    "אנשי משאב (Resource Team)",
    "Resource Team (Vigil-Aunties)",
    "היעדר כתובת לדיווח ולתמיכה",
    "No accessible point of contact for support or reporting",
    "קיומם של אנשי משאב גלויים וזמינים",
    "Visible, trusted resource persons available at jams",
    "שיטור קהילתי חונק המייצר פרנויה",
    "Intrusive community policing that breeds paranoia",
    "הפעלת צוותי משאב (Resource Persons / Vigil-Aunties) באירועים וג׳אמים ככתובת בטוחה, דיסקרטית ונגישה לעיבוד פגיעות או חציית גבולות. (פרק 6 (אתיקה, הסכמה ופערי כוח – צוותי משאב Resource Persons) · טבלה ד׳ שורה #8)",
    "Providing visible, trusted Resource Persons at jams and festivals as a discreet, supportive address for processing boundary crossings. (Ch. 6 Resource Persons · Table D #8)",
    "two_rivers"
  ],
  [
    "כוח כפעולה בתיאום (Acting in Concert)",
    "Acting in Concert (Shared Power)",
    "שימוש בכוח לדומיננטיות ושליטה",
    "Using power for dominance and control over others",
    "כוח הצומח מתוך שיתוף פעולה (ארנדט)",
    "Power emerging from cooperative action in concert (Arendt)",
    "אנרכיה כאוטית המסכנת את שלום הכלל",
    "Chaotic disorder endangering collective safety",
    "יישום תפיסת הכוח של חנה ארנדט: כוח אינו כפייה או שליטה על האחר אלא היכולת האנושית לפעול יחד בתיאום (Acting in concert). (פרק 1 (פילוסופיה פוליטית – חנה ארנדט) ופרק 6 (הוראת יחסים בינלאומיים דרך ה-CI) · טבלה ד׳ שורה #11)",
    "Applying Hannah Arendt's concept of power: power is not coercion over another, but the human capacity to act together in concert. (Ch. 1 & Ch. 6 Hannah Arendt · Table D #11)",
    "two_rivers"
  ],
  [
    "ניהול חוזים סמויים (Tacit Contracts)",
    "Tacit Contracts",
    "התעלמות מהנחות מוצא לא מדוברות",
    "Ignoring unspoken expectations between partners",
    "הבהרת ציפיות והסכמים סמויים",
    "Bringing unspoken expectations into clear awareness",
    "חשדנות מתמדת בכוונות השותף",
    "Chronic suspicion toward a partner's intentions",
    "זיהוי והעלאה למודעות של ציפיות והנחות מוקדמות בלתי-מדוברות בין שותפים לריקוד או ללמידה. (פרק 1 (גשטאלט סומטי – גבולות הקשר Contact Boundary) ופרק 2 (דינמיקה זוגית) · טבלה ד׳ שורה #18)",
    "Recognizing and bringing to awareness unspoken assumptions and expectations between dance or research partners. (Ch. 1 Somatic Gestalt Contact Boundary & Ch. 2 Dyadic Dynamics · Table D #18)",
    "two_rivers"
  ],
  [
    "אתיקה של מנטורים (Mentorship)",
    "Mentorship Ethics",
    "ניצול הערצה וסמכות להפקת רווח",
    "Exploiting student admiration or dependency",
    "שמירה קפדנית על אתיקה וגבולות",
    "Upholding clean ethical boundaries in mentorship",
    "התנכרות וריחוק המונעים למידה",
    "Aloof detachment that prevents supportive mentoring",
    "אחריותם של מורים ומנחים לשמור על מרחב חניכה נקי מניצול תלות או הערצה של תלמידים. (פרק 5 (קליניקת המחקר הגופני) ופרק 6 (אתיקה של מורים ומארגנים) · טבלה ד׳ שורה #19)",
    "The responsibility of teachers and facilitators to keep mentorship spaces completely free from exploiting student dependency or admiration. (Ch. 5 & Ch. 6 Teacher & Organizer Ethics · Table D #19)",
    "two_rivers"
  ],
  [
    "מניעת גרומינג (Anti-Grooming)",
    "Anti-Grooming Vigilance",
    "קבלת החנפה מניפולטיבית מבעל כוח",
    "Overlooking manipulative flattery by authority figures",
    "זיהוי מוקדם וחסימת דפוסי פיתוי",
    "Early recognition and blocking of manipulative boundary erosion",
    "חשדנות בכל מחמאה מקצועית כנה",
    "Cynical suspicion toward all genuine encouragement",
    "מניעת שימוש מניפולטיבי במעמד מקצועי או בשיח של \"פתיחות סומטית\" לצורך קירוב מיני לא ראוי (Grooming). (פרק 6 (נטרול אקטיבי של פערי כוח ומניעת גרומינג) · טבלה ד׳ שורה #21)",
    "Preventing the manipulative use of professional status or \"somatic openness\" rhetoric for inappropriate sexual boundary erosion. (Ch. 6 Neutralizing Power Imbalances & Anti-Grooming · Table D #21)",
    "two_rivers"
  ],
  [
    "רגישות תרבותית (Cultural Care)",
    "Cultural Sensitivity",
    "כפיית נורמות מערביות ליברליות",
    "Imposing uniform cultural assumptions about touch",
    "פתיחות והתאמה לרקעים תרבותיים",
    "Respecting diverse cultural, gender, and personal norms",
    "פוליטקלי-קורקט המונע מפגש ספונטני",
    "Performative walk-on-eggshells paralysis",
    "כבוד לשונות תרבותית, מגדרית ודתית ביחס למגע, מרחב אישי וגבולות הגוף. (פרק 1 (קית׳ הנסי – ביקורת הדרה תרבותית) · טבלה ד׳ שורה #22)",
    "Respecting cultural, gender, and religious diversity regarding touch, personal space, and bodily boundaries. (Ch. 1 Keith Hennessy – Cultural Inclusion · Table D #22)",
    "two_rivers"
  ],
  [
    "אחריות בין-דורית (Elder Care)",
    "Intergenerational Care",
    "הפקרת מתחילים או זלזול בוותיקים",
    "Neglecting newcomers or sidelining aging bodies",
    "חניכה תומכת ושמירה על זכויות כולם",
    "Supportive onboarding for newcomers and honor for elders",
    "פטרונות של מבוגרים כלפי צעירים",
    "Condescending gatekeeping by veterans",
    "שילוב מכבד ובטוח של רקדנים מכל הדורות – שמירה על חונכות בטוחה למתחילים וכבוד לגוף המתבגר. (פרק 6 (מעגל החיים Old Growth ודיאלקטיקת האחריות) · טבלה ד׳ שורה #23)",
    "Respectful, safe integration of dancers across all generations—ensuring safe onboarding for beginners and honor for aging bodies. (Ch. 6 Old Growth & Dialectics of Responsibility · Table D #23)",
    "two_rivers"
  ],
  [
    "מרחב לעיבוד אבל (Grief Space)",
    "Holding Grief & Trauma",
    "הדחקת מועקות וטראומות מהמרחב",
    "Suppressing grief or emotional weight from the studio",
    "עגינה מאפשרת לנשיאת כאב ואבל",
    "Compassionate somatic anchoring that holds grief safely",
    "הפיכת הג'אם לקליניקה טיפולית כפויה",
    "Turning the open jam into an uncontained therapy session",
    "יכולתו של מרחב הקונטקט לשמש עוגן אנושי מרפא לנשיאת כאב, טראומה ואבל משותף בעתות משבר. (פרק 2 (הקרום המטאפיזי) ופרק 6 (קהילה בעתות משבר וקונפליקט – מרחב של ריפוי ועיבוד טראומה ואבל) · טבלה ד׳ שורה #26)",
    "The capacity of the Contact space to serve as a grounded human anchor for holding pain, trauma, and shared grief in times of crisis. (Ch. 2 Metaphysical Membrane & Ch. 6 Community in Crisis · Table D #26)",
    "two_rivers"
  ],
  [
    "ליטוש קונפליקטים (Rock Tumbler)",
    "The Rock Tumbler (Conflict Resolution)",
    "בריחה מעימותים ושמירת טינה",
    "Avoiding conflict while harboring silent resentment",
    "ליבון מחלוקות המלטש את אבני הקהילה",
    "Open dialogue that polishes and strengthens community trust",
    "יצירת סכסוכים בלתי פוסקים בג'אם",
    "Stirring endless interpersonal drama in the community",
    "מטאפורת \"מלטשת הסלעים\" (The Rock Tumbler): נכונות לשהות בחיכוך וללבן קונפליקטים בשיח פתוח המלטש ומעמיק את האמון הקהילתי. (פרק 6 (מטאפורת \"מלטשת הסלעים\" – The Rock Tumbler וליבון קונפליקטים) · טבלה ד׳ שורה #28)",
    "The \"Rock Tumbler\" metaphor: willingness to stay present with friction and work through conflicts in open dialogue that polishes and deepens community trust. (Ch. 6 The Rock Tumbler · Table D #28)",
    "two_rivers"
  ],
  [
    "מודעות פוליטית (Political Mind)",
    "Civic & Political Awareness",
    "עיוורון מוחלט להקשרים חברתיים",
    "Total blindness to social and civic context",
    "הבנת ה-CI כמרחב מחאה ושינוי חברתי",
    "Practicing CI as an embodied laboratory of equality and dialogue",
    "פוליטיזציה כפויה המדירה קולות שונים",
    "Dogmatic politicization that excludes differing voices",
    "הבנת הממד הפוליטי של הגוף המקשיב ושל מרחב הקונטקט כמעשה של חמלה, שוויון ודיאלוג אנושי בעולם שסוע. (פרק 1 (קית׳ הנסי וחנה ארנדט) ופרק 6 (הממד הפוליטי והחברתי הרחב) · טבלה ד׳ שורה #13)",
    "Understanding the civic dimension of the listening body and the Contact space as an act of compassion, equality, and human dialogue in a divided world. (Ch. 1 Hennessy & Arendt & Ch. 6 Civic Dimension · Table D #13)",
    "two_rivers"
  ]
];

export const MATRIX_PARAMETERS: MatrixParameter[] = [
  ...buildAxisParams('mechanics', MECHANICS_RAW),
  ...buildAxisParams('perception', PERCEPTION_RAW),
  ...buildAxisParams('behavior', BEHAVIOR_RAW),
  ...buildAxisParams('ethics', ETHICS_RAW),
];

export const MATRIX_PARAMETERS_BY_AXIS: Record<ReflectionAxisId, MatrixParameter[]> = {
  mechanics: MATRIX_PARAMETERS.filter((p) => p.axisId === 'mechanics'),
  perception: MATRIX_PARAMETERS.filter((p) => p.axisId === 'perception'),
  behavior: MATRIX_PARAMETERS.filter((p) => p.axisId === 'behavior'),
  ethics: MATRIX_PARAMETERS.filter((p) => p.axisId === 'ethics'),
};

export function getMatrixParametersByAxis(axisId: ReflectionAxisId): MatrixParameter[] {
  return MATRIX_PARAMETERS_BY_AXIS[axisId] || [];
}

export function getMatrixParameterById(paramId: string): MatrixParameter | undefined {
  if (paramId.startsWith('emotion-')) {
    const mapped = paramId.replace('emotion-', 'ethics-');
    return MATRIX_PARAMETERS.find((p) => p.id === mapped);
  }
  return MATRIX_PARAMETERS.find((p) => p.id === paramId);
}

export function getAxisPoleFeedback(
  axisId: ReflectionAxisId,
  balance: number,
  lang: AppLanguageCode,
): { state: AxisRegulationState; label: string; description: string } {
  if (balance <= -1.5) {
    const label = trLang(lang, 'תת-תגובה (Under)', 'Under-Response');
    const descriptions: Record<ReflectionAxisId, { he: string; en: string }> = {
      mechanics: {
        he: 'החזקה עצמית שרירית, ניתוק מהקרקע או התנגדות לשחרור משקל',
        en: 'Muscular self-holding, disconnection from earth, or resistance to yielding',
      },
      perception: {
        he: 'העור כמעטפת אטומה, קשב מפוזר או תודעה הנודדת מהרגע',
        en: 'Skin as closed barrier, scattered attention, or wandering from present',
      },
      behavior: {
        he: 'המתנה פסיבית, היעדר שאלת מחקר או היצמדות אוטומטית להרגלים',
        en: 'Passive waiting, lack of physical inquiry, or rigid habitual patterns',
      },
      ethics: {
        he: 'ויתור על גבול אישי, קושי לומר "לא", ריצוי או עטיית שריון הגנתי',
        en: 'Giving up personal boundaries, difficulty saying "No", or appeasement',
      },
    };
    return {
      state: 'under',
      label,
      description: trLang(lang, descriptions[axisId].he, descriptions[axisId].en),
    };
  }

  if (balance >= 1.5) {
    const label = trLang(lang, 'תגובת יתר (Over)', 'Over-Response');
    const descriptions: Record<ReflectionAxisId, { he: string; en: string }> = {
      mechanics: {
        he: 'קריסת משקל פתאומית, דחיפה כוחנית או מהירות מופרזת ללא בלימה',
        en: 'Sudden weight dumping, forceful pushing, or unchecked runaway momentum',
      },
      perception: {
        he: 'קשב חודרני ומציף, הובלה רודנית או טשטוש גבולות רגשי (Enmeshment)',
        en: 'Intrusive attention, rigid leading, or emotional flooding and enmeshment',
      },
      behavior: {
        he: 'דחיפות תנועתית, פחד משקט, מרדנות או ניתוח-יתר המשתק ספונטניות',
        en: 'Movement urgency, fear of stillness, or over-analysis paralyzing flow',
      },
      ethics: {
        he: 'נוקשות משטורית, שימוש ב"לא" ככלי תוקפני או אפוטרופסות פטרונית',
        en: 'Policing rigidity, aggressive boundary use, or paternalistic control',
      },
    };
    return {
      state: 'over',
      label,
      description: trLang(lang, descriptions[axisId].he, descriptions[axisId].en),
    };
  }

  const flowDesc: Record<ReflectionAxisId, { he: string; en: string }> = {
    mechanics: {
      he: 'משקל רספונסיבי, נקודת מגע מתגלגלת, יישור שלדי והשתרשות בגוף האדמה',
      en: 'Responsive weight sharing, rolling point of contact, and skeletal alignment',
    },
    perception: {
      he: 'עור רגיש וקשוב, חילופין נזילים של הובלה ועקיבה ונוכחות ב"כאן ועכשיו"',
      en: 'Sensitive skin listening, fluid pacing & leading, and somatic presence',
    },
    behavior: {
      he: 'הזמנה המאפשרת בחירה, אמנות ההמתנה, שאלת מחקר גופנית ואינטגרציה',
      en: 'Choice-opening invitation, art of waiting, physical inquiry, and integration',
    },
    ethics: {
      he: 'אחריות עצמית, אמירת "לא" שקטה המאפשרת "כן" מלא, הסכמה מתחדשת וחמלה',
      en: 'Self-responsibility, calm "No" enabling wholehearted "Yes", and mutual care',
    },
  };
  return {
    state: 'flow',
    label: trLang(lang, 'תגובה אינטגרטיבית (Flow)', 'Integrative Flow'),
    description: trLang(lang, flowDesc[axisId].he, flowDesc[axisId].en),
  };
}

// 6 Guided Scores & Practices (v2.0)
export const GUIDED_SCORES: Record<GuidedScoreId, GuidedScoreConfig> = {
  small_dance: {
    id: 'small_dance',
    titleHe: 'הריקוד הקטן (The Small Dance)',
    titleEn: 'The Small Dance',
    subtitleHe: '4 שלבים לעמידה קשובה, הרפיית מאמץ ודיאלוג שלדי עם כוח המשיכה',
    subtitleEn: '4-step quiet standing inquiry into skeletal reflexes & gravity trust',
    authorHe: 'סטיב פקסטון (Steve Paxton)',
    authorEn: 'Steve Paxton (1972)',
    accentColor: '#0F766E',
    axisId: 'mechanics',
    hasBreathingGuide: true,
    steps: [
      {
        titleHe: 'עמידה נינוחה ברוחב האגן',
        titleEn: 'Comfortable Hip-Width Stance',
        durationSec: 45,
        instructionHe: 'עמוד בפיסוק נוח ברוחב האגן. שחרר את הברכיים במילומטר כך שלא תהיינה נעולות.',
        instructionEn: 'Stand comfortably hip-width apart. Micro-soften knees so joints are never locked.',
      },
      {
        titleHe: 'הרפיית מאמץ והגעה לכפות הרגליים',
        titleEn: 'Release Effort into the Soles',
        durationSec: 45,
        instructionHe: 'שחרר כתפיים ולסת. הפנה קשב למשקל המתחלק בין העקבים, הבהונות וקשת הרגל.',
        instructionEn: 'Soften jaw and shoulders. Notice weight balancing between heels, balls, and arches.',
      },
      {
        titleHe: 'התבוננות במיקרו-תנודות מול כוח המשיכה',
        titleEn: 'Observe Gravity Micro-Adjustments',
        durationSec: 60,
        instructionHe: 'שים לב שאינך באמת דומם: השלד רוקד מיקרו-כוונונים מתמידים מול כוח המשיכה.',
        instructionEn: 'Sense you are never truly still: the spine performs quiet micro-adjustments with gravity.',
      },
      {
        titleHe: 'הכרת תודה שלדית ופתיחה למפגש',
        titleEn: 'Skeletal Trust & Readiness',
        durationSec: 30,
        instructionHe: 'אפשר לאדמה להחזיק אותך מבלי לארגן דבר. צא למגע הבא מתוך אמון בסיסי.',
        instructionEn: 'Let the earth carry your bones effortlessly before inviting your next touch.',
      },
    ],
  },
  sensory_tuning: {
    id: 'sensory_tuning',
    titleHe: 'צ׳ק-ליסט כוונון סנסורי (Tuning In)',
    titleEn: 'Sensory Tuning-In Checklist',
    subtitleHe: '4 דקות סריקה מודרכת להכנת הגוף והחושים לפני כניסה לג׳אם',
    subtitleEn: '4-minute guided pre-jam scan from earth mass to panoramic Soft Focus',
    authorHe: 'מסורת BMC וג׳אמים פתוחים',
    authorEn: 'BMC & Open Jam Tradition',
    accentColor: '#2A82C5',
    axisId: 'perception',
    hasBreathingGuide: true,
    steps: [
      {
        titleHe: 'חישת הרצפה וכוח המשיכה',
        titleEn: 'Sense Floor Support & Gravity',
        durationSec: 60,
        instructionHe: 'שכב או שב על הקרקע. השווה כמה משקל אפשר למסור מטה בלי להתאמץ להחזיק.',
        instructionEn: 'Rest against the floor. Notice how much excess weight you can pour directly down.',
      },
      {
        titleHe: 'דמיון הגוף כמסת נוזלים (90% מים)',
        titleEn: 'Fluid Body Mass (90% Water)',
        durationSec: 60,
        instructionHe: 'דמיין שגופך אינו פסל מוצק אלא שק עור מלא במים נעים הזורמים בכל הטיית ראש ואגן.',
        instructionEn: 'Sense tissue as buoyant water shifting easily inside flexible skin with every tilt.',
      },
      {
        titleHe: 'העור כאיבר חישה פתוח 360°',
        titleEn: 'Skin as Open 360° Organ',
        durationSec: 60,
        instructionHe: 'פקח את הקשב לכל מעטפת העור — קדמית, צדדית ועורף — כאוזן ענקית הטועמת את האוויר.',
        instructionEn: 'Awaken dorsal, side, and front skin like one vast sensitive ear listening to room air.',
      },
      {
        titleHe: 'פקיחת עיניים לחישה פנורמית (Soft Focus)',
        titleEn: 'Eyes Open to Soft Focus',
        durationSec: 60,
        instructionHe: 'פקח עיניים בלי להסתכל "על" דברים: הרחב מבט פנורמי של 180° המקבל תנועה ואור ללא מאמץ.',
        instructionEn: 'Open soft eyes without fixing onto objects: take in wide 180° room flow peacefully.',
      },
    ],
  },
  two_rivers: {
    id: 'two_rivers',
    titleHe: 'תרגול "שני הנהרות" (The Two Rivers Score)',
    titleEn: 'The Two Rivers Consent Score',
    subtitleHe: 'סימולטור והנחיה זוגית לתרגול הסכמה לא-מילולית דרך 3 מצבי זרוע',
    subtitleEn: 'Interactive partner trainer practicing 3 non-verbal arm consent signals',
    authorHe: 'מרטין קיו (101 דרכים לומר לא)',
    authorEn: 'Martin Keogh (101 Ways to Say No)',
    accentColor: '#D97706',
    axisId: 'ethics',
    isTwoRiversInteractive: true,
    steps: [
      {
        titleHe: 'יד פתוחה — "כן / העמק"',
        titleEn: 'Open Palm — "Yes / Deepen"',
        durationSec: 60,
        instructionHe: 'מקבל המגע מסמן זמינות פתוחה ביד נינוחה ומוביל רמת משקל המתאימה לו בדיוק עכשיו.',
        instructionEn: 'Receiver shows an open, welcoming hand inviting deeper contact and calibrated weight.',
        cuePromptHe: 'תזכורת: "כן" מלא פורח רק כשאתה סומך שה"לא" שלך בטוח ומכובד.',
        cuePromptEn: 'Cue: Wholehearted "Yes" grows only when a clear "No" feels deeply safe.',
      },
      {
        titleHe: 'הרמת אמה — "המתן / האט"',
        titleEn: 'Raised Forearm — "Wait / Slow"',
        durationSec: 60,
        instructionHe: 'הרמת האמה ברכות קובעת האטת קצב ובדיקה משותפת — בלי התנצלות או הסבר ארוך.',
        instructionEn: 'Calmly lifting a forearm slows transition speed and opens gentle pause—zero apology needed.',
        cuePromptHe: 'שינוי קצב אינו קטיעה: הוא החמצן של ההקשבה ההדדית.',
        cuePromptEn: 'Slowing pace is not rejection—it is the oxygen of mutual listening.',
      },
      {
        titleHe: 'כף יד מושטת — "לא / עצור"',
        titleEn: 'Extended Palm — "No / Stop"',
        durationSec: 60,
        instructionHe: 'כף יד ברורה או הורדת מרכז כובד מסמנים "עצירה". הנותן נסוג בחיוך והכרת תודה על הבהירות.',
        instructionEn: 'Clear extended palm or lowered center signals Stop. Partner steps back with calm gratitude.',
        cuePromptHe: 'עד שאדם יודע לומר "לא" בביטחון, אין לו חופש אמיתי לומר "כן".',
        cuePromptEn: 'Until someone trusts their "No", they cannot offer a fearless "Yes".',
      },
    ],
  },
  keluf: {
    id: 'keluf',
    titleHe: 'תרגיל "קילוף התפוז": רגע, סליחה, שלום',
    titleEn: 'Orange Peeling: Rega, Slicha, Shalom',
    subtitleHe: 'תרגול זוגי בן 5 פעימות לקילוף מניירות, קריאת טונוס וויסות גבול עדין',
    subtitleEn: '5-pulse partner score: peel danciness, sense segments, pause, repair & return',
    authorHe: 'זוהר ר. (Zohar R.)',
    authorEn: 'Zohar R.',
    accentColor: '#F36523',
    axisId: 'ethics',
    hasBreathingGuide: true,
    steps: [
      {
        titleHe: '1. קילוף (Peel) — הסרת מניירות של "רקדנות"',
        titleEn: '1. Peel — Shedding Performative Habits',
        durationSec: 50,
        instructionHe: 'הניחו כף יד חמה על שכמה או יד והסירו דפוסי הופעה: פגשו כובד, חום ומרקם פשוטים.',
        instructionEn: 'Place one warm palm on shoulder or back. Let go of stylish "danciness"; feel plain weight.',
      },
      {
        titleHe: '2. חישת הפלחים (Sense) — קריאת טונוס השותף',
        titleEn: '2. Segments — Reading Tissue Tone',
        durationSec: 60,
        instructionHe: 'קראו כמו פלחי תפוז עדינים את דרגות הדחיסות בשרירי הפרטנר בלי לדחוס או לקלף בכוח.',
        instructionEn: 'Read individual tone layers like delicate orange segments without tearing or pushing.',
      },
      {
        titleHe: '3. רגע (Rega) — המתנה שקטה',
        titleEn: '3. Rega — Quiet Waiting Pause',
        durationSec: 40,
        instructionHe: 'השהו הובלה מוחלטת למשך שתי נשימות של "רגע". האזינו מה מבקש לעלות מעצמו.',
        instructionEn: 'Pause steering for two full quiet breaths of "Rega". Listen to what arises organically.',
      },
      {
        titleHe: '4. סליחה (Slicha) — עצירה וויסות בעת חשיפת יתר',
        titleEn: '4. Slicha — Safe Pause at Over-Exposure',
        durationSec: 50,
        instructionHe: 'אם מורגש עומס או חשיפה יתרה — קחו מיד מילה שקטה או צעד "סליחה" לוויסות נשימתי וללא בושה.',
        instructionEn: 'Whenever intensity feels slightly exposed, invoke "Slicha" softly to step back and regulate.',
      },
      {
        titleHe: '5. שלום (Shalom) — חזרה נינוחה למגע ולעצמי',
        titleEn: '5. Shalom — Peaceful Return to Contact & Self',
        durationSec: 45,
        instructionHe: 'חתמו בנשיפה אחת של "שלום": חזרה חמה ושלמה לגבולות העצמי ולמגע נינוח.',
        instructionEn: 'Close with "Shalom"—arriving peacefully back inside your own ground and calm contact.',
      },
    ],
  },
  lma_resiliency: {
    id: 'lma_resiliency',
    titleHe: 'רצף זיקות לאבאן לוויסות רגשי (LMA Resiliency)',
    titleEn: 'LMA Emotional Resiliency Sequence',
    subtitleHe: 'התאמה דינמית של עלייה, שקיעה ופתיחה צורנית למצב כאן ועכשיו',
    subtitleEn: 'Adaptive Laban Effort/Shape regulation sequence matched to Here & Now tone',
    authorHe: 'צחור ושפיר (Tsachor & Shafir)',
    authorEn: 'Tsachor & Shafir',
    accentColor: '#4F46E5',
    axisId: 'behavior',
    hasBreathingGuide: true,
    steps: [
      {
        titleHe: 'בדיקת זיקת בסיס ומיקום אגן',
        titleEn: 'Sense Baseline Effort & Pelvis',
        durationSec: 45,
        instructionHe: 'בדוק איפה שוכנת התחושה עכשיו בגוף — צמידות כבדה, תזזית מהירה או סגירה בקו צלעות.',
        instructionEn: 'Notice where current emotion lives—heavy chest, hurried breath, or tucked ribcage.',
      },
      {
        titleHe: 'איזון זרימה: כבולה ↔ משוחררת',
        titleEn: 'Flow Modulation: Bound ↔ Free',
        durationSec: 60,
        instructionHe: 'התחל ב־30 שניות תנועה מוחזקת מדויקת, ואז התר רצף של זרימה חופשית דרך הזרועות והגב.',
        instructionEn: 'Explore 30s of crisp bound precision, then melt outward into free swinging flow.',
      },
      {
        titleHe: 'תנופת ויסות עיקרית (עלייה / שקיעה / פתיחה)',
        titleEn: 'Core Affinity Exploration',
        durationSec: 75,
        instructionHe: 'הנח לבית החזה להוביל בתנועה רחבה, קלילה או מושרשת בהתאם להמלצת הטון הפעילה.',
        instructionEn: 'Guide torso deliberately through light rise, grounded sink, or expansive side spread.',
      },
    ],
  },
  clinic_1on1: {
    id: 'clinic_1on1',
    titleHe: 'טיימר מרפאת מחקר גופני 1:1 (Embodied Clinic)',
    titleEn: '1:1 Embodied Research Clinic Timer',
    subtitleHe: 'מפגש מובנה של 20 דקות ב־3 פרקים אוטומטיים עם צליל פעמון עדין',
    subtitleEn: 'Structured 20-minute 3-phase partner research container with gentle bells',
    authorHe: 'מודל מחקר סומטי Contact Ways',
    authorEn: 'Contact Ways Somatic Lab',
    accentColor: '#6D28D9',
    axisId: 'perception',
    isClinic20Min: true,
    steps: [
      {
        titleHe: 'שלב א׳ (5 דקות) · שאלת מחקר וחוזה גבולות',
        titleEn: 'Phase 1 (5 min) · Research Question & Boundary Contract',
        durationSec: 300,
        instructionHe: 'נסחו שאלת מחקר פיזית אחת בלבד וקבעו בבירור גבולות מגע, אזורי רגישות ואות עצירה מוסכם.',
        instructionEn: 'Articulate one single physical research question and agree clearly on boundaries & stop cues.',
        cuePromptHe: 'דוגמה: "היום אנו חוקרים איך הצוואר נשאר משוחרר בזמן שיתוף משקל בגב."',
        cuePromptEn: 'Example: "Today we research keeping necks soft while transferring weight along spines."',
      },
      {
        titleHe: 'שלב ב׳ (10 דקות) · חקירה סומטית מונחית קשב',
        titleEn: 'Phase 2 (10 min) · Guided Somatic Inquiry',
        durationSec: 600,
        instructionHe: 'חקרו יחד את השאלה בשיחה גופנית רציפה, איטית וערנית, בלי להפוך להדגמת פתרונות.',
        instructionEn: 'Explore the question in slow continuous movement dialogue without rushing to solve.',
        cuePromptHe: 'עצרו ל"רגע" כשמופיעה הרגליות; שאלו איפה איכות Flow נוצרת מעצמה.',
        cuePromptEn: 'Pause briefly when autopilot takes over; notice where organic Flow emerges.',
      },
      {
        titleHe: 'שלב ג׳ (5 דקות) · עצירה, אינטגרציה ותובנת מפתח',
        titleEn: 'Phase 3 (5 min) · Stop, Integration & Key Takeaway',
        durationSec: 300,
        instructionHe: 'הרפו מהמגע, נשמו יחד בעמידה שקטה ונסחו משפט קצר של תובנת מפתח אחת מתוך הגוף.',
        instructionEn: 'Release contact cleanly, share quiet standing breaths, and distill one clear body takeaway.',
        cuePromptHe: 'שמור מיד את הפרמטרים החזקים והמתאתגרים בתוך מצב "אבחון עומק" ב־+תעוד.',
        cuePromptEn: 'Tip: Save your active flagged parameters right into Deep Research inside +Log.',
      },
    ],
  },
};

export function getGuidedScoreForTone(scoreId: GuidedScoreId, tone?: HereAndNowTone): GuidedScoreConfig {
  const base = GUIDED_SCORES[scoreId] || GUIDED_SCORES.small_dance;
  if (scoreId !== 'lma_resiliency' || !tone) return base;

  if (tone === 'tender' || tone === 'calm') {
    return {
      ...base,
      subtitleHe: 'מותאם לתחושה רכה/כואבת: תרגול עלייה, התרוממות וקלילות (Upwards / Rise / Light)',
      subtitleEn: 'Matched to Calm/Tender: Upwards · Rise · Light buoyancy modulation',
      steps: [
        {
          titleHe: 'נשימה מאווררת ומעוף עליון',
          titleEn: 'Airy Breath & Upward Buoyancy',
          durationSec: 45,
          instructionHe: 'שחרר כובד מצטבר בחזה: שאף אוויר אל בית החזה והנח לידיים לצמוח בקלילות אל התקרה.',
          instructionEn: 'Soften heavy chest weight: breathe up beneath ribs and let arms float lightly skyward.',
        },
        {
          titleHe: 'זיקת התרוממות וקלילות (Rise / Light)',
          titleEn: 'Upward Rise & Feather Weight',
          durationSec: 70,
          instructionHe: 'צעד ושקול כאילו האוויר תומך בכל גפה — חפש איך תנועה קלילה מעירה חיוניות בלי מאמץ.',
          instructionEn: 'Move as if warm air buoys every wrist and shoulder, inviting gentle vitality.',
        },
        {
          titleHe: 'הטמעת גובה ורכות למרחב',
          titleEn: 'Settling Gentle Lift Into Room',
          durationSec: 45,
          instructionHe: 'הזמן מבט רך והכרת תודה עדינה לחזה המורם לפני בחירת המפגש הבא.',
          instructionEn: 'Rest in bright lifted ribs and panoramic gaze before meeting a partner.',
        },
      ],
    };
  }

  if (tone === 'grounded') {
    return {
      ...base,
      subtitleHe: 'מותאם לתחושת מוצפות או חיפוש גבול: שקיעה, כוח והתכנסות בטוחה (Sink / Downwards / Enclose)',
      subtitleEn: 'Matched to Ground-Seeking: Downwards · Sink · Enclose protective centering',
      steps: [
        {
          titleHe: 'היאספות גבול וסגירה מגינה (Enclose)',
          titleEn: 'Enclose & Gather Safe Edges',
          durationSec: 45,
          instructionHe: 'כרוך זרועות ומרפקים בנועם כלפי קו האמצע וגע בכתפיך: אני שומר/ת על מעטפת מוגנת.',
          instructionEn: 'Wrap arms comfortably around ribs or shoulders: sensing clear supportive edges.',
        },
        {
          titleHe: 'זיקת שקיעה והשתרשות (Downwards / Sink)',
          titleEn: 'Grounded Sink & Earth Anchor',
          durationSec: 70,
          instructionHe: 'שקע אל עקבים כבדים וברכיים נמוכות. דמיין עצם כבדה ויציבה המונחת בנחת על המזרן.',
          instructionEn: 'Drop center toward firm heels and soft low knees, letting gravity quiet urgency.',
        },
        {
          titleHe: 'מיקוד ישיר ושליו (Direct Focus)',
          titleEn: 'Calm Direct Orientation',
          durationSec: 45,
          instructionHe: 'האט את הקצב בחצי וסימן בחלל נקודה ישרה ובהירה שנוח להתמקם מולה.',
          instructionEn: 'Halve tempo and choose one clear calm landmark in space before moving on.',
        },
      ],
    };
  }

  // 'curious' | 'energized'
  return {
    ...base,
    subtitleHe: 'מותאם לתקיעות או אנרגיה חיה: פתיחה צדדית ועקיפות זורמת (Spread / Side-Open / Indirect)',
    subtitleEn: 'Matched to Curious/Energized: Side-Open · Spread · Indirect multi-planar play',
    steps: [
      {
        titleHe: 'פתיחה צדדית ושחרור זווית (Side-Open / Spread)',
        titleEn: 'Side-Open & Wide Rib Spread',
        durationSec: 50,
        instructionHe: 'פרשו זרועות לצדדים הרחבים, פתחו עצמות בריח והכניסו סקרנות למרחבים צדדיים ואלכסוניים.',
        instructionEn: 'Spread wings wide across lateral plane, waking ribs and diagonal horizons.',
      },
      {
        titleHe: 'שיוט עקיף וספירלות זורמות (Indirect / Free Flow)',
        titleEn: 'Indirect Paths & Playful Spirals',
        durationSec: 70,
        instructionHe: 'עבור ממסלולים ישרים לקשתות עקיפות המתעקלות סביב מרכזי גוף שונים בסקרנות.',
        instructionEn: 'Trade stiff straight tracks for sweeping indirect curves rotating through space.',
      },
      {
        titleHe: 'וויסות קפיציות ותזמון נשימתי',
        titleEn: 'Springy Bounce & Breath Cadence',
        durationSec: 40,
        instructionHe: 'שחרר נשיפה צוחקת בהעברת משקל ואסוף מוכנות זורמת לחדר.',
        instructionEn: 'Catch elastic ground rebound softly and share lively readiness into the jam.',
      },
    ],
  };
}

export interface ToneMatchedSuggestion {
  tone: HereAndNowTone;
  scoreId: GuidedScoreId;
  recommendationId: string;
  badgeHe: string;
  badgeEn: string;
  titleHe: string;
  titleEn: string;
  reasonHe: string;
  reasonEn: string;
  accentColor: string;
}

export function getToneMatchedPracticeSuggestion(tone: HereAndNowTone): ToneMatchedSuggestion {
  switch (tone) {
    case 'tender':
      return {
        tone,
        scoreId: 'lma_resiliency',
        recommendationId: 'rec-tip-5',
        badgeHe: 'התאמה חכמה לטון עדין / מבקש רכות',
        badgeEn: 'Tone-Matched Regulation · Tender',
        titleHe: 'רצף לאבאן לעלייה קלה או תרגול קילוף רך',
        titleEn: 'LMA Gentle Buoyancy or Keluf Slow Pause',
        reasonHe: 'כשהגוף רך ומבקש עדינות — תרגול עלייה וקלילות מבוססת נשימה (Upwards / Rise) מרחיב מרווח בבית החזה בלי להכביד.',
        reasonEn: 'When feeling tender, gentle Upwards/Rise/Light breath movement opens chest ease without heavy weight pressure.',
        accentColor: '#7C3AED',
      };
    case 'calm':
      return {
        tone,
        scoreId: 'sensory_tuning',
        recommendationId: 'rec-tip-2',
        badgeHe: 'התאמה חכמה לטון שקט וקשוב',
        badgeEn: 'Tone-Matched Tuning · Calm',
        titleHe: 'כוונון סנסורי בן 4 דקות (מסת מים ועור פתוח)',
        titleEn: '4-Min Sensory Tuning (Fluid Mass & 360° Skin)',
        reasonHe: 'שקט פנימי הוא שער מצוין למעבר הדרגתי מאדמה ומסת נוזלים אל ראיית Soft Focus פנורמית לפני הג׳אם.',
        reasonEn: 'Quiet attentiveness flows naturally from gravity and body-water awareness into panoramic Soft Focus.',
        accentColor: '#0F766E',
      };
    case 'grounded':
      return {
        tone,
        scoreId: 'lma_resiliency',
        recommendationId: 'rec-tip-3',
        badgeHe: 'התאמה חכמה לצורך בקרקע וגבול',
        badgeEn: 'Tone-Matched Grounding · Boundaries',
        titleHe: 'וויסות שקיעה והיאספות (LMA Sink & Two Rivers)',
        titleEn: 'LMA Grounded Sink & Enclose or Two Rivers',
        reasonHe: 'כשאנו מוצפים או זקוקים לגבול ברור — תנועת שקיעה יציבה והיאספות זרועות מחזירה קרקע ובטחון לפני מפגש.',
        reasonEn: 'When seeking clear edges, Sink/Enclose centering or practicing Two Rivers signals restores solid safety fast.',
        accentColor: '#D97706',
      };
    case 'energized':
      return {
        tone,
        scoreId: 'lma_resiliency',
        recommendationId: 'rec-tip-4',
        badgeHe: 'התאמה חכמה לתנופה חיה ודינמית',
        badgeEn: 'Tone-Matched Flow · Energized',
        titleHe: 'פתיחה צדדית ועקיפות זורמת (LMA Side-Open / Spread)',
        titleEn: 'LMA Side-Open & Indirect Spiral Flow',
        reasonHe: 'ניתוב נכון של תנופה חיה דרך ספירלות רצפתיות ופתיחה צדדית שומר על הקשבה מדויקת מבלי להיזרק קדימה.',
        reasonEn: 'Channel vivid energy cleanly through indirect spirals and wide rib spread while keeping sensitive braking.',
        accentColor: '#F36523',
      };
    case 'curious':
    default:
      return {
        tone: 'curious',
        scoreId: 'small_dance',
        recommendationId: 'rec-tip-1',
        badgeHe: 'התאמה חכמה לטון סקרן ופתוח',
        badgeEn: 'Tone-Matched Inquiry · Curious',
        titleHe: 'הריקוד הקטן וניסוח שאלה ברקמות',
        titleEn: 'The Small Dance & Tissue Inquiry',
        reasonHe: 'דקה אחת של מיקרו-תנודות מול כוח המשיכה פותחת שאלה חיה ברקמות שניתן לקחת מיד לתוך מרפאת 1:1 או ג׳אם.',
        reasonEn: 'One calm minute noticing gravity micro-sways awakens fresh tissue curiosity for any jam or 1:1 duet.',
        accentColor: '#2A82C5',
      };
  }
}
