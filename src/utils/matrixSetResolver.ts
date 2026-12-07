import {
  LocalizedText,
  MatrixConceptTier,
  MatrixDataBundle,
  MatrixParameter,
  MatrixSet,
  MatrixSetAxisConfig,
  MatrixSetThresholds,
  MatrixSlotId,
  RawSchemaMatrixParameter,
  ReflectionAxisId,
  ResolvedMatrixAxis,
  ResolvedMatrixBundle,
  ResolvedMatrixSet,
  SomaticAxisType,
  SomaticGuideTopicId,
} from '../types/contactWays';
import { MATRIX_PARAMETERS } from '../data/matrixData';
import { SOMATIC_AXES, SomaticAxisMeta } from '../data/seedData';

export const DEFAULT_MATRIX_SET_ID = 'contact_ways_default';

export const FIXED_SLOT_ORDER: MatrixSlotId[] = [
  'mechanics',
  'somatic',
  'relational',
  'creative',
];

export interface SlotPaletteConfig {
  slotId: MatrixSlotId;
  internalAxisId: ReflectionAxisId;
  letterHe: string;
  letterEn: string;
  slotColor: string;
  accentColor: string;
  borderColor: string;
  bgColor: string;
  badgeColor: string;
  guideTopicId: SomaticGuideTopicId;
}

export const SLOT_CONFIG_BY_SLOT: Record<MatrixSlotId, SlotPaletteConfig> = {
  mechanics: {
    slotId: 'mechanics',
    internalAxisId: 'mechanics',
    letterHe: 'א',
    letterEn: 'A',
    slotColor: '#0D9488',
    accentColor: '#0D9488',
    borderColor: '#14B8A6',
    bgColor: '#F0FDFA',
    badgeColor: '#0D9488',
    guideTopicId: 'AXIS_MECHANICS',
  },
  somatic: {
    slotId: 'somatic',
    internalAxisId: 'perception',
    letterHe: 'ב',
    letterEn: 'B',
    slotColor: '#059669',
    accentColor: '#059669',
    borderColor: '#10B981',
    bgColor: '#ECFDF5',
    badgeColor: '#059669',
    guideTopicId: 'AXIS_PERCEPTION',
  },
  relational: {
    slotId: 'relational',
    internalAxisId: 'behavior',
    letterHe: 'ג',
    letterEn: 'C',
    slotColor: '#0284C7',
    accentColor: '#0284C7',
    borderColor: '#0EA5E9',
    bgColor: '#F0F9FF',
    badgeColor: '#0284C7',
    guideTopicId: 'AXIS_BEHAVIOR',
  },
  creative: {
    slotId: 'creative',
    internalAxisId: 'ethics',
    letterHe: 'ד',
    letterEn: 'D',
    slotColor: '#7C3AED',
    accentColor: '#7C3AED',
    borderColor: '#8B5CF6',
    bgColor: '#F5F3FF',
    badgeColor: '#7C3AED',
    guideTopicId: 'AXIS_ETHICS',
  },
};

const BUILTIN_AXIS_MAP: Record<ReflectionAxisId, SomaticAxisMeta> = SOMATIC_AXES.reduce(
  (acc, item) => {
    acc[item.type] = item;
    return acc;
  },
  {} as Record<ReflectionAxisId, SomaticAxisMeta>,
);

const BUILTIN_PARAM_MAP: Record<string, MatrixParameter> = MATRIX_PARAMETERS.reduce(
  (acc, param) => {
    acc[param.id] = param;
    return acc;
  },
  {} as Record<string, MatrixParameter>,
);

export function normalizeToSlotId(rawId?: string | null): MatrixSlotId {
  const key = String(rawId || '')
    .trim()
    .toLowerCase();
  switch (key) {
    case 'mechanics':
    case 'weight_sharing':
    case 'falling_momentum':
    case 'a':
      return 'mechanics';
    case 'somatic':
    case 'perception':
    case 'grounding':
    case 'tactile_attention':
    case 'b':
      return 'somatic';
    case 'relational':
    case 'behavior':
    case 'attunement':
    case 'c':
      return 'relational';
    case 'creative':
    case 'ethics':
    case 'emotion':
    case 'boundaries':
    case 'd':
      return 'creative';
    default:
      return 'mechanics';
  }
}

export function slotIdToInternalAxis(slotId: MatrixSlotId): ReflectionAxisId {
  return SLOT_CONFIG_BY_SLOT[slotId].internalAxisId;
}

export function internalAxisToSlotId(axisId: SomaticAxisType | string): MatrixSlotId {
  return normalizeToSlotId(axisId);
}

export function getTierForOrder(
  order: number,
  thresholds: MatrixSetThresholds,
): { tierLevel: 1 | 2 | 3; tier: MatrixConceptTier } {
  if (order <= thresholds.tier1Max) {
    return { tierLevel: 1, tier: 'intro' };
  }
  if (order <= thresholds.tier2Max) {
    return { tierLevel: 2, tier: 'expansion' };
  }
  return { tierLevel: 3, tier: 'research' };
}

function clampPositiveInt(value: unknown, fallback: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.round(n);
}

export function resolveSetThresholds(
  set?: Partial<MatrixSet> | null,
  bundle?: Partial<MatrixDataBundle> | null,
): MatrixSetThresholds {
  const tier1Max = clampPositiveInt(
    set?.thresholds?.tier1Max ??
      set?.tier1Max ??
      bundle?.thresholds?.tier1Max ??
      bundle?.tier1Max,
    10,
  );
  const rawTier2 = clampPositiveInt(
    set?.thresholds?.tier2Max ??
      set?.tier2Max ??
      bundle?.thresholds?.tier2Max ??
      bundle?.tier2Max,
    20,
  );
  const tier2Max = Math.max(tier1Max, rawTier2);
  const rawTier3 = clampPositiveInt(
    set?.thresholds?.tier3Max ??
      set?.tier3Max ??
      bundle?.thresholds?.tier3Max ??
      bundle?.tier3Max,
    30,
  );
  const tier3Max = Math.max(tier2Max, rawTier3);
  return { tier1Max, tier2Max, tier3Max };
}

function toLocalizedText(
  primary: string | LocalizedText | undefined,
  explicitEn?: string,
  fallback?: LocalizedText,
): LocalizedText {
  if (primary && typeof primary === 'object') {
    const he = String(primary.he ?? '').trim();
    const en = String(primary.en ?? '').trim();
    return {
      he: he || fallback?.he || en,
      en: en || explicitEn?.trim() || fallback?.en || he,
    };
  }
  const strPrimary = typeof primary === 'string' ? primary.trim() : '';
  const strEn = typeof explicitEn === 'string' ? explicitEn.trim() : '';
  return {
    he: strPrimary || fallback?.he || strEn,
    en: strEn || fallback?.en || strPrimary,
  };
}

function findBuiltinFallbackParam(rawId: string): MatrixParameter | undefined {
  if (BUILTIN_PARAM_MAP[rawId]) return BUILTIN_PARAM_MAP[rawId];
  const aliasPrefixes: Array<[string, string]> = [
    ['emotion-', 'ethics-'],
    ['somatic-', 'perception-'],
    ['relational-', 'behavior-'],
    ['creative-', 'ethics-'],
  ];
  for (const [from, to] of aliasPrefixes) {
    if (rawId.startsWith(from)) {
      const candidate = rawId.replace(from, to);
      if (BUILTIN_PARAM_MAP[candidate]) return BUILTIN_PARAM_MAP[candidate];
    }
  }
  return undefined;
}

export function normalizeMatrixParameter(
  raw: RawSchemaMatrixParameter,
  fallbackOrder = 1,
): MatrixParameter {
  const id = String(raw.id || '').trim();
  const builtin = findBuiltinFallbackParam(id);
  const slotId = normalizeToSlotId(raw.axisId || builtin?.axisId);
  const internalAxisId = slotIdToInternalAxis(slotId);
  const order = clampPositiveInt(raw.order ?? raw.index ?? builtin?.index, fallbackOrder);

  const title: LocalizedText =
    raw.title && typeof raw.title === 'object'
      ? toLocalizedText(raw.title, raw.titleEn, builtin?.title)
      : {
          he:
            (typeof raw.titleHe === 'string' && raw.titleHe.trim()) ||
            (typeof raw.title === 'string' && raw.title.trim()) ||
            builtin?.title.he ||
            raw.titleEn?.trim() ||
            id,
          en:
            (typeof raw.titleEn === 'string' && raw.titleEn.trim()) ||
            builtin?.title.en ||
            (typeof raw.titleHe === 'string' && raw.titleHe.trim()) ||
            (typeof raw.title === 'string' && raw.title.trim()) ||
            id,
        };

  const underDesc = toLocalizedText(
    raw.underDesc ?? raw.under,
    raw.underEn,
    builtin?.underDesc,
  );
  const flowDesc = toLocalizedText(
    raw.flowDesc ?? raw.flow,
    raw.flowEn,
    builtin?.flowDesc,
  );
  const overDesc = toLocalizedText(
    raw.overDesc ?? raw.over,
    raw.overEn,
    builtin?.overDesc,
  );
  const detailed = toLocalizedText(
    raw.detailedExplanation ?? raw.reflectionPrompt,
    raw.detailedExplanationEn,
    builtin?.reflectionPrompt,
  );

  const sourceReference =
    typeof raw.sourceReference === 'string' && raw.sourceReference.trim()
      ? raw.sourceReference.trim()
      : builtin?.sourceReference;

  return {
    id,
    axisId: internalAxisId,
    slotId,
    index: order,
    order,
    recommendedOrder:
      typeof raw.recommendedOrder === 'number' ? raw.recommendedOrder : undefined,
    originalIndex:
      typeof raw.originalIndex === 'number' ? raw.originalIndex : undefined,
    tier: builtin?.tier,
    title,
    underDesc,
    flowDesc,
    overDesc,
    reflectionPrompt: detailed,
    detailedExplanation: detailed,
    sourceReference,
    notes: typeof raw.notes === 'string' ? raw.notes : undefined,
    isModified: typeof raw.isModified === 'boolean' ? raw.isModified : undefined,
    suggestedScoreId: raw.suggestedScoreId ?? builtin?.suggestedScoreId,
  };
}

function buildResolvedAxis(
  slotId: MatrixSlotId,
  rawAxis?: MatrixSetAxisConfig | null,
  fallbackParamIds?: string[],
): ResolvedMatrixAxis {
  const slotCfg = SLOT_CONFIG_BY_SLOT[slotId];
  const builtinMeta = BUILTIN_AXIS_MAP[slotCfg.internalAxisId];

  const titleHe =
    (rawAxis?.titleHe && rawAxis.titleHe.trim()) || builtinMeta.titleHe;
  const titleEn =
    (rawAxis?.titleEn && rawAxis.titleEn.trim()) || builtinMeta.titleEn;

  const shortLabelHe =
    (rawAxis?.shortLabelHe && rawAxis.shortLabelHe.trim()) ||
    (rawAxis?.titleHe && rawAxis.titleHe.trim().replace(/^ציר\s+/, '').split('(')[0].trim()) ||
    builtinMeta.shortLabelHe;

  const shortLabelEn =
    (rawAxis?.shortLabelEn && rawAxis.shortLabelEn.trim()) ||
    (rawAxis?.titleEn && rawAxis.titleEn.trim().split('(')[0].trim()) ||
    builtinMeta.shortLabelEn;

  const subtitleHe =
    (rawAxis?.descriptionHe && rawAxis.descriptionHe.trim()) ||
    (rawAxis?.description && rawAxis.description.trim()) ||
    builtinMeta.subtitleHe;

  const subtitleEn =
    (rawAxis?.descriptionEn && rawAxis.descriptionEn.trim()) ||
    builtinMeta.subtitleEn;

  const letterHe =
    (rawAxis?.letterHe && rawAxis.letterHe.trim()) || slotCfg.letterHe;
  const letterEn =
    (rawAxis?.letterEn && rawAxis.letterEn.trim()) || slotCfg.letterEn;

  let parameterIds: string[] = [];
  if (Array.isArray(rawAxis?.parameterIds) && rawAxis.parameterIds.length > 0) {
    parameterIds = rawAxis.parameterIds
      .map((id) => String(id || '').trim())
      .filter(Boolean);
  } else if (Array.isArray(rawAxis?.parameters) && rawAxis.parameters.length > 0) {
    parameterIds = rawAxis.parameters
      .map((p) => String(p?.id || '').trim())
      .filter(Boolean);
  } else if (fallbackParamIds && fallbackParamIds.length > 0) {
    parameterIds = fallbackParamIds;
  }

  return {
    slotId,
    type: slotCfg.internalAxisId,
    letterHe,
    letterEn,
    titleHe,
    titleEn,
    shortLabelHe,
    shortLabelEn,
    subtitleHe,
    subtitleEn,
    underLabelHe: builtinMeta.underLabelHe,
    underLabelEn: builtinMeta.underLabelEn,
    flowLabelHe: builtinMeta.flowLabelHe,
    flowLabelEn: builtinMeta.flowLabelEn,
    overLabelHe: builtinMeta.overLabelHe,
    overLabelEn: builtinMeta.overLabelEn,
    accentColor: slotCfg.accentColor,
    borderColor: slotCfg.borderColor,
    bgColor: slotCfg.bgColor,
    badgeColor: slotCfg.badgeColor,
    slotColor: slotCfg.slotColor,
    guideTopicId: slotCfg.guideTopicId,
    parameterIds,
  };
}

/**
 * Builds the built-in default ResolvedMatrixBundle directly from local seed/matrixData
 * so the app always has a complete Schema v2 state even offline or before Firestore loads.
 */
export function buildBuiltinMatrixBundle(): ResolvedMatrixBundle {
  const unifiedPool: Record<string, MatrixParameter> = {};
  const idsBySlot: Record<MatrixSlotId, string[]> = {
    mechanics: [],
    somatic: [],
    relational: [],
    creative: [],
  };

  MATRIX_PARAMETERS.forEach((param) => {
    const slotId = internalAxisToSlotId(param.axisId);
    const enriched: MatrixParameter = {
      ...param,
      slotId,
      order: param.index,
      detailedExplanation: param.reflectionPrompt,
    };
    unifiedPool[param.id] = enriched;
    idsBySlot[slotId].push(param.id);
  });

  const axes: ResolvedMatrixAxis[] = FIXED_SLOT_ORDER.map((slotId) =>
    buildResolvedAxis(slotId, null, idsBySlot[slotId]),
  );

  const defaultSet: ResolvedMatrixSet = {
    id: DEFAULT_MATRIX_SET_ID,
    nameHe: 'מטריצת Contact Ways הקלאסית (ברירת מחדל)',
    nameEn: 'Contact Ways Classic Matrix (Default)',
    descriptionHe:
      'סט 4 הצירים הקלאסי עם 120 מושגי קונטקט אימפרוביזציה — מכניקה, תפיסה, התפתחות ואתיקה.',
    descriptionEn:
      'The classic 4-axis Contact Improvisation matrix with 120 concepts across Mechanics, Perception, Learning, and Ethics.',
    isSystemDefault: true,
    isDefault: true,
    thresholds: { tier1Max: 10, tier2Max: 20, tier3Max: 30 },
    axes,
  };

  return {
    schemaVersion: 2,
    versionNumber: 1,
    summary: 'Built-in Contact Ways Matrix (120 concepts)',
    defaultSetId: DEFAULT_MATRIX_SET_ID,
    sets: [defaultSet],
    unifiedPool,
    unifiedList: Object.values(unifiedPool),
    source: 'builtin',
  };
}

/**
 * Resolves a raw Firestore `matrices/eye_on_ci` document or exported JSON
 * (`eye-on-ci-all-sets-*.json`) into a unified Schema v2 ResolvedMatrixBundle.
 * Automatically handles Schema v1 backward compatibility when `bundle.sets` is absent or empty.
 */
export function resolveMatrixBundle(
  rawBundle: MatrixDataBundle | null | undefined,
  source: 'firestore' | 'json_file' = 'firestore',
): ResolvedMatrixBundle {
  const builtin = buildBuiltinMatrixBundle();
  if (!rawBundle || typeof rawBundle !== 'object') {
    return builtin;
  }

  // 1. Build unified parameter pool dictionary by canonical id
  // Start with built-in parameters so historical IDs always resolve cleanly
  const unifiedPool: Record<string, MatrixParameter> = { ...builtin.unifiedPool };

  const rawPoolList: RawSchemaMatrixParameter[] = [
    ...(Array.isArray(rawBundle.parameters) ? rawBundle.parameters : []),
    ...(Array.isArray(rawBundle.unifiedParameters) ? rawBundle.unifiedParameters : []),
  ];

  rawPoolList.forEach((rawParam, idx) => {
    if (!rawParam || typeof rawParam !== 'object' || !rawParam.id) return;
    const normalized = normalizeMatrixParameter(rawParam, idx + 1);
    unifiedPool[normalized.id] = normalized;
  });

  // Also absorb any inline axis.parameters present in JSON exports
  const collectInlineAxisParams = (axes?: MatrixSetAxisConfig[]) => {
    if (!Array.isArray(axes)) return;
    axes.forEach((ax) => {
      if (!Array.isArray(ax?.parameters)) return;
      ax.parameters.forEach((rawParam, idx) => {
        if (!rawParam || typeof rawParam !== 'object' || !rawParam.id) return;
        if (!unifiedPool[rawParam.id]) {
          unifiedPool[rawParam.id] = normalizeMatrixParameter(
            { ...rawParam, axisId: rawParam.axisId || ax.id },
            idx + 1,
          );
        }
      });
    });
  };

  if (Array.isArray(rawBundle.sets)) {
    rawBundle.sets.forEach((s) => collectInlineAxisParams(s?.axes));
  }
  collectInlineAxisParams(rawBundle.axes);

  // Helper to group unified pool params by slot when v1 or missing parameterIds
  const poolIdsBySlot: Record<MatrixSlotId, string[]> = {
    mechanics: [],
    somatic: [],
    relational: [],
    creative: [],
  };
  const primaryPoolSource =
    rawPoolList.length > 0
      ? rawPoolList
          .filter((p) => p && p.id)
          .map((p, idx) => normalizeMatrixParameter(p, idx + 1))
      : Object.values(builtin.unifiedPool);

  primaryPoolSource
    .sort((a, b) => (a.order ?? a.index) - (b.order ?? b.index))
    .forEach((p) => {
      const slot = p.slotId || internalAxisToSlotId(p.axisId);
      if (!poolIdsBySlot[slot].includes(p.id)) {
        poolIdsBySlot[slot].push(p.id);
      }
    });

  // 2. Resolve sets (Schema v2) or synthesize single default set (Schema v1 backward compat)
  const hasV2Sets = Array.isArray(rawBundle.sets) && rawBundle.sets.length > 0;
  const resolvedSets: ResolvedMatrixSet[] = [];

  if (hasV2Sets && rawBundle.sets) {
    const rawDefaultId =
      typeof rawBundle.defaultSetId === 'string' && rawBundle.defaultSetId.trim()
        ? rawBundle.defaultSetId.trim()
        : rawBundle.sets.find((s) => s.isDefault || s.isSystemDefault)?.id ||
          DEFAULT_MATRIX_SET_ID;

    rawBundle.sets.forEach((rawSet) => {
      if (!rawSet || typeof rawSet !== 'object' || !rawSet.id) return;
      const thresholds = resolveSetThresholds(rawSet, rawBundle);
      const axisBySlot = new Map<MatrixSlotId, MatrixSetAxisConfig>();
      if (Array.isArray(rawSet.axes)) {
        rawSet.axes.forEach((ax) => {
          if (!ax) return;
          axisBySlot.set(normalizeToSlotId(ax.id), ax);
        });
      }

      const axes: ResolvedMatrixAxis[] = FIXED_SLOT_ORDER.map((slotId) =>
        buildResolvedAxis(slotId, axisBySlot.get(slotId), poolIdsBySlot[slotId]),
      );

      resolvedSets.push({
        id: String(rawSet.id).trim(),
        nameHe: (rawSet.nameHe || rawSet.nameEn || rawSet.id).trim(),
        nameEn: (rawSet.nameEn || rawSet.nameHe || rawSet.id).trim(),
        descriptionHe: (rawSet.descriptionHe || rawSet.descriptionEn || '').trim(),
        descriptionEn: (rawSet.descriptionEn || rawSet.descriptionHe || '').trim(),
        isSystemDefault: Boolean(rawSet.isSystemDefault),
        isDefault: Boolean(rawSet.isDefault || rawSet.id === rawDefaultId),
        thresholds,
        axes,
      });
    });
  }

  // Schema v1 backward compatibility fallback (or empty sets array)
  if (resolvedSets.length === 0) {
    const thresholds = resolveSetThresholds(null, rawBundle);
    const v1AxisBySlot = new Map<MatrixSlotId, MatrixSetAxisConfig>();
    if (Array.isArray(rawBundle.axes)) {
      rawBundle.axes.forEach((ax) => {
        if (!ax) return;
        v1AxisBySlot.set(normalizeToSlotId(ax.id), ax);
      });
    }

    const axes: ResolvedMatrixAxis[] = FIXED_SLOT_ORDER.map((slotId) =>
      buildResolvedAxis(slotId, v1AxisBySlot.get(slotId), poolIdsBySlot[slotId]),
    );

    resolvedSets.push({
      id: DEFAULT_MATRIX_SET_ID,
      nameHe: 'מטריצת Contact Ways (ברירת מחדל)',
      nameEn: 'Contact Ways Matrix (Default)',
      descriptionHe:
        rawBundle.summary?.trim() ||
        'סט ברירת המחדל שהופק אוטומטית מהמטריצה האחודה (תאימות v1).',
      descriptionEn:
        rawBundle.summary?.trim() ||
        'Default matrix set automatically constructed from unified data (v1 compatibility).',
      isSystemDefault: true,
      isDefault: true,
      thresholds,
      axes,
    });
  }

  const candidateDefaultId =
    (typeof rawBundle.defaultSetId === 'string' && rawBundle.defaultSetId.trim()) ||
    resolvedSets.find((s) => s.isDefault || s.isSystemDefault)?.id ||
    resolvedSets[0].id;

  const defaultSetId = resolvedSets.some((s) => s.id === candidateDefaultId)
    ? candidateDefaultId
    : resolvedSets[0].id;

  // Ensure isDefault reflects the resolved defaultSetId
  resolvedSets.forEach((s) => {
    s.isDefault = s.id === defaultSetId;
  });

  return {
    schemaVersion: hasV2Sets ? 2 : 1,
    versionNumber:
      typeof rawBundle.versionNumber === 'number' && Number.isFinite(rawBundle.versionNumber)
        ? rawBundle.versionNumber
        : 1,
    summary: typeof rawBundle.summary === 'string' ? rawBundle.summary : '',
    defaultSetId,
    sets: resolvedSets,
    unifiedPool,
    unifiedList: Object.values(unifiedPool),
    source,
  };
}

/**
 * Projects an active MatrixSet against the unified parameter pool,
 * assigning each parameter its projected `axisId`, `slotId`, 1-based `order`,
 * and `tierLevel` (1=Intro, 2=Expansion, 3=Research) according to the active set's thresholds.
 */
export function projectSetParameters(
  activeSet: ResolvedMatrixSet,
  unifiedPool: Record<string, MatrixParameter>,
): {
  all: MatrixParameter[];
  byAxis: Record<ReflectionAxisId, MatrixParameter[]>;
  bySlot: Record<MatrixSlotId, MatrixParameter[]>;
  byId: Record<string, MatrixParameter>;
} {
  const all: MatrixParameter[] = [];
  const byAxis: Record<ReflectionAxisId, MatrixParameter[]> = {
    mechanics: [],
    perception: [],
    behavior: [],
    ethics: [],
  };
  const bySlot: Record<MatrixSlotId, MatrixParameter[]> = {
    mechanics: [],
    somatic: [],
    relational: [],
    creative: [],
  };
  const byId: Record<string, MatrixParameter> = {};

  activeSet.axes.forEach((axis) => {
    const internalAxisId = axis.type;
    const slotId = axis.slotId;

    axis.parameterIds.forEach((paramId, idx) => {
      const base = unifiedPool[paramId] ?? findBuiltinFallbackParam(paramId);
      if (!base) return;
      const order = idx + 1;
      const { tierLevel, tier } = getTierForOrder(order, activeSet.thresholds);

      const projected: MatrixParameter = {
        ...base,
        axisId: internalAxisId,
        slotId,
        index: order,
        order,
        tierLevel,
        tier,
      };

      all.push(projected);
      byAxis[internalAxisId].push(projected);
      bySlot[slotId].push(projected);
      byId[projected.id] = projected;
    });
  });

  return { all, byAxis, bySlot, byId };
}

/**
 * Selects the active set according to precedence:
 * 1) userSelectedSetId if present in bundle.sets
 * 2) bundle.defaultSetId
 * 3) bundle.sets[0]
 * Also reports whether a previously chosen set disappeared so UI can show a gentle Toast.
 */
export function selectActiveSet(
  bundle: ResolvedMatrixBundle,
  userSelectedSetId?: string | null,
): {
  activeSet: ResolvedMatrixSet;
  didFallbackFromMissingSelection: boolean;
  missingSetId: string | null;
} {
  const trimmedSelected =
    typeof userSelectedSetId === 'string' && userSelectedSetId.trim()
      ? userSelectedSetId.trim()
      : null;

  if (trimmedSelected) {
    const matched = bundle.sets.find((s) => s.id === trimmedSelected);
    if (matched) {
      return {
        activeSet: matched,
        didFallbackFromMissingSelection: false,
        missingSetId: null,
      };
    }
  }

  const defaultMatch =
    bundle.sets.find((s) => s.id === bundle.defaultSetId) ?? bundle.sets[0];

  return {
    activeSet: defaultMatch,
    didFallbackFromMissingSelection: Boolean(
      trimmedSelected && bundle.source !== 'builtin',
    ),
    missingSetId:
      trimmedSelected && bundle.source !== 'builtin' ? trimmedSelected : null,
  };
}

/**
 * Resolves a parameter by id, preferring the active set projection first,
 * then falling back to the unified pool (so historical records whose parameters
 * are not in the active set always remain readable), and finally built-in aliases.
 */
export function lookupUnifiedParameter(
  paramId: string,
  projectedById: Record<string, MatrixParameter>,
  unifiedPool: Record<string, MatrixParameter>,
): MatrixParameter | undefined {
  if (!paramId) return undefined;
  if (projectedById[paramId]) return projectedById[paramId];
  if (unifiedPool[paramId]) return unifiedPool[paramId];
  const fallback = findBuiltinFallbackParam(paramId);
  if (fallback) {
    return projectedById[fallback.id] ?? unifiedPool[fallback.id] ?? fallback;
  }
  return undefined;
}
