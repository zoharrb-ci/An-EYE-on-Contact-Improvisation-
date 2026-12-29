import { ReflectionAxisId } from '../types/contactWays';

export interface PrintableQuotationCard {
  id: string;
  numberLabel: string;
  axisId: ReflectionAxisId;
  sourceCollection: 'ci_classics' | 'here_and_now' | 'custom';
  titleHe: string;
  titleEn: string;
  quoteHe: string;
  quoteEn: string;
  authorHe: string;
  authorEn: string;
  sourceHe: string;
  sourceEn: string;
}

export interface AttachedPrintablePdfDeck {
  id: string;
  titleHe: string;
  titleEn: string;
  subtitleHe: string;
  subtitleEn: string;
  pagesCount: number;
  cardsCount: number;
  href: string;
  downloadName: string;
  accentColor: string;
}

function resolvePublicAssetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

export const ATTACHED_PRINTABLE_PDF_DECKS: AttachedPrintablePdfDeck[] = [
  {
    id: 'reflection-cards-pdf',
    titleHe: 'קלפי רפלקציה — 4 צירים ו־12 פרמטרים ראשונים',
    titleEn: 'Somatic Reflection Cards — 4 Axes & 12 Core Parameters',
    subtitleHe:
      'מהדורת מנחה דו-לשונית להדפסה: עמוד הנחיה ואינדקס + 12 קלפי רפלקציה מאוירים עם סולם Under / Flow / Over ושורות כתיבה.',
    subtitleEn:
      'Bilingual Facilitator Edition ready to print: Guide & Card Index + 12 illustrated reflection cards with Under / Flow / Over check-in and writing lines.',
    pagesCount: 7,
    cardsCount: 12,
    href: resolvePublicAssetUrl('printables/reflection-cards-12.pdf'),
    downloadName: 'EYE-on-CI-Reflection-Cards-12.pdf',
    accentColor: '#3B6978',
  },
  {
    id: 'quotations-cards-pdf',
    titleHe: 'קלפי ציטוטים והשראה — פורמט מוכן להדפסה',
    titleEn: 'Contact Improvisation Quotation Cards — Ready to Print',
    subtitleHe:
      '12 קלפי ציטוטים דו-לשוניים (סטיב פקסטון, מרטין קיו, דניאל לפקוף, ניטה ליטל, ננסי סטארק סמית׳, זוהר רבינוביץ׳ ועוד) בעיצוב מותאם לשחור-לבן עם קווי גזירה.',
    subtitleEn:
      '12 bilingual CI quotation cards (Steve Paxton, Martin Keogh, Daniel Lepkoff, Nita Little, Nancy Stark Smith, Zohar Rabinovich & more) formatted for crisp B&W printing with cut lines.',
    pagesCount: 6,
    cardsCount: 12,
    href: resolvePublicAssetUrl('printables/quotation-cards-12.pdf'),
    downloadName: 'EYE-on-CI-Quotation-Cards-12.pdf',
    accentColor: '#2D6A8F',
  },
];

/**
 * Simple, high-contrast color tokens per axis that look refined in color print
 * AND maintain crisp legibility & clear tonal hierarchy when printed in Black & White.
 */
export interface AxisPrintPalette {
  headerBg: string;
  headerText: string;
  tintBg: string;
  border: string;
  accent: string;
  inkStroke: string;
}

export const AXIS_PRINT_COLOR_PALETTES: Record<ReflectionAxisId, AxisPrintPalette> = {
  mechanics: {
    headerBg: '#264653', // Deep ocean slate -> crisp dark charcoal in B&W
    headerText: '#FFFFFF',
    tintBg: '#F2F6F7', // Very light neutral tint -> clean white/off-white in B&W
    border: '#3B6978',
    accent: '#3B6978',
    inkStroke: '#264653',
  },
  perception: {
    headerBg: '#214E6B', // Deep coastal slate -> crisp dark charcoal in B&W
    headerText: '#FFFFFF',
    tintBg: '#F0F5F9',
    border: '#2D6A8F',
    accent: '#2D6A8F',
    inkStroke: '#1D425B',
  },
  behavior: {
    headerBg: '#8A6024', // Deep warm ochre -> distinct dark gray in B&W
    headerText: '#FFFFFF',
    tintBg: '#FBF5EA',
    border: '#9E6F2B',
    accent: '#9E6F2B',
    inkStroke: '#6E4B1B',
  },
  ethics: {
    headerBg: '#8A3B4A', // Deep muted rose -> crisp dark charcoal in B&W
    headerText: '#FFFFFF',
    tintBg: '#FBF2F4',
    border: '#A84A5C',
    accent: '#A84A5C',
    inkStroke: '#73303D',
  },
};

export const BW_PRINT_PALETTE: AxisPrintPalette = {
  headerBg: '#18181B',
  headerText: '#FFFFFF',
  tintBg: '#F4F4F5',
  border: '#27272A',
  accent: '#18181B',
  inkStroke: '#27272A',
};

/**
 * All 12 bilingual Contact Improvisation quotation cards from the attached PDF deck
 * + 8 Here & Now somatic reminder cards.
 */
export const PRINTABLE_QUOTATION_CARDS: PrintableQuotationCard[] = [
  {
    id: 'quote-01',
    numberLabel: '#01',
    axisId: 'mechanics',
    sourceCollection: 'ci_classics',
    titleHe: 'משא ומתן מתמיד עם הכבידה',
    titleEn: 'Ongoing Negotiation with Gravity',
    quoteHe:
      'מרגע הלידה, בחיים שמחוץ לרחם, מתחיל המשא ומתן המתמיד של הגוף עם כוח הכבידה — הרוח המאפשרת לנו לשנות כיוון במרחב.',
    quoteEn:
      'From birth, in extrauterine life, begins the body’s ongoing negotiation with gravity — like the wind for the sailor that allows us to change course in three-dimensional space.',
    authorHe: 'סטיב פקסטון',
    authorEn: 'Steve Paxton',
    sourceHe: 'Gravity (2018)',
    sourceEn: 'Gravity (2018)',
  },
  {
    id: 'quote-02',
    numberLabel: '#02',
    axisId: 'mechanics',
    sourceCollection: 'ci_classics',
    titleHe: 'הזמנה מתמדת ליפול',
    titleEn: 'A Continuous Invitation to Fall',
    quoteHe:
      'אנו חיים עם הזמנה מתמדת ליפול מתוקף יחסינו הבלתי נפרדים עם כוח הכובד. מצא את המקור לעלייה בתוך הנפילה עצמה.',
    quoteEn:
      'We live with a continuous invitation to fall due to our inseparable relationship with gravity. Find the source for rising in the falling.',
    authorHe: 'מרטין קיו',
    authorEn: 'Martin Keogh',
    sourceHe: 'Essentials: Falling',
    sourceEn: 'Essentials: Falling',
  },
  {
    id: 'quote-03',
    numberLabel: '#03',
    axisId: 'mechanics',
    sourceCollection: 'ci_classics',
    titleHe: 'הידע הוא שאלה',
    titleEn: 'Knowledge Can Only Be a Question',
    quoteHe:
      'כשאני מאמין שאני יודע היכן נמצא ׳מטה׳, אני תמיד טועה! רק לכבידה יש את המידע הזה. בעבודה הזו הידע יכול להיות רק שאלה.',
    quoteEn:
      'When I believe I know where down is, I am always wrong! Only gravity has that information. In this work knowledge can only be a question!',
    authorHe: 'דניאל לפקוף',
    authorEn: 'Daniel Lepkoff',
    sourceHe: 'Contact Improvisation: A Question (2008)',
    sourceEn: 'Contact Improvisation: A Question (2008)',
  },
  {
    id: 'quote-04',
    numberLabel: '#04',
    axisId: 'perception',
    sourceCollection: 'ci_classics',
    titleHe: 'נוכחות וחישה אקטיבית',
    titleEn: 'Presence & Active Sensing',
    quoteHe:
      'הזהות בתרגול פעיל של יחסים אינה קשורה לגבול פיזי נוקשה, אלא לחישה אקטיבית. אם ברצוננו להחדיר אינטליגנציה ליחסים, הנוכחות היא תרגול קריטי.',
    quoteEn:
      'Identity in an active practice of relations is associated not with bound physicality, but rather with active sensing. If we want to instill greater intelligence into our relationships, presence is a critical practice.',
    authorHe: 'ניטה ליטל',
    authorEn: 'Nita Little',
    sourceHe: 'Restructuring the Self-Sensing',
    sourceEn: 'Restructuring the Self-Sensing',
  },
  {
    id: 'quote-05',
    numberLabel: '#05',
    axisId: 'perception',
    sourceCollection: 'ci_classics',
    titleHe: 'לראות דרך הגוף, להקשיב דרך העור',
    titleEn: 'See Through the Body, Listen Through the Skin',
    quoteHe:
      'הרקדנים מונחים ׳לראות דרך הגוף׳ ו׳להקשיב דרך העור׳. גם כשהרקדן מורם מן הרצפה, הוא מסוגל לחוש את הקרקע דרך גופו של הפרטנר.',
    quoteEn:
      'Dancers are instructed to ‘see through the body’ and to ‘listen through the skin.’ Even when lifted from the floor, one might feel the ground through the partner’s body.',
    authorHe: 'סטיב פקסטון',
    authorEn: 'Steve Paxton',
    sourceHe: 'Thoughts on Contact Improvisation',
    sourceEn: 'Thoughts on Contact Improvisation',
  },
  {
    id: 'quote-06',
    numberLabel: '#06',
    axisId: 'perception',
    sourceCollection: 'ci_classics',
    titleHe: 'התפיסה עוקבת אחר הקשב',
    titleEn: 'Perception Follows Attention',
    quoteHe:
      'כדי לשמר חקירה ללא הפסקות של מודעות, תשומת הלב חייבת לנוע ללא הרף. כשהקשב נעצר, השאלה נעלמת. התפיסה עוקבת אחר תשומת הלב.',
    quoteEn:
      'To maintain questioning with no lapses of awareness, attention needs to be constantly in motion. When attention stops moving, the questioning disappears. Perception follows attention.',
    authorHe: 'דניאל לפקוף',
    authorEn: 'Daniel Lepkoff',
    sourceHe: 'Contact Improvisation: A Question (2008)',
    sourceEn: 'Contact Improvisation: A Question (2008)',
  },
  {
    id: 'quote-07',
    numberLabel: '#07',
    axisId: 'behavior',
    sourceCollection: 'ci_classics',
    titleHe: 'איכותו הספירית של הזמן',
    titleEn: 'The Spherical Quality of Time',
    quoteHe:
      'האיכות הספירית של הזמן הרחיבה את צומתי ההווה, כאילו נדחסו יותר בחירה ויותר חוויה לכל רגע. ההמתנה היא להישאר ער ומוכן בלב התנועה.',
    quoteEn:
      'The spherical quality of our time made the present junctures seem wider, like there was more choice and experience packed into each moment. Waiting is being wide awake and in readiness.',
    authorHe: 'מרטין קיו',
    authorEn: 'Martin Keogh',
    sourceHe: 'The Time of Your Life',
    sourceEn: 'The Time of Your Life',
  },
  {
    id: 'quote-08',
    numberLabel: '#08',
    axisId: 'behavior',
    sourceCollection: 'ci_classics',
    titleHe: 'להישאר בהווה ולהתמסר לתודעה',
    titleEn: 'Staying in the Present',
    quoteHe:
      'להישאר בהווה ולהפנות קשב הם המפתח לתנועה מאוזנת ולתקשורת של כבוד ואותנטיות בתוך ה׳מדיטציה הרוקדת׳ של הקונטקט אימפרוביזציה.',
    quoteEn:
      'Staying in the present and paying attention are keys to moving in balance and communicating with respect and authenticity during Contact Improvisation’s ‘dancing’ meditation.',
    authorHe: 'ננסי סטארק סמית׳',
    authorEn: 'Nancy Stark Smith',
    sourceHe: 'Caught Falling (2008)',
    sourceEn: 'Caught Falling (2008)',
  },
  {
    id: 'quote-09',
    numberLabel: '#09',
    axisId: 'behavior',
    sourceCollection: 'ci_classics',
    titleHe: 'קילוף עד הליבה והשבת הפלחים',
    titleEn: 'Peeling to the Core',
    quoteHe:
      'אני מוצא את עצמי מסנן קישוטים ומפשט את הנוכחות שלי עד רגע החיבור — Contact. קילוף עד הליבה העסיסית — ולעיתים סליחה המבקשת לשים את הפלחים במקום.',
    quoteEn:
      'I find myself filtering out embellishments and simplifying my presence until the moment of Contact. Peeling to the juicy core — and sometimes a forgiveness asking to put the segments back in place.',
    authorHe: 'זוהר רבינוביץ׳',
    authorEn: 'Zohar Rabinovich',
    sourceHe: 'קלפתי תפוז (2026)',
    sourceEn: 'I Peeled an Orange (2026)',
  },
  {
    id: 'quote-10',
    numberLabel: '#10',
    axisId: 'ethics',
    sourceCollection: 'ci_classics',
    titleHe: 'הכוח לומר ״לא״ כתנאי ל״כן״ מלא',
    titleEn: 'The Power of “No” for a Full “Yes”',
    quoteHe:
      'עד שלאדם יש הביטחון והיכולת לומר ׳לא׳ למשהו, לא יהיו לו האמון והמסוגלות לומר לו ׳כן׳ באופן מלא. האחריות העצמית מעבירה את ידית הדלת לצד הפנימי.',
    quoteEn:
      'Until a person has the confidence and ability to say no to something, they won’t have the trust and capacity to fully say yes to it. Self-responsibility moves the doorknob to the inside.',
    authorHe: 'מרטין קיו',
    authorEn: 'Martin Keogh',
    sourceHe: '101 Ways to Say No to CI (2003)',
    sourceEn: '101 Ways to Say No to CI (2003)',
  },
  {
    id: 'quote-11',
    numberLabel: '#11',
    axisId: 'ethics',
    sourceCollection: 'ci_classics',
    titleHe: 'אחריות אתית בפערי כוח',
    titleEn: 'Ethical Responsibility in Power Dynamics',
    quoteHe:
      'כוח אינו דבר רע; אולם למי שמחזיק בו — כמורה, מארגן או רקדן ותיק — יש אחריות להשתמש בכוחו באופן אתי ולשמור על תהליכי הסכמה צלולים.',
    quoteEn:
      'Power is not a bad thing. However, those who have it — as teachers, organizers, or senior dancers — have a responsibility to make sure they use their power in an ethical manner.',
    authorHe: 'קתלין ריאה',
    authorEn: 'Kathleen Rea',
    sourceHe: 'Navigating Sex in CI (2018/2024)',
    sourceEn: 'Navigating Sex in CI (2018/2024)',
  },
  {
    id: 'quote-12',
    numberLabel: '#12',
    axisId: 'ethics',
    sourceCollection: 'ci_classics',
    titleHe: 'מפגש בממשק המגדיר את גבולותינו',
    titleEn: 'Meeting at the Interface of Our Boundaries',
    quoteHe:
      'אנו פוגשים את האחר בממשק המגדיר את גבולותינו, ומטפחים מודעות בין-קינסטתית — האופנים הקינסטטיים של יחסיות בין-גופנית.',
    quoteEn:
      'We meet the other at the interface that defines our boundaries, cultivating interkinaesthetic awareness — kinaesthetic modes of interbodily relationality.',
    authorHe: 'אליזבת בנקה (אצל דינס ופיני)',
    authorEn: 'Elizabeth Behnke (cited in Deans & Pini)',
    sourceHe: 'Interbodily Relationality (2022)',
    sourceEn: 'Interbodily Relationality (2022)',
  },
  // Additional Here & Now Somatic Reminders
  {
    id: 'hn-01',
    numberLabel: 'HN·1',
    axisId: 'mechanics',
    sourceCollection: 'here_and_now',
    titleHe: 'כבידה ונשיפה',
    titleEn: 'Gravity & Exhale',
    quoteHe: 'הקרקע כבר מחזיקה אותך — אפשר לתת לכתפיים להרפות אל תוך המשקל.',
    quoteEn: 'The floor already holds you — let the shoulders soften into gravity.',
    authorHe: 'EYE-on-CI · כאן ועכשיו',
    authorEn: 'EYE-on-CI · Here & Now',
    sourceHe: 'תזכורת סומטית',
    sourceEn: 'Somatic Reminder',
  },
  {
    id: 'hn-02',
    numberLabel: 'HN·2',
    axisId: 'perception',
    sourceCollection: 'here_and_now',
    titleHe: 'חישת העור 360°',
    titleEn: '360° Skin Listening',
    quoteHe: 'נקודת המגע אינה שולטת ואינה נעלמת — היא רק מקשיבה לכל הכיוונים בו־זמנית.',
    quoteEn: 'The point of contact neither steers nor vanishes — it simply listens in every direction.',
    authorHe: 'EYE-on-CI · כאן ועכשיו',
    authorEn: 'EYE-on-CI · Here & Now',
    sourceHe: 'תזכורת סומטית',
    sourceEn: 'Somatic Reminder',
  },
  {
    id: 'hn-03',
    numberLabel: 'HN·3',
    axisId: 'behavior',
    sourceCollection: 'here_and_now',
    titleHe: 'רגע — מרחב של נשימה',
    titleEn: 'Rega — Quiet Pause',
    quoteHe: 'בין קבלת המגע לתגובה יש מרחב של נשימה; שם נולדת בחירה חופשית.',
    quoteEn: 'Between receiving touch and answering it lives a breath; that is where choice begins.',
    authorHe: 'EYE-on-CI · כאן ועכשיו',
    authorEn: 'EYE-on-CI · Here & Now',
    sourceHe: 'תזכורת סומטית',
    sourceEn: 'Somatic Reminder',
  },
  {
    id: 'hn-04',
    numberLabel: 'HN·4',
    axisId: 'ethics',
    sourceCollection: 'here_and_now',
    titleHe: 'שני הנהרות ובהירות',
    titleEn: 'Two Rivers & Clarity',
    quoteHe: 'גבול ברור ועדין הוא הזמנה לאמון עמוק יותר — הן לעצמך והן לפרטנר.',
    quoteEn: 'A clear, gentle boundary is an invitation to deeper trust for both partners.',
    authorHe: 'EYE-on-CI · כאן ועכשיו',
    authorEn: 'EYE-on-CI · Here & Now',
    sourceHe: 'תזכורת סומטית',
    sourceEn: 'Somatic Reminder',
  },
];
