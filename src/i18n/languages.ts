import { AppLanguageCode, DeviceLocalityInfo, LanguageMeta } from '../types/contactWays';

export const ROOT_SUPER_MANAGER_EMAIL = 'zoharrb@gmail.com';

export const APP_LANGUAGES: LanguageMeta[] = [
  {
    code: 'he',
    displayLabel: 'עברית',
    englishName: 'Hebrew',
    nativeCountry: 'ישראל (IL)',
    toggleBadge: 'IL',
    flagEmoji: '🇮🇱',
    dir: 'rtl',
    localeTag: 'he-IL',
    israelOnlyByDefault: true,
  },
  {
    code: 'en',
    displayLabel: 'English',
    englishName: 'English',
    nativeCountry: 'International',
    toggleBadge: 'GB',
    flagEmoji: '🇬🇧',
    dir: 'ltr',
    localeTag: 'en-US',
    israelOnlyByDefault: false,
  },
  {
    code: 'it',
    displayLabel: 'Italiano',
    englishName: 'Italian',
    nativeCountry: 'Italia',
    toggleBadge: 'IT',
    flagEmoji: '🇮🇹',
    dir: 'ltr',
    localeTag: 'it-IT',
    israelOnlyByDefault: false,
  },
  {
    code: 'de',
    displayLabel: 'Deutsch',
    englishName: 'German',
    nativeCountry: 'Deutschland / DACH',
    toggleBadge: 'DE',
    flagEmoji: '🇩🇪',
    dir: 'ltr',
    localeTag: 'de-DE',
    israelOnlyByDefault: false,
  },
  {
    code: 'es',
    displayLabel: 'Español',
    englishName: 'Spanish',
    nativeCountry: 'España / LatAm',
    toggleBadge: 'ES',
    flagEmoji: '🇪🇸',
    dir: 'ltr',
    localeTag: 'es-ES',
    israelOnlyByDefault: false,
  },
  {
    code: 'uk',
    displayLabel: 'Українська',
    englishName: 'Ukrainian',
    nativeCountry: 'Україна',
    toggleBadge: 'UA',
    flagEmoji: '🇺🇦',
    dir: 'ltr',
    localeTag: 'uk-UA',
    israelOnlyByDefault: false,
  },
  {
    code: 'pt',
    displayLabel: 'Português',
    englishName: 'Portuguese',
    nativeCountry: 'Portugal / Brasil',
    toggleBadge: 'PT',
    flagEmoji: '🇵🇹',
    dir: 'ltr',
    localeTag: 'pt-PT',
    israelOnlyByDefault: false,
  },
  {
    code: 'ru',
    displayLabel: 'Русский',
    englishName: 'Russian',
    nativeCountry: 'Русскоязычный',
    toggleBadge: 'RU',
    flagEmoji: '🇷🇺',
    dir: 'ltr',
    localeTag: 'ru-RU',
    israelOnlyByDefault: false,
  },
  {
    code: 'ko',
    displayLabel: '한국어',
    englishName: 'Korean',
    nativeCountry: '대한민국 (Korea)',
    toggleBadge: 'KO',
    flagEmoji: '🇰🇷',
    dir: 'ltr',
    localeTag: 'ko-KR',
    israelOnlyByDefault: false,
  },
  {
    code: 'ja',
    displayLabel: '日本語',
    englishName: 'Japanese',
    nativeCountry: '日本 (Japan)',
    toggleBadge: 'JA',
    flagEmoji: '🇯🇵',
    dir: 'ltr',
    localeTag: 'ja-JP',
    israelOnlyByDefault: false,
  },
];

const SUPPORTED_LANG_SET = new Set<string>(APP_LANGUAGES.map((l) => l.code));

export function isValidAppLanguageCode(raw: string | null | undefined): raw is AppLanguageCode {
  if (!raw) return false;
  return SUPPORTED_LANG_SET.has(raw.trim().toLowerCase());
}

/**
 * Reads an optional incoming `?lang=<code>` URL query parameter for cross-app handoff
 * (e.g. arriving from Somatic Matrix or Contact Ways Knowledge Archive).
 */
export function getUrlLangOverride(): AppLanguageCode | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('lang')?.trim().toLowerCase();
    if (!raw) return null;
    const normalized = raw === 'iw' ? 'he' : raw.split(/[-_]/)[0];
    return isValidAppLanguageCode(normalized) ? normalized : null;
  } catch {
    return null;
  }
}

/**
 * Safely appends or updates `?lang=<activeLang>` on outgoing external links
 * (e.g. Contact Ways Knowledge Archive and Somatic Matrix apps).
 */
export function appendLangQuery(url: string, lang: AppLanguageCode): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return trimmed;
  try {
    const parsed = new URL(trimmed);
    parsed.searchParams.set('lang', lang);
    return parsed.toString();
  } catch {
    const sep = trimmed.includes('?') ? '&' : '?';
    return `${trimmed}${sep}lang=${encodeURIComponent(lang)}`;
  }
}

const ISRAEL_TIMEZONES = new Set([
  'Asia/Jerusalem',
  'Asia/Tel_Aviv',
  'Israel',
  'Asia/Hebron',
]);

export function getLanguageMeta(code: AppLanguageCode): LanguageMeta {
  return APP_LANGUAGES.find((l) => l.code === code) || APP_LANGUAGES[1];
}

export function detectBrowserLocality(): DeviceLocalityInfo {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const navLangs =
    typeof navigator !== 'undefined'
      ? navigator.languages?.length
        ? Array.from(navigator.languages)
        : [navigator.language || 'en-US']
      : ['en-US'];

  const primary = navLangs[0] || 'en-US';
  const [rawLang = 'en', rawRegion = ''] = primary.split(/[-_]/);
  const langCode = rawLang.toLowerCase();
  const regionCode = rawRegion.toUpperCase();

  const hasIsraelLang = navLangs.some((tag) => {
    const lower = tag.toLowerCase();
    return lower === 'he' || lower === 'iw' || lower.startsWith('he-') || lower.startsWith('iw-') || lower.endsWith('-il');
  });

  const isIsrael = hasIsraelLang || regionCode === 'IL' || ISRAEL_TIMEZONES.has(tz);
  const effectiveCountry = regionCode || (isIsrael ? 'IL' : 'INTL');

  return {
    languageCode: langCode,
    countryCode: effectiveCountry,
    timeZoneId: tz || 'UTC',
    localeTag: primary,
    isIsraelDeviceLocality: isIsrael,
    source: 'browser',
  };
}

export function detectInitialLanguage(locality: DeviceLocalityInfo): AppLanguageCode {
  const { languageCode, countryCode, isIsraelDeviceLocality } = locality;
  if (languageCode === 'it' || countryCode === 'IT') return 'it';
  if (languageCode === 'de' || ['DE', 'AT', 'CH'].includes(countryCode)) return 'de';
  if (languageCode === 'es' || ['ES', 'MX', 'AR', 'CO', 'CL', 'PE'].includes(countryCode)) return 'es';
  if (languageCode === 'uk' || countryCode === 'UA') return 'uk';
  if (languageCode === 'pt' || ['PT', 'BR'].includes(countryCode)) return 'pt';
  if (languageCode === 'ru' || countryCode === 'RU') return 'ru';
  if (languageCode === 'ko' || countryCode === 'KR') return 'ko';
  if (languageCode === 'ja' || countryCode === 'JP') return 'ja';
  if (isIsraelDeviceLocality) return 'he';
  return 'en';
}

/**
 * Returns default suggested languages for the detected locality.
 * Hebrew (he) is suggested ONLY when locality is Israel (IL).
 */
export function getSuggestedLanguages(isIsraelLocality: boolean): LanguageMeta[] {
  return APP_LANGUAGES.filter((l) => !l.israelOnlyByDefault || isIsraelLocality);
}

/**
 * Search-gated language window filter:
 * - In Israel: Hebrew is always suggested and searchable.
 * - Outside Israel: Hebrew is NOT suggested by default and appears ONLY if the user searches "עברית".
 */
export function filterLanguagesForSearchWindow(
  query: string,
  isIsraelLocality: boolean,
): LanguageMeta[] {
  const trimmed = query.trim();
  const normalized = trimmed.toLowerCase();

  if (!trimmed) {
    return getSuggestedLanguages(isIsraelLocality);
  }

  const searchedHebrewExactWord = trimmed.includes('עברית');

  return APP_LANGUAGES.filter((lang) => {
    if (lang.code === 'he' && !isIsraelLocality) {
      return searchedHebrewExactWord;
    }
    return (
      lang.displayLabel.toLowerCase().includes(normalized) ||
      lang.englishName.toLowerCase().includes(normalized) ||
      lang.nativeCountry.toLowerCase().includes(normalized) ||
      lang.code.toLowerCase().includes(normalized) ||
      lang.toggleBadge.toLowerCase().includes(normalized)
    );
  });
}

type LangPack = Record<Exclude<AppLanguageCode, 'he' | 'en'>, string>;

const BY_ENGLISH_KEY: Record<string, LangPack> = {
  // App Subtitle & Brand Tagline
  'Digital Learning Companion': {
    it: 'Compagno Digitale di Apprendimento',
    de: 'Digitaler Lernbegleiter',
    es: 'Compañero Digital de Aprendizaje',
    uk: 'Цифровий Супутник Навчання',
    pt: 'Companheiro Digital de Aprendizagem',
    ru: 'Цифровой Спутник Обучения',
    ko: '디지털 학습 동반자',
    ja: 'デジタル学習コンパニオン',
  },
  'EYE-on-CI — Digital Learning Companion': {
    it: 'EYE-on-CI — Compagno Digitale di Apprendimento',
    de: 'EYE-on-CI — Digitaler Lernbegleiter',
    es: 'EYE-on-CI — Compañero Digital de Aprendizaje',
    uk: 'EYE-on-CI — Цифровий Супутник Навчання',
    pt: 'EYE-on-CI — Companheiro Digital de Aprendizagem',
    ru: 'EYE-on-CI — Цифровой Спутник Обучения',
    ko: 'EYE-on-CI — 디지털 학습 동반자',
    ja: 'EYE-on-CI — デジタル学習コンパニオン',
  },

  // Navigation Tabs & Main Actions
  Home: { it: 'Home', de: 'Start', es: 'Inicio', uk: 'Головна', pt: 'Início', ru: 'Главная', ko: '홈', ja: 'ホーム' },
  '+Log': { it: '+Registra', de: '+Eintrag', es: '+Registro', uk: '+Запис', pt: '+Registo', ru: '+Запись', ko: '+기록', ja: '+記録' },
  Records: { it: 'Diario', de: 'Journal', es: 'Diario', uk: 'Щоденник', pt: 'Diário', ru: 'Дневник', ko: '저널', ja: '日記' },
  Journal: { it: 'Diario', de: 'Journal', es: 'Diario', uk: 'Щоденник', pt: 'Diário', ru: 'Дневник', ko: '저널', ja: '日記' },
  Inquiries: { it: 'Indagini', de: 'Forschung', es: 'Indagaciones', uk: 'Дослідження', pt: 'Investigação', ru: 'Исследования', ko: '탐구', ja: '探求' },
  'Here & Now': {
    it: 'Qui e Ora',
    de: 'Hier & Jetzt',
    es: 'Aquí y Ahora',
    uk: 'Тут і Зараз',
    pt: 'Aqui e Agora',
    ru: 'Здесь и Сейчас',
    ko: '지금 여기',
    ja: '今ここ',
  },
  Profile: { it: 'Profilo', de: 'Profil', es: 'Perfil', uk: 'Профіль', pt: 'Perfil', ru: 'Профиль', ko: '프로필', ja: 'プロフィール' },
  'Manager Studio': {
    it: 'Studio Gestori',
    de: 'Manager-Studio',
    es: 'Estudio Gestor',
    uk: 'Студія Менеджера',
    pt: 'Estúdio Gestor',
    ru: 'Студия Менеджера',
    ko: '관리자 스튜디오',
    ja: '管理スタジオ',
  },
  About: { it: 'Info', de: 'Über', es: 'Acerca de', uk: 'Про додаток', pt: 'Sobre', ru: 'О приложении', ko: '소개', ja: '概要' },
  Feedback: { it: 'Feedback', de: 'Feedback', es: 'Comentarios', uk: 'Відгук', pt: 'Feedback', ru: 'Отзыв', ko: '피드백', ja: 'フィードバック' },
  Close: { it: 'Chiudi', de: 'Schließen', es: 'Cerrar', uk: 'Закрити', pt: 'Fechar', ru: 'Закрыть', ko: '닫기', ja: '閉じる' },
  Back: { it: 'Indietro', de: 'Zurück', es: 'Atrás', uk: 'Назад', pt: 'Voltar', ru: 'Назад', ko: '뒤로', ja: '戻る' },
  Next: { it: 'Avanti', de: 'Weiter', es: 'Siguiente', uk: 'Далі', pt: 'Seguinte', ru: 'Далее', ko: '다음', ja: '次へ' },
  'Finish & Home': {
    it: 'Termina e Home',
    de: 'Fertig & Start',
    es: 'Terminar e Inicio',
    uk: 'Завершити на Головну',
    pt: 'Concluir e Início',
    ru: 'Завершить на Главную',
    ko: '완료 및 홈으로',
    ja: '完了してホームへ',
  },

  // Home Screen & Onboarding
  'Add Movement Reflection': {
    it: 'Aggiungi Riflessione di Movimento',
    de: 'Bewegungsreflexion hinzufügen',
    es: 'Añadir Reflexión de Movimiento',
    uk: 'Додати рефлексію руху',
    pt: 'Adicionar Reflexão de Movimento',
    ru: 'Добавить рефлексию движения',
    ko: '움직임 성찰 추가',
    ja: 'ムーブメントのリフレクションを追加',
  },
  'How to Begin? Quick Guide': {
    it: 'Come iniziare? Guida rapida',
    de: 'Wie beginnen? Kurzanleitung',
    es: '¿Cómo empezar? Guía rápida',
    uk: 'Як почати? Короткий посібник',
    pt: 'Como começar? Guia rápido',
    ru: 'С чего начать? Краткое руководство',
    ko: '어떻게 시작하나요? 빠른 가이드',
    ja: '始め方・クイックガイド',
  },
  'Start Reflecting': {
    it: 'Inizia la Riflessione',
    de: 'Reflexion starten',
    es: 'Empezar Reflexión',
    uk: 'Почати рефлексію',
    pt: 'Começar Reflexão',
    ru: 'Начать рефлексию',
    ko: '성찰 시작하기',
    ja: 'リフレクションを始める',
  },
  'Start Reflecting Now': {
    it: 'Inizia a Riflettere Ora',
    de: 'Jetzt mit der Reflexion beginnen',
    es: 'Empezar a Reflexionar Ahora',
    uk: 'Почати рефлексію зараз',
    pt: 'Começar a Refletir Agora',
    ru: 'Начать рефлексию сейчас',
    ko: '지금 성찰 시작하기',
    ja: '今すぐリフレクションを始める',
  },

  // 4 Canonical Matrix Axes (Full & Short)
  'Advanced Mechanics & Physics': {
    it: 'Meccanica e Fisica Avanzata',
    de: 'Mechanik & Physik',
    es: 'Mecánica y Física',
    uk: 'Механіка та Фізика',
    pt: 'Mecânica e Física',
    ru: 'Механика и Физика',
    ko: '역학 및 물리학',
    ja: '力学と物理',
  },
  'Mechanics & Physics': {
    it: 'Meccanica e Fisica',
    de: 'Mechanik & Physik',
    es: 'Mecánica y Física',
    uk: 'Механіка та Фізика',
    pt: 'Mecânica e Física',
    ru: 'Механика и Физика',
    ko: '역학 및 물리',
    ja: '力学と物理',
  },
  'Touch, Attunement & Perception': {
    it: 'Tocco, Sintonizzazione e Percezione',
    de: 'Berührung, Einstimmung & Wahrnehmung',
    es: 'Tacto, Sintonización y Percepción',
    uk: 'Дотик, Співналаштування та Сприйняття',
    pt: 'Toque, Sintonização e Perceção',
    ru: 'Прикосновение, Сонастройка и Восприятие',
    ko: '접촉, 동조 및 지각',
    ja: 'タッチ・同調・知覚',
  },
  'Touch & Perception': {
    it: 'Tocco e Percezione',
    de: 'Berührung & Wahrnehmung',
    es: 'Tacto y Percepción',
    uk: 'Дотик і Сприйняття',
    pt: 'Toque e Perceção',
    ru: 'Касание и Восприятие',
    ko: '접촉 및 지각',
    ja: 'タッチと知覚',
  },
  'Time, Evolution & Behavioral Learning': {
    it: 'Tempo, Evoluzione e Apprendimento',
    de: 'Zeit, Entwicklung & Lernen',
    es: 'Tiempo, Evolución y Aprendizaje',
    uk: 'Час, Розвиток і Навчання',
    pt: 'Tempo, Evolução e Aprendizagem',
    ru: 'Время, Развитие и Обучение',
    ko: '시간, 발전 및 학습',
    ja: '時間・進化・学習',
  },
  'Time & Learning': {
    it: 'Tempo e Apprendimento',
    de: 'Zeit & Lernen',
    es: 'Tiempo y Aprendizaje',
    uk: 'Час і Навчання',
    pt: 'Tempo e Aprendizagem',
    ru: 'Время и Обучение',
    ko: '시간 및 학습',
    ja: '時間と学習',
  },
  'Ethics, Boundaries, Emotion & Power Dynamics': {
    it: 'Etica, Confini, Emozione e Dinamiche di Potere',
    de: 'Ethik, Grenzen, Emotion & Machtdynamik',
    es: 'Ética, Límites, Emoción y Dinámicas de Poder',
    uk: 'Етика, Межі, Емоції та Динаміка Влади',
    pt: 'Ética, Limites, Emoção e Dinâmicas de Poder',
    ru: 'Этика, Границы, Эмоции и Динамика Власти',
    ko: '윤리, 경계, 감정 및 권력 역학',
    ja: '倫理・境界・感情・力動',
  },
  'Ethics, Boundaries & Emotion': {
    it: 'Etica, Confini ed Emozione',
    de: 'Ethik, Grenzen & Emotion',
    es: 'Ética, Límites y Emoción',
    uk: 'Етика, Межі та Емоції',
    pt: 'Ética, Limites e Emoção',
    ru: 'Этика, Границы и Эмоции',
    ko: '윤리, 경계 및 감정',
    ja: '倫理・境界・感情',
  },

  // 3 Matrix Tiers & Reflection Screen
  Intro: {
    it: 'Introduzione',
    de: 'Einführung',
    es: 'Introducción',
    uk: 'Знайомство',
    pt: 'Introdução',
    ru: 'Знакомство',
    ko: '입문',
    ja: '入門',
  },
  Advanced: {
    it: 'Avanzato',
    de: 'Fortgeschritten',
    es: 'Avanzado',
    uk: 'Просунутий',
    pt: 'Avançado',
    ru: 'Продвинутый',
    ko: '심화',
    ja: '応用',
  },
  Research: {
    it: 'Ricerca',
    de: 'Forschung',
    es: 'Investigación',
    uk: 'Дослідження',
    pt: 'Investigação',
    ru: 'Исследование',
    ko: '연구',
    ja: '研究',
  },
  '4-Axis Session Reflection (120 Concepts)': {
    it: 'Riflessione sui 4 Assi (120 Concetti)',
    de: '4-Achsen-Reflexion (120 Konzepte)',
    es: 'Reflexión en 4 Ejes (120 Conceptos)',
    uk: 'Рефлексія за 4 осями (120 понять)',
    pt: 'Reflexão nos 4 Eixos (120 Conceitos)',
    ru: 'Рефлексия по 4 осям (120 понятий)',
    ko: '4축 세션 성찰 (120개 개념)',
    ja: '4軸セッション・リフレクション (120概念)',
  },
  '4-Axes Map': {
    it: 'Mappa 4 Assi',
    de: '4-Achsen-Karte',
    es: 'Mapa 4 Ejes',
    uk: 'Карта 4 осей',
    pt: 'Mapa 4 Eixos',
    ru: 'Карта 4 осей',
    ko: '4축 지도',
    ja: '4軸マップ',
  },
  'Select Axis to Focus': {
    it: 'Seleziona Asse su cui Concentrarti',
    de: 'Achse zum Fokussieren wählen',
    es: 'Seleccionar Eje para Enfocar',
    uk: 'Оберіть вісь для фокусування',
    pt: 'Selecionar Eixo para Focar',
    ru: 'Выберите ось для фокуса',
    ko: '집중할 축 선택',
    ja: '集中する軸を選択',
  },
  'Prev Axis': {
    it: 'Asse Prec.',
    de: 'Vorh. Achse',
    es: 'Eje Ant.',
    uk: 'Попер. вісь',
    pt: 'Eixo Ant.',
    ru: 'Пред. ось',
    ko: '이전 축',
    ja: '前の軸',
  },
  'Next Axis': {
    it: 'Asse Succ.',
    de: 'Nächste Achse',
    es: 'Sig. Eje',
    uk: 'Наст. вісь',
    pt: 'Próx. Eixo',
    ru: 'След. ось',
    ko: '다음 축',
    ja: '次の軸',
  },
  'Next / Another Axis': {
    it: 'Passa a un Altro Asse',
    de: 'Zu einer anderen Achse',
    es: 'Continuar a Otro Eje',
    uk: 'Перейти до іншої осі',
    pt: 'Continuar para Outro Eixo',
    ru: 'Перейти к другой оси',
    ko: '다른 축으로 이동',
    ja: '別の軸へ進む',
  },
  'Session Details & Insights': {
    it: 'Dettagli Sessione e Intuizioni',
    de: 'Sitzungsdetails & Erkenntnisse',
    es: 'Detalles de la Sesión e Ideas',
    uk: 'Деталі зустрічі та інсайти',
    pt: 'Detalhes da Sessão e Insights',
    ru: 'Детали сессии и инсайты',
    ko: '세션 세부정보 및 통찰',
    ja: 'セッション詳細と洞察',
  },
  'Axes & Parameters from the Matrix': {
    it: 'Assi e Parametri della Matrice',
    de: 'Achsen & Parameter aus der Matrix',
    es: 'Ejes y Parámetros de la Matriz',
    uk: 'Осі та параметри з Матриці',
    pt: 'Eixos e Parâmetros da Matriz',
    ru: 'Оси и параметры из Матрицы',
    ko: '매트릭스의 축과 매개변수',
    ja: 'マトリックスの軸とパラメータ',
  },
  'Primary Matrix Axis': {
    it: 'Asse Principale della Matrice',
    de: 'Hauptachse der Matrix',
    es: 'Eje Principal de la Matriz',
    uk: 'Основна вісь Матриці',
    pt: 'Eixo Principal da Matriz',
    ru: 'Основная ось Матрицы',
    ko: '주요 매트릭스 축',
    ja: '主要マトリックス軸',
  },
  'One Key Takeaway': {
    it: 'Un’Intuizione Chiave',
    de: 'Eine zentrale Erkenntnis',
    es: 'Una Idea Clave',
    uk: 'Один ключовий висновок',
    pt: 'Uma Aprendizagem Chave',
    ru: 'Один ключевой вывод',
    ko: '핵심 통찰 한 가지',
    ja: 'ひとつの重要な気づき',
  },

  // Guide Opener Hub ("פתיח למדריך") & Help Center
  'EYE-on-CI Guide & Help Center': {
    it: 'Centro Guida e Aiuto EYE-on-CI',
    de: 'EYE-on-CI Leitfaden & Hilfe',
    es: 'Centro de Guía y Ayuda EYE-on-CI',
    uk: 'Центр Довідки та Посібник EYE-on-CI',
    pt: 'Centro de Guia e Ajuda EYE-on-CI',
    ru: 'Руководство и Справка EYE-on-CI',
    ko: 'EYE-on-CI 가이드 및 도움말 센터',
    ja: 'EYE-on-CI ガイド＆ヘルプセンター',
  },
  'Guide Hub': {
    it: 'Apertura Guida',
    de: 'Leitfaden-Start',
    es: 'Inicio de Guía',
    uk: 'Вступ до Посібника',
    pt: 'Início do Guia',
    ru: 'Введение в Руководство',
    ko: '가이드 허브',
    ja: 'ガイド・ハブ',
  },
  '1. App Overview & Role': {
    it: '1. Introduzione e Ruolo dell’App',
    de: '1. Einführung & Rolle der App',
    es: '1. Introducción y Rol de la App',
    uk: '1. Вступ та роль додатку',
    pt: '1. Introdução e Papel da App',
    ru: '1. Введение и роль приложения',
    ko: '1. 앱 소개 및 역할',
    ja: '1. アプリの概要と役割',
  },
  '2. Quick-Start Guide': {
    it: '2. Guida Rapida per Iniziare',
    de: '2. Schnellstart-Anleitung',
    es: '2. Guía Rápida para Empezar',
    uk: '2. Швидкий старт',
    pt: '2. Guia Rápido para Começar',
    ru: '2. Быстрый старт',
    ko: '2. 빠른 시작 가이드',
    ja: '2. クイックスタートガイド',
  },
  '3. Full Guide & Search': {
    it: '3. Guida Completa e Ricerca',
    de: '3. Vollständiger Leitfaden & Suche',
    es: '3. Guía Completa y Búsqueda',
    uk: '3. Повний посібник і пошук',
    pt: '3. Guia Completo e Pesquisa',
    ru: '3. Полное руководство и поиск',
    ko: '3. 전체 가이드 및 검색',
    ja: '3. 完全ガイドと検索',
  },
  'Short General Introduction & App Role': {
    it: 'Introduzione Generale Breve e Ruolo dell’App',
    de: 'Kurze allgemeine Einführung & Rolle der App',
    es: 'Introducción General Breve y Rol de la App',
    uk: 'Короткий загальний вступ та роль додатку',
    pt: 'Introdução Geral Breve e Papel da App',
    ru: 'Краткое общее введение и роль приложения',
    ko: '앱과 역할에 대한 간략한 소개',
    ja: 'アプリとその役割の簡単な紹介',
  },
  'Quick-Start Guide to Begin': {
    it: 'Guida Rapida per Iniziare',
    de: 'Schnellstart-Anleitung zum Beginnen',
    es: 'Guía Rápida para Empezar',
    uk: 'Швидкий посібник для початку',
    pt: 'Guia Rápido para Começar',
    ru: 'Быстрое руководство для начала',
    ko: '시작을 위한 빠른 가이드',
    ja: '始めるためのクイックガイド',
  },
  'Full Guide with Index & Search': {
    it: 'Guida Completa con Indice e Ricerca',
    de: 'Vollständiger Leitfaden mit Index & Suche',
    es: 'Guía Completa con Índice y Búsqueda',
    uk: 'Повний посібник з індексом і пошуком',
    pt: 'Guia Completo com Índice e Pesquisa',
    ru: 'Полное руководство с индексом и поиском',
    ko: '색인 및 검색이 포함된 전체 가이드',
    ja: '索引と検索付きの完全ガイド',
  },

  // Journal, Inquiries, Knowledge Base & Somatic Matrix
  'Movement Journal': {
    it: 'Diario del Movimento',
    de: 'Bewegungstagebuch',
    es: 'Diario de Movimiento',
    uk: 'Щоденник Руху',
    pt: 'Diário de Movimento',
    ru: 'Дневник Движения',
    ko: '움직임 저널',
    ja: 'ムーブメント日記',
  },
  'Somatic Inquiries': {
    it: 'Indagini Somatiche',
    de: 'Somatische Forschung',
    es: 'Indagaciones Somáticas',
    uk: 'Соматичні Дослідження',
    pt: 'Investigações Somáticas',
    ru: 'Соматические Исследования',
    ko: '소마틱 탐구',
    ja: 'ソマティック探求',
  },
  'Knowledge Base': {
    it: 'Base di Conoscenza',
    de: 'Wissensdatenbank',
    es: 'Base de Conocimiento',
    uk: 'База Знань',
    pt: 'Base de Conhecimento',
    ru: 'База Знаний',
    ko: '지식 베이스',
    ja: 'ナレッジベース',
  },
  'Somatic Matrix': {
    it: 'Matrice Somatica',
    de: 'Somatische Matrix',
    es: 'Matriz Somática',
    uk: 'Соматична Матриця',
    pt: 'Matriz Somática',
    ru: 'Соматическая Матрица',
    ko: '소마틱 매트릭스',
    ja: 'ソマティック・マトリックス',
  },
  'Connected Research & Archive Apps': {
    it: 'App di Ricerca e Archivio Collegate',
    de: 'Verbundene Forschungs- & Archiv-Apps',
    es: 'Aplicaciones Conectadas de Investigación y Archivo',
    uk: 'Пов’язані додатки досліджень та архіву',
    pt: 'Aplicações Ligadas de Investigação e Arquivo',
    ru: 'Связанные приложения исследований и архива',
    ko: '연결된 연구 및 아카이브 앱',
    ja: '連携リサーチ＆アーカイブアプリ',
  },
  'Here & Now · Practice & Curiosity': {
    it: 'Qui e Ora · Pratica e Curiosità',
    de: 'Hier & Jetzt · Praxis & Neugier',
    es: 'Aquí y Ahora · Práctica y Curiosidad',
    uk: 'Тут і Зараз · Практика та Цікавість',
    pt: 'Aqui e Agora · Prática e Curiosidade',
    ru: 'Здесь и Сейчас · Практика и Любопытство',
    ko: '지금 여기 · 수련 및 호기심',
    ja: '今ここ・実践と好奇心',
  },
  'Profile & Settings': {
    it: 'Profilo e Impostazioni',
    de: 'Profil & Einstellungen',
    es: 'Perfil y Ajustes',
    uk: 'Профіль та Налаштування',
    pt: 'Perfil e Definições',
    ru: 'Профиль и Настройки',
    ko: '프로필 및 설정',
    ja: 'プロフィールと設定',
  },
  'Select Language': {
    it: 'Seleziona Lingua',
    de: 'Sprache wählen',
    es: 'Seleccionar Idioma',
    uk: 'Оберіть мову',
    pt: 'Selecionar Idioma',
    ru: 'Выбрать язык',
    ko: '언어 선택',
    ja: '言語を選択',
  },
  'Language Search Window': {
    it: 'Ricerca e Selezione Lingua',
    de: 'Sprachsuche & Auswahl',
    es: 'Búsqueda y Selección de Idioma',
    uk: 'Пошук та вибір мови',
    pt: 'Pesquisa e Seleção de Idioma',
    ru: 'Поиск и выбор языка',
    ko: '언어 검색 및 선택',
    ja: '言語の検索と選択',
  },
};

export type LocaleDictionary = Record<string, string>;
export type TrVars = Record<string, string | number>;

const LOCALE_CACHE = new Map<AppLanguageCode, LocaleDictionary>();

/**
 * Lazy-loads the UI translation dictionary for any of the 8 additional languages.
 * Hebrew ('he') and English ('en') are inline in tr(he, en) calls and require no chunk.
 */
export async function loadLocalePack(lang: AppLanguageCode): Promise<LocaleDictionary> {
  if (lang === 'he' || lang === 'en') return {};
  const cached = LOCALE_CACHE.get(lang);
  if (cached) return cached;

  let dict: LocaleDictionary = {};
  switch (lang) {
    case 'it':
      dict = (await import('./locales/it')).default;
      break;
    case 'de':
      dict = (await import('./locales/de')).default;
      break;
    case 'es':
      dict = (await import('./locales/es')).default;
      break;
    case 'uk':
      dict = (await import('./locales/uk')).default;
      break;
    case 'pt':
      dict = (await import('./locales/pt')).default;
      break;
    case 'ru':
      dict = (await import('./locales/ru')).default;
      break;
    case 'ko':
      dict = (await import('./locales/ko')).default;
      break;
    case 'ja':
      dict = (await import('./locales/ja')).default;
      break;
    default:
      dict = {};
  }
  LOCALE_CACHE.set(lang, dict);
  return dict;
}

export function getCachedLocalePack(lang: AppLanguageCode): LocaleDictionary | null {
  if (lang === 'he' || lang === 'en') return null;
  return LOCALE_CACHE.get(lang) ?? null;
}

export function interpolateTemplate(template: string, vars?: TrVars): string {
  if (!vars) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    const val = vars[key];
    return val !== undefined && val !== null ? String(val) : match;
  });
}

export function trLang(
  lang: AppLanguageCode,
  he: string,
  en: string,
  vars?: TrVars,
  activeDict?: LocaleDictionary | null,
): string {
  if (lang === 'he') return interpolateTemplate(he, vars);
  if (lang === 'en') return interpolateTemplate(en, vars);
  const packDict = activeDict ?? LOCALE_CACHE.get(lang);
  const translated = packDict?.[en] || BY_ENGLISH_KEY[en]?.[lang] || en;
  return interpolateTemplate(translated, vars);
}

/**
 * Picks a localized string from curated content (Recommendation / Inquiry / GuideTopic)
 * that optionally carries a `translations?: Partial<Record<AppLanguageCode, Record<string, unknown>>>` map.
 * Fallback chain:
 * - Hebrew ('he'): translations.he[field] -> heVal -> enVal
 * - Any other language: translations[lang][field] -> enVal (never leaks Hebrew when English exists)
 */
export function pickCuratedString(
  lang: AppLanguageCode,
  heVal: string | undefined,
  enVal: string | undefined,
  translations?: Partial<Record<AppLanguageCode, Record<string, unknown>>>,
  fieldKey?: string,
): string {
  if (translations && fieldKey) {
    const langObj = translations[lang];
    const candidate = langObj?.[fieldKey];
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim();
    }
  }
  if (lang === 'he') {
    return (heVal || '').trim() || (enVal || '').trim();
  }
  return (enVal || '').trim() || (heVal || '').trim();
}

export function pickCuratedList(
  lang: AppLanguageCode,
  heList: string[] | undefined,
  enList: string[] | undefined,
  translations?: Partial<Record<AppLanguageCode, Record<string, unknown>>>,
  fieldKey?: string,
): string[] {
  if (translations && fieldKey) {
    const langObj = translations[lang];
    const candidate = langObj?.[fieldKey];
    if (Array.isArray(candidate) && candidate.length > 0) {
      const cleaned = candidate
        .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        .map((x) => x.trim());
      if (cleaned.length > 0) return cleaned;
    }
  }
  if (lang === 'he') {
    return heList && heList.length > 0 ? heList : enList || [];
  }
  return enList && enList.length > 0 ? enList : heList || [];
}
