import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Home,
  Play,
  Plus,
  RotateCcw,
  Save,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useActiveMatrixSet, useContactWays } from '../context/ContactWaysContext';
import {
  DEFAULT_AXIS_BALANCES,
  getSoftBalanceLabel,
} from '../data/seedData';
import {
  GUIDED_SCORES,
  getAxisPoleFeedback,
} from '../data/matrixData';
import {
  AxisBalances,
  AxisRegulationState,
  FlaggedParameter,
  MatrixConceptTier,
  MatrixParameter,
  MatrixSetThresholds,
  ReflectionAxisId,
  ResolvedMatrixAxis,
} from '../types/contactWays';
import { SomaticRadarChart } from '../components/SomaticRadarChart';
import { MinimalDisclosureBox } from '../components/MinimalDisclosureBox';
import { MiniAxesMapLogo } from '../components/BrandLogo';
import { InfoBubbleButton } from '../components/InfoBubbleButton';
import { getNextSuggestionForNode } from '../utils/graphResolver';
import { EcosystemNodeRef, GraphEdge } from '../types/graphLayer';

type ReflectionSectionKey = ReflectionAxisId | 'session_insights';

interface TierQuotas {
  intro: number;
  expansion: number;
  research: number;
}

const DEFAULT_VISIBLE_INTRO_MAX = 3;
const REFLECTION_DRAFT_KEY = 'eye_on_ci_reflection_draft_v1';

function thresholdsToQuotas(thresholds: MatrixSetThresholds): TierQuotas {
  const intro = Math.min(DEFAULT_VISIBLE_INTRO_MAX, Math.max(1, thresholds.tier1Max));
  const expansionEnd = Math.max(
    intro,
    thresholds.tier2Max > intro ? thresholds.tier2Max : Math.min(8, thresholds.tier3Max),
  );
  const expansion = Math.max(0, expansionEnd - intro);
  const research = Math.max(0, thresholds.tier3Max - expansionEnd);
  return { intro, expansion, research };
}

const AXIS_ORDER: ReflectionAxisId[] = [
  'mechanics',
  'perception',
  'behavior',
  'ethics',
];

const CONTACT_POINT_OPTIONS = [
  { he: 'אגן ומרכז', en: 'Pelvis & Center' },
  { he: 'גב אל גב', en: 'Back-to-Back' },
  { he: 'שכמות וכתפיים', en: 'Shoulders & Scapulae' },
  { he: 'צלעות', en: 'Ribs' },
  { he: 'כפות ידיים', en: 'Hands' },
  { he: 'אמות הידיים', en: 'Forearms' },
  { he: 'ראש אל כתף', en: 'Head to Shoulder' },
  { he: 'ירכיים', en: 'Thighs' },
  { he: 'משטח הרצפה', en: 'Floor Surface' },
  { he: 'כפות רגליים', en: 'Soles of Feet' },
];

const QUICK_FOCUS_WORDS: Array<{ id: string; he: string; en: string }> = [
  { id: 'yielding', he: 'הרפיה למשקל', en: 'Yielding to Weight' },
  { id: 'flow', he: 'זרימה', en: 'Flow' },
  { id: 'breath', he: 'נשימה', en: 'Breath' },
  { id: 'touch_listening', he: 'קשב למגע', en: 'Touch Listening' },
  { id: 'grounding', he: 'קרקוע', en: 'Grounding' },
  { id: 'slowing', he: 'האטה', en: 'Slowing Down' },
  { id: 'curiosity', he: 'סקרנות', en: 'Curiosity' },
  { id: 'clarity', he: 'גבול בהיר', en: 'Clear Boundary' },
  { id: 'playfulness', he: 'משחקיות', en: 'Playfulness' },
  { id: 'balance', he: 'שיווי משקל', en: 'Balance' },
  { id: 'holding', he: 'החזקה', en: 'Holding' },
  { id: 'ease', he: 'קלילות', en: 'Ease' },
];

function sliderValueToState(val: number): AxisRegulationState {
  if (val <= -1) return 'under';
  if (val >= 1) return 'over';
  return 'flow';
}

export const NewReflectionView: React.FC = () => {
  const {
    saveNewRecord,
    personalJourney,
    reflectionModePreset,
    setReflectionModePreset,
    openScoreTimer,
    openGuideTopic,
    setActiveTab,
    curatedParamNotes,
    language,
    tr,
  } = useContactWays();

  const {
    activeSet,
    activeAxes,
    projectedParameters,
    projectedParametersByAxis,
    getParameterById,
    getAxisTitle,
    getAxisShortLabel,
    pickText,
  } = useActiveMatrixSet();

  const isHe = language === 'he';

  const pillarOptions = useMemo(
    () =>
      activeAxes.map((ax) => ({
        axisId: ax.type,
        he: ax.shortLabelHe,
        en: ax.shortLabelEn,
        label: pickText(ax.shortLabel),
        color: ax.slotColor,
        bgColor: ax.bgColor,
        borderColor: ax.borderColor,
      })),
    [activeAxes, pickText],
  );

  const [mode, setMode] = useState<'quick' | 'deep'>(reflectionModePreset);
  useEffect(() => {
    setMode(reflectionModePreset);
  }, [reflectionModePreset]);

  const handleModeSwitch = (nextMode: 'quick' | 'deep') => {
    setMode(nextMode);
    setReflectionModePreset(nextMode);
  };

  // Display ONE axis at a time in Reflection view
  const [activeAxisId, setActiveAxisId] = useState<ReflectionAxisId>('mechanics');
  const [openSection, setOpenSection] = useState<ReflectionSectionKey | null>('mechanics');
  // Button with small logo of the axes map toggles the 4-Axis Presence Map
  const [isAxesMapOpen, setIsAxesMapOpen] = useState(false);

  const [touchedAxes, setTouchedAxes] = useState<Record<ReflectionAxisId, boolean>>({
    mechanics: false,
    perception: false,
    behavior: false,
    ethics: false,
  });

  // Tier quotas derived dynamically from activeSet.thresholds (tier1Max / tier2Max / tier3Max)
  const defaultSetQuotas = useMemo(
    () => thresholdsToQuotas(activeSet.thresholds),
    [activeSet.thresholds],
  );
  const [tierQuotas, setTierQuotas] = useState<TierQuotas>(defaultSetQuotas);
  const [isEditingQuotas, setIsEditingQuotas] = useState(false);

  // Automatically sync tier quotas whenever user switches active matrix set
  useEffect(() => {
    setTierQuotas(defaultSetQuotas);
  }, [activeSet.id, defaultSetQuotas]);

  // Each of the 3 detail levels per axis opens on request ("פתח לפי בקשה")
  const [openTiersByAxis, setOpenTiersByAxis] = useState<
    Record<ReflectionAxisId, Record<MatrixConceptTier, boolean>>
  >({
    mechanics: { intro: false, expansion: false, research: false },
    perception: { intro: false, expansion: false, research: false },
    behavior: { intro: false, expansion: false, research: false },
    ethics: { intro: false, expansion: false, research: false },
  });

  // Progressive disclosure for extra tiers: 0 = Intro only, 1 = +Expansion, 2 = +Research
  const [extraTierRevealByAxis, setExtraTierRevealByAxis] = useState<
    Record<ReflectionAxisId, 0 | 1 | 2>
  >({
    mechanics: 0,
    perception: 0,
    behavior: 0,
    ethics: 0,
  });

  // Parameter-level focus (1 parameter crisp at a time, others softly blurred) & extended details
  const [focusedParamId, setFocusedParamId] = useState<string | null>(null);
  const [expandedParamId, setExpandedParamId] = useState<string | null>(null);
  const [axisSearchByAxis, setAxisSearchByAxis] = useState<Record<ReflectionAxisId, string>>({
    mechanics: '',
    perception: '',
    behavior: '',
    ethics: '',
  });
  const [showAxisSearch, setShowAxisSearch] = useState(false);

  const [title, setTitle] = useState('');
  const [partner, setPartner] = useState('');
  const [jamName, setJamName] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [pillarCategory, setPillarCategory] = useState(
    pillarOptions[0]?.label || tr(pillarOptions[0].he, pillarOptions[0].en),
  );
  const [contactPoints, setContactPoints] = useState<string[]>([
    tr('אגן ומרכז', 'Pelvis & Center'),
    tr('גב אל גב', 'Back-to-Back'),
  ]);

  useEffect(() => {
    setPillarCategory((prev) => {
      const matched = pillarOptions.find(
        (opt) => opt.label === prev || opt.he === prev || opt.en === prev,
      );
      if (!matched) return pillarOptions[0]?.label || '';
      return matched.label;
    });
    setContactPoints((prev) =>
      prev.map((item) => {
        const matched = CONTACT_POINT_OPTIONS.find(
          (cp) => cp.he === item || cp.en === item || tr(cp.he, cp.en) === item,
        );
        if (!matched) return item;
        return tr(matched.he, matched.en);
      }),
    );
  }, [language, pillarOptions, tr]);

  const [axisBalances, setAxisBalances] = useState<AxisBalances>({ ...DEFAULT_AXIS_BALANCES });
  const [flaggedMap, setFlaggedMap] = useState<Record<string, AxisRegulationState>>({});
  // Individual slider value (-5..+5) for EVERY parameter
  const [paramSliderValues, setParamSliderValues] = useState<Record<string, number>>({});

  const [reflectionNotes, setReflectionNotes] = useState('');
  const [keyTakeaway, setKeyTakeaway] = useState('');
  const [quickSelectedWords, setQuickSelectedWords] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const [savedNextSuggestion, setSavedNextSuggestion] = useState<GraphEdge | null>(null);

  const toggleQuickFocusWord = (wordId: string) => {
    setQuickSelectedWords((prev) => {
      if (prev.includes(wordId)) {
        return prev.filter((id) => id !== wordId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), wordId];
      }
      return [...prev, wordId];
    });
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(REFLECTION_DRAFT_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        notes?: unknown;
        takeaway?: unknown;
        quickWords?: unknown;
      };
      if (parsed && typeof parsed === 'object') {
        if (typeof parsed.notes === 'string' && parsed.notes) {
          setReflectionNotes((prev) => (prev ? prev : (parsed.notes as string)));
        }
        if (typeof parsed.takeaway === 'string' && parsed.takeaway) {
          setKeyTakeaway((prev) => (prev ? prev : (parsed.takeaway as string)));
        }
        if (Array.isArray(parsed.quickWords)) {
          const validIds = parsed.quickWords
            .filter((item): item is string => typeof item === 'string')
            .slice(0, 3);
          if (validIds.length > 0) {
            setQuickSelectedWords((prev) => (prev.length > 0 ? prev : validIds));
          }
        }
      }
    } catch {
      // Ignore malformed draft JSON or storage access errors
    }
  }, []);

  useEffect(() => {
    if (!reflectionNotes && !keyTakeaway && quickSelectedWords.length === 0) return;
    try {
      localStorage.setItem(
        REFLECTION_DRAFT_KEY,
        JSON.stringify({
          notes: reflectionNotes,
          takeaway: keyTakeaway,
          quickWords: quickSelectedWords,
        }),
      );
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [reflectionNotes, keyTakeaway, quickSelectedWords]);

  const maxAxisParamCount = useMemo(() => {
    const maxLen = Math.max(
      activeSet.thresholds.tier3Max,
      ...activeAxes.map((ax) => (projectedParametersByAxis[ax.type] || []).length),
    );
    return Math.max(3, maxLen);
  }, [activeAxes, activeSet.thresholds.tier3Max, projectedParametersByAxis]);

  const updateTierQuotas = (nextIntro: number, nextExpansion: number) => {
    const safeIntro = Math.max(1, Math.min(Math.max(1, maxAxisParamCount - 2), Math.round(nextIntro)));
    const safeExpansion = Math.max(
      0,
      Math.min(Math.max(0, maxAxisParamCount - safeIntro - 1), Math.round(nextExpansion)),
    );
    const safeResearch = Math.max(0, maxAxisParamCount - safeIntro - safeExpansion);
    setTierQuotas({
      intro: safeIntro,
      expansion: safeExpansion,
      research: safeResearch,
    });
  };

  const resetTierQuotas = () => {
    setTierQuotas(defaultSetQuotas);
  };

  const focusParameter = (paramId: string, shouldScroll = false) => {
    setFocusedParamId(paramId);
    setExpandedParamId((prev) => (prev && prev !== paramId ? null : prev));
    if (shouldScroll) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`param-card-${paramId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  };

  const toggleTierOpen = (
    axisId: ReflectionAxisId,
    tier: MatrixConceptTier,
    firstParamId?: string,
  ) => {
    const willOpen = !openTiersByAxis[axisId]?.[tier];
    setOpenTiersByAxis((prev) => ({
      ...prev,
      [axisId]: {
        ...prev[axisId],
        [tier]: willOpen,
      },
    }));
    if (willOpen && firstParamId) {
      setFocusedParamId(firstParamId);
      setExpandedParamId(null);
    } else if (!willOpen) {
      setFocusedParamId(null);
      setExpandedParamId(null);
    }
  };

  const advanceToNextTier = (
    axisId: ReflectionAxisId,
    currentTier: MatrixConceptTier,
    nextTier: MatrixConceptTier,
    nextFirstParamId: string,
  ) => {
    setExtraTierRevealByAxis((prev) => ({
      ...prev,
      [axisId]:
        nextTier === 'research'
          ? 2
          : Math.max(prev[axisId] ?? 0, 1) as 0 | 1 | 2,
    }));
    setOpenTiersByAxis((prev) => ({
      ...prev,
      [axisId]: {
        ...prev[axisId],
        [currentTier]: false,
        [nextTier]: true,
      },
    }));
    focusParameter(nextFirstParamId, true);
  };

  const handleRevealMoreTier = (
    axisId: ReflectionAxisId,
    nextTier: MatrixConceptTier,
    firstParamId?: string,
  ) => {
    setExtraTierRevealByAxis((prev) => ({
      ...prev,
      [axisId]:
        nextTier === 'research'
          ? 2
          : (Math.max(prev[axisId] ?? 0, 1) as 0 | 1 | 2),
    }));
    setOpenTiersByAxis((prev) => ({
      ...prev,
      [axisId]: {
        intro: false,
        expansion: nextTier === 'expansion',
        research: nextTier === 'research',
      },
    }));
    if (firstParamId) {
      focusParameter(firstParamId, true);
    }
  };

  const handleCollapseExtraTiers = (axisId: ReflectionAxisId) => {
    setExtraTierRevealByAxis((prev) => ({
      ...prev,
      [axisId]: 0,
    }));
    setOpenTiersByAxis((prev) => ({
      ...prev,
      [axisId]: {
        ...prev[axisId],
        expansion: false,
        research: false,
      },
    }));
    setFocusedParamId(null);
    setExpandedParamId(null);
  };

  const toggleSection = (key: ReflectionSectionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
    setFocusedParamId(null);
    setExpandedParamId(null);
    setShowAxisSearch(false);
  };

  const updateBalance = (axisId: ReflectionAxisId, val: number) => {
    setAxisBalances((prev) => ({
      ...prev,
      [axisId]: Math.max(-5, Math.min(5, val)),
    }));
    setTouchedAxes((prev) => ({ ...prev, [axisId]: true }));
  };

  const toggleContactPoint = (label: string) => {
    setContactPoints((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const updateParameterSlider = (
    paramId: string,
    axisId: ReflectionAxisId,
    rawVal: number,
  ) => {
    const clamped = Math.max(-5, Math.min(5, rawVal));
    const derivedState = sliderValueToState(clamped);

    setParamSliderValues((prev) => {
      const nextValues = { ...prev, [paramId]: clamped };
      // Sync axis balance gently to the average of touched parameters in this axis
      const axisParams = projectedParametersByAxis[axisId] || [];
      const touchedInAxis = axisParams
        .map((p) => nextValues[p.id])
        .filter((v): v is number => typeof v === 'number');
      if (touchedInAxis.length > 0) {
        const avg =
          touchedInAxis.reduce((acc, item) => acc + item, 0) / touchedInAxis.length;
        const roundedAvg = Math.round(avg * 2) / 2;
        setAxisBalances((prevBal) => ({
          ...prevBal,
          [axisId]: Math.max(-5, Math.min(5, roundedAvg)),
        }));
      }
      return nextValues;
    });

    setFlaggedMap((prev) => ({
      ...prev,
      [paramId]: derivedState,
    }));
    setTouchedAxes((prev) => ({ ...prev, [axisId]: true }));
    setFocusedParamId(paramId);
  };

  const resetParameterSlider = (paramId: string) => {
    setParamSliderValues((prev) => {
      const next = { ...prev };
      delete next[paramId];
      return next;
    });
    setFlaggedMap((prev) => {
      const next = { ...prev };
      delete next[paramId];
      return next;
    });
  };

  const toggleFlagParameter = (
    paramId: string,
    axisId: ReflectionAxisId,
    state: AxisRegulationState,
  ) => {
    const targetSliderVal = state === 'under' ? -3 : state === 'over' ? 3 : 0;
    if (flaggedMap[paramId] === state) {
      resetParameterSlider(paramId);
    } else {
      updateParameterSlider(paramId, axisId, targetSliderVal);
    }
  };

  const flaggedList: FlaggedParameter[] = useMemo(
    () =>
      Object.entries(flaggedMap).map(([paramId, state]) => ({
        paramId,
        state,
        value: paramSliderValues[paramId],
      })),
    [flaggedMap, paramSliderValues],
  );

  const selectAxis = (axisId: ReflectionAxisId) => {
    if (activeAxisId === axisId && openSection === axisId) {
      setOpenSection(null);
    } else {
      setActiveAxisId(axisId);
      setOpenSection(axisId);
    }
    setFocusedParamId(null);
    setExpandedParamId(null);
    setShowAxisSearch(false);
  };

  const getNextAxisId = (current?: ReflectionSectionKey | null): ReflectionAxisId => {
    const baseAxis =
      current && AXIS_ORDER.includes(current as ReflectionAxisId)
        ? (current as ReflectionAxisId)
        : activeAxisId;
    const idx = AXIS_ORDER.indexOf(baseAxis);
    return AXIS_ORDER[(idx + 1) % AXIS_ORDER.length];
  };

  const getPrevAxisId = (): ReflectionAxisId => {
    const idx = AXIS_ORDER.indexOf(activeAxisId);
    return AXIS_ORDER[(idx - 1 + AXIS_ORDER.length) % AXIS_ORDER.length];
  };

  const handleContinueToAnotherAxis = () => {
    const nextAxis = getNextAxisId(activeAxisId);
    selectAxis(nextAxis);
  };

  const handleGoToPrevAxis = () => {
    selectAxis(getPrevAxisId());
  };

  const handleSave = async (navigateToRecords: boolean) => {
    setSaving(true);
    setSavedBanner(null);
    try {
      const quickWordLabels = quickSelectedWords
        .map((id) => QUICK_FOCUS_WORDS.find((w) => w.id === id))
        .filter((w): w is { id: string; he: string; en: string } => Boolean(w))
        .map((w) => tr(w.he, w.en));

      const effectiveTitle =
        title.trim() ||
        (quickWordLabels.length > 0 ? quickWordLabels.join(' · ') : '');

      const quickSummaryPrefix =
        quickWordLabels.length > 0
          ? `${tr('מיקוד ותחושות:', 'Focus & sensations:')} ${quickWordLabels.join(' · ')}`
          : '';

      const effectiveNotes = reflectionNotes.trim()
        ? quickSummaryPrefix && !reflectionNotes.includes(quickSummaryPrefix)
          ? `${quickSummaryPrefix}\n${reflectionNotes.trim()}`
          : reflectionNotes.trim()
        : quickSummaryPrefix;

      const saved = await saveNewRecord({
        title: effectiveTitle,
        partner,
        jamName,
        durationMinutes,
        pillarCategory,
        contactPoints,
        reflectionMode: mode,
        axisBalances,
        flaggedParameters: flaggedList,
        twoRiversState: tr('זרימה קשובה', 'Attuned Flow'),
        reflectionNotes: effectiveNotes,
        keyTakeaway,
        navigateToRecords,
      });
      try {
        localStorage.removeItem(REFLECTION_DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
      if (!navigateToRecords) {
        const nodeRef: EcosystemNodeRef =
          quickSelectedWords.includes('yielding') || quickSelectedWords.includes('balance')
            ? 'param:mechanics_weight_sharing'
            : quickSelectedWords.includes('holding') ||
                quickSelectedWords.includes('breath') ||
                quickSelectedWords.includes('ease') ||
                activeAxisId === 'perception'
              ? 'param:somatic_unwinding_effort'
              : activeAxisId === 'behavior' || activeAxisId === 'ethics'
                ? 'param:mechanics_weight_sharing'
                : 'param:mechanics_grounding';

        setSavedNextSuggestion(getNextSuggestionForNode(nodeRef));
        setSavedBanner(
          tr('הרשומה "{title}" נשמרה ביומן.', 'Saved "{title}" to your journal.', {
            title: saved.title,
          }),
        );
        setTitle('');
        setReflectionNotes('');
        setKeyTakeaway('');
        setQuickSelectedWords([]);
        setFlaggedMap({});
        setParamSliderValues({});
        setOpenSection(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const introTotal = tierQuotas.intro;
  const expansionTotal = tierQuotas.intro + tierQuotas.expansion;
  const researchTotal = Math.max(expansionTotal, tierQuotas.intro + tierQuotas.expansion + tierQuotas.research);
  const isAxisOpen = AXIS_ORDER.includes(openSection as ReflectionAxisId);
  const isSessionInsightsOpen = openSection === 'session_insights';
  const isAnySectionOpen = openSection !== null;
  const activeAxisMeta =
    activeAxes.find((a) => a.type === activeAxisId) || activeAxes[0];
  const totalActiveConcepts = projectedParameters.length;
  const dimmedBlurClass = isAnySectionOpen
    ? 'ci-bg-dim-blur'
    : 'transition-all duration-300';

  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-24">
      {/* Breathable Header (Title + Info icon + Quick/Deep tabs + Deep-mode tools) */}
      <section
        className={`flex flex-wrap items-center justify-between gap-3 border-b border-[#3B6978]/10 bg-transparent px-1 pb-3.5 pt-2 sm:px-2 ${
          mode === 'deep' ? dimmedBlurClass : ''
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="font-display truncate text-xl font-bold text-[#264653] sm:text-2xl">
            {mode === 'quick'
              ? tr('תיעוד רגע מהיר · 60 שניות', 'Quick Moment Log · 60s')
              : tr(
                  'תיעוד וחקירת 4 הצירים ({count} מושגים)',
                  '4-Axis Session Reflection ({count} Concepts)',
                  { count: totalActiveConcepts },
                )}
          </h1>
          <InfoBubbleButton
            size="md"
            align="start"
            title={tr(
              'תיעוד וחקירת 4 הצירים ({count} מושגים)',
              '4-Axis Session Reflection',
              { count: totalActiveConcepts },
            )}
            description={tr(
              'דף זה מאפשר לתעד מפגש קונטקט במהירות (60 שניות מהסטודיו) או להעמיק דרך 4 הצירים של הסט הפעיל ({setName}) על סקאלה תלת-קוטבית (Under ↔ Flow ↔ Over).',
              'Log a quick 60-second moment from the studio or dive deep across the 4 axes of your active set ({setName}) on a tri-polar scale (Under ↔ Flow ↔ Over).',
              { setName: pickText(activeSet.name) },
            )}
            prompt={tr(
              'אין צורך למלא הכל — תעד רק את מה שנגע בך במפגש.',
              'No need to fill everything — capture only what resonated today.',
            )}
            onOpenFullGuide={() => openGuideTopic('GUIDE_TRACKING_TYPES')}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Clean Text-Only Quick / Deep Mode Tabs with Ochre Active Underline */}
          <div className="flex items-center gap-4 border-b border-[#3B6978]/10">
            <button
              type="button"
              onClick={() => handleModeSwitch('quick')}
              className={`-mb-px border-b-2 px-1 pb-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'quick'
                  ? 'border-[#D8A458] text-[#264653]'
                  : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
              }`}
            >
              {tr('מהיר (60 שנ׳)', 'Quick (60s)')}
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('deep')}
              className={`-mb-px border-b-2 px-1 pb-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'deep'
                  ? 'border-[#D8A458] text-[#264653]'
                  : 'border-transparent text-[#5C6B70] hover:text-[#264653]'
              }`}
            >
              {tr('עומק ({count})', 'Deep ({count})', { count: totalActiveConcepts })}
            </button>
          </div>

          {mode === 'deep' && (
            <>
              {/* Button with small logo of the Axes Map */}
              <button
                type="button"
                onClick={() => setIsAxesMapOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isAxesMapOpen
                    ? 'border-[#3B6978] bg-[#3B6978] text-white'
                    : 'border-[#3B6978]/20 bg-[#3B6978]/[0.06] text-[#3B6978] hover:bg-[#3B6978]/12'
                }`}
              >
                <MiniAxesMapLogo className="h-4 w-4 shrink-0" />
                <span>{tr('מפת 4 הצירים', '4-Axes Map')}</span>
              </button>

              <button
                type="button"
                onClick={() => openScoreTimer('clinic_1on1', personalJourney.hereAndNowTone)}
                className="inline-flex items-center gap-1 rounded-full bg-[#3B6978] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap transition-colors"
              >
                <Clock className="h-3.5 w-3.5" />
                <span>{tr('טיימר 20 דק׳', '20m Clinic')}</span>
              </button>
            </>
          )}
        </div>
      </section>

      {savedBanner && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#3B6978]/25 bg-[#3B6978]/[0.06] px-4 py-3 text-xs font-medium text-[#264653]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3B6978]" />
              <span>{savedBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSavedBanner(null);
                setSavedNextSuggestion(null);
              }}
              className="text-[#3B6978] hover:text-[#264653]"
              aria-label={tr('סגור', 'Dismiss')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {savedNextSuggestion && (
            <aside
              aria-label={tr('הצעד הבא האפשרי', 'Possible next step')}
              className="rounded-2xl border border-[#3B6978]/12 bg-white/80 px-4 py-3"
            >
              <div className="text-[11px] font-semibold text-[#9E6F2B]">
                {tr('הצעד הבא האפשרי', 'Possible next step')}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#264653]">
                {tr(savedNextSuggestion.labelHe, savedNextSuggestion.labelEn)}
              </p>
            </aside>
          )}
        </div>
      )}

      {/* =====================================================================
          QUICK MODE: "60 Seconds from the Studio" — Accessible 3-Step Flow
         ===================================================================== */}
      {mode === 'quick' ? (
        <div className="space-y-6 pt-1">
          {/* Step 1: Pick 1–3 sensation / focus words */}
          <section className="space-y-3 rounded-3xl border border-[#3B6978]/15 bg-white/80 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#9E6F2B]">
                  {tr('צעד 1 מתוך 3', 'Step 1 of 3')}
                </span>
                <h2 className="font-display text-lg font-bold text-[#264653]">
                  {tr('מה בלט ברגע הזה? (בחירת 1–3 מילים)', 'What stood out right now? (Pick 1–3 words)')}
                </h2>
              </div>
              <span className="font-mono-tabular shrink-0 rounded-full border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-1 text-xs font-semibold text-[#3B6978]">
                {quickSelectedWords.length}/3
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {QUICK_FOCUS_WORDS.map((word) => {
                const selected = quickSelectedWords.includes(word.id);
                return (
                  <button
                    key={word.id}
                    type="button"
                    onClick={() => toggleQuickFocusWord(word.id)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition-all active:scale-[0.98] ${
                      selected
                        ? 'border-[#3B6978] bg-[#3B6978] text-white shadow-xs shadow-[#3B6978]/20'
                        : 'border-[#3B6978]/15 bg-[#FCFBF8] text-[#264653] hover:border-[#3B6978]/35 hover:bg-[#3B6978]/[0.06]'
                    }`}
                  >
                    {tr(word.he, word.en)}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: One sentence field (voice-dictation friendly) */}
          <section className="space-y-3 rounded-3xl border border-[#3B6978]/15 bg-white/80 p-5 sm:p-6">
            <div className="space-y-0.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#9E6F2B]">
                {tr('צעד 2 מתוך 3', 'Step 2 of 3')}
              </span>
              <label
                htmlFor="quick-key-takeaway"
                className="font-display block text-lg font-bold text-[#264653]"
              >
                {tr('משפט אחד לקחת איתך', 'One sentence to carry with you')}
              </label>
              <p className="text-xs text-[#5C6B70]">
                {tr(
                  'אפשר לכתוב בקצרה או להכתיב בקול מהמקלדת של הטלפון — נשמר אוטומטית כטיוטה.',
                  'Write briefly or voice-dictate from your phone keyboard — auto-saved as a draft.',
                )}
              </p>
            </div>

            <textarea
              id="quick-key-takeaway"
              rows={3}
              value={keyTakeaway}
              onChange={(e) => setKeyTakeaway(e.target.value)}
              placeholder={tr(
                'למשל: כשהאטתי לפני ההעברה, הכתפיים נמסו והמשקל עבר מעצמו...',
                'e.g. When I slowed down before the transfer, my shoulders softened and weight flowed...',
              )}
              className="w-full rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] px-4 py-3.5 text-base leading-relaxed text-[#222B2E] placeholder:text-[#5C6B70]/65 focus:border-[#3B6978] focus:bg-white focus:outline-none"
            />
          </section>

          {/* Step 3: Clear Save Button + Deep Dive Link */}
          <section className="space-y-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(true)}
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#3B6978] px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-[#3B6978]/25 transition-all hover:bg-[#2C525E] active:scale-[0.99] disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#F7EFE1]" />
              <span>{tr('שמור ליומן', 'Save to Journal')}</span>
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => handleModeSwitch('deep')}
                className="inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-[#3B6978] underline-offset-4 transition-colors hover:text-[#264653] hover:underline"
              >
                <span>
                  {tr(
                    'רוצה להעמיק בצירים ובפרמטרים? →',
                    'Want to dive deeper into axes & parameters? →',
                  )}
                </span>
              </button>
            </div>
          </section>
        </div>
      ) : (
        <>
      {/* Collapsible Live 4-Axis Presence Map (toggled by the Axes Map button) */}
      {isAxesMapOpen && (
        <section
          className={`rounded-3xl border border-[#3B6978]/15 bg-white/80 p-5 shadow-xs space-y-3 ${dimmedBlurClass}`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MiniAxesMapLogo className="h-5 w-5 text-[#3B6978]" />
              <h2 className="font-display text-base font-bold text-[#264653]">
                {tr('מפת 4 הצירים (Under ↔ Flow ↔ Over)', '4-Axis Presence Map (Under ↔ Flow ↔ Over)')}
              </h2>
              <InfoBubbleButton
                size="sm"
                align="start"
                title={tr('מפת 4 הצירים (Under ↔ Flow ↔ Over)', '4-Axis Presence Map')}
                description={tr(
                  'המפה מציגה בזמן אמת את האיזון בין 4 הצירים בסשן הנוכחי. הטבעת האמצעית המודגשת מייצגת זרימת Flow מווסתת, הטבעת הפנימית מייצגת Under (הימנעות/קריסה), והחיצונית Over (עודף מאמץ/החזקה).',
                  'Shows real-time balance across the 4 axes. The middle ring represents regulated Flow, inner ring Under, and outer ring Over.',
                )}
                onOpenFullGuide={() => openGuideTopic('GUIDE_APP_OVERVIEW')}
              />
            </div>
            <button
              type="button"
              onClick={() => setIsAxesMapOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#3B6978]/15 text-[#5C6B70] hover:bg-[#3B6978]/[0.06]"
              aria-label={tr('סגור מפה', 'Close map')}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <SomaticRadarChart liveAxisBalances={axisBalances} />
        </section>
      )}

      {/* PART 1: Single Active Somatic Axis Selector (Breathable unboxed row) */}
      <section className={`space-y-4 ${isSessionInsightsOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'}`}>
        <div className="space-y-3 border-b border-[#3B6978]/10 pb-4">
          <div
            className={`flex items-center justify-between gap-2 transition-all duration-300 ${
              isAxisOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : ''
            }`}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#5C6B70]">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: activeAxisMeta.badgeColor }}
              />
              <span>{tr('בחירת ציר למיקוד', 'Select Axis to Focus')}</span>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleGoToPrevAxis}
                className="inline-flex items-center gap-1 rounded-full border border-[#3B6978]/15 bg-white/70 px-3 py-1 text-[11px] font-semibold text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:text-[#264653] transition-colors"
              >
                <ArrowLeft className="h-3 w-3 rtl:rotate-180" />
                <span>{tr('ציר קודם', 'Prev Axis')}</span>
              </button>
              <button
                type="button"
                onClick={handleContinueToAnotherAxis}
                style={{
                  borderColor: `${activeAxisMeta.borderColor}66`,
                  backgroundColor: activeAxisMeta.bgColor,
                  color: activeAxisMeta.accentColor,
                }}
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition-opacity hover:opacity-85"
              >
                <span>{tr('ציר הבא', 'Next Axis')}</span>
                <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {activeAxes.map((ax) => {
              const isSelected = activeAxisId === ax.type;
              const isThisOpen = openSection === ax.type;
              const axParams = projectedParametersByAxis[ax.type] || [];
              const axTouched =
                touchedAxes[ax.type] ||
                axisBalances[ax.type] !== 0 ||
                axParams.some((p) => Boolean(flaggedMap[p.id]));

              return (
                <button
                  key={ax.slotId}
                  type="button"
                  onClick={() => selectAxis(ax.type)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: ax.slotColor,
                          borderColor: ax.slotColor,
                          color: '#FFFFFF',
                          boxShadow: `0 6px 16px -4px ${ax.slotColor}66`,
                        }
                      : {
                          backgroundColor: ax.bgColor,
                          borderColor: ax.borderColor,
                          color: ax.slotColor,
                        }
                  }
                  className={`flex items-center justify-between gap-1.5 rounded-xl border px-3 py-2.5 text-start text-xs font-bold transition-all duration-300 ${
                    isAxisOpen && !isThisOpen
                      ? 'ci-bg-dim-blur scale-[0.98] hover:scale-100'
                      : 'opacity-100 blur-none'
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded text-[10px] font-bold"
                      style={{
                        backgroundColor: isSelected ? 'rgba(255,255,255,0.22)' : ax.slotColor,
                        color: '#FFFFFF',
                      }}
                    >
                      {pickText(ax.letter)}
                    </span>
                    <span className="truncate">{getAxisShortLabel(ax.type)}</span>
                  </span>
                  {axTouched && (
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        isSelected ? 'bg-white ring-1 ring-white/60' : 'bg-[#3B6978]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {activeAxes.filter((a) => a.type === activeAxisId).map((axis) => {
          const isOpen = openSection === axis.type;
          const val = axisBalances[axis.type];
          const pole = getAxisPoleFeedback(axis.type, val, language);
          const allParams = projectedParametersByAxis[axis.type] || [];
          const query = (axisSearchByAxis[axis.type] || '').trim().toLowerCase();

          const filterFn = (p: MatrixParameter) =>
            !query ||
            `${p.title.he} ${p.title.en} ${pickText(p.title)} ${p.underDesc.he} ${p.underDesc.en} ${pickText(p.underDesc)} ${p.flowDesc.he} ${p.flowDesc.en} ${pickText(p.flowDesc)} ${p.overDesc.he} ${p.overDesc.en} ${pickText(p.overDesc)} ${p.reflectionPrompt.he} ${p.reflectionPrompt.en} ${pickText(p.reflectionPrompt)}`
              .toLowerCase()
              .includes(query);

          const effectiveIntroEnd = Math.min(introTotal, allParams.length);
          const effectiveExpansionEnd = Math.min(expansionTotal, allParams.length);
          const effectiveResearchEnd = Math.max(researchTotal, allParams.length);

          const introParams = allParams.slice(0, effectiveIntroEnd).filter(filterFn);
          const expansionParams = allParams
            .slice(effectiveIntroEnd, effectiveExpansionEnd)
            .filter(filterFn);
          const researchParams = allParams
            .slice(effectiveExpansionEnd, effectiveResearchEnd)
            .filter(filterFn);

          const tierConfigs: Array<{
            id: MatrixConceptTier;
            titleHe: string;
            titleEn: string;
            quotaText: string;
            desc: string;
            params: MatrixParameter[];
            badgeBg: string;
            accentBorder: string;
          }> = [
            {
              id: 'intro',
              titleHe: 'היכרות',
              titleEn: 'Intro',
              quotaText: `+${introParams.length} (1–${effectiveIntroEnd})`,
              desc: tr(
                'היכרות (מושגים 1–{end}): מושגי הליבה המיידיים בציר זה לכניסה מהירה ובהירה.',
                'Intro (Concepts 1–{end}): Core primary concepts in this axis.',
                { end: effectiveIntroEnd },
              ),
              params: introParams,
              badgeBg: 'bg-[#3B6978]/[0.06] text-[#3B6978] border-[#3B6978]/35/45',
              accentBorder: 'border-[#3B6978]/35',
            },
            {
              id: 'expansion',
              titleHe: 'הרחבה',
              titleEn: 'Expansion',
              quotaText: `+${expansionParams.length} (${effectiveIntroEnd + 1}–${effectiveExpansionEnd})`,
              desc: tr(
                'הרחבה (מושגים {start}–{end}): הרחבת המנעד התנועתי, הקשב והדיאלוג הדיאדי.',
                'Expansion (Concepts {start}–{end}): Expanding range and dyadic listening.',
                { start: effectiveIntroEnd + 1, end: effectiveExpansionEnd },
              ),
              params: expansionParams,
              badgeBg: 'bg-[#F0F9FF] text-[#0369A1] border-[#0EA5E9]/45',
              accentBorder: 'border-[#0EA5E9]',
            },
            {
              id: 'research',
              titleHe: 'חקר',
              titleEn: 'Research',
              quotaText: `+${researchParams.length} (${effectiveExpansionEnd + 1}–${allParams.length})`,
              desc: tr(
                'חקר (מושגים {start}–{end}): מושגי עומק, מיקרו-מכניקה ואינטגרציה מחקרית.',
                'Research (Concepts {start}–{end}): Advanced micro-mechanics and research concepts.',
                { start: effectiveExpansionEnd + 1, end: allParams.length },
              ),
              params: researchParams,
              badgeBg: 'bg-[#F5F3FF] text-[#6D28D9] border-[#8B5CF6]/45',
              accentBorder: 'border-[#8B5CF6]',
            },
          ];

          const axisTaggedCount = allParams.filter((p) => Boolean(flaggedMap[p.id])).length;
          const isDone = touchedAxes[axis.type] || axisTaggedCount > 0 || val !== 0;
          const revealLevel = extraTierRevealByAxis[axis.type] ?? 0;
          const visibleTierConfigs = tierConfigs.filter((tc) => {
            if (tc.id === 'intro') return true;
            const hasSearchMatch = Boolean(query && tc.params.length > 0);
            const isCurrentlyOpen = Boolean(openTiersByAxis[axis.type]?.[tc.id]);
            const hasTouched = tc.params.some((p) => Boolean(flaggedMap[p.id]));
            if (tc.id === 'expansion') {
              return revealLevel >= 1 || isCurrentlyOpen || hasSearchMatch || hasTouched;
            }
            return revealLevel >= 2 || isCurrentlyOpen || hasSearchMatch || hasTouched;
          });
          const hiddenExtraTiers = tierConfigs.filter(
            (tc) =>
              tc.id !== 'intro' &&
              tc.params.length > 0 &&
              !visibleTierConfigs.some((v) => v.id === tc.id),
          );
          const nextHiddenTier = hiddenExtraTiers[0] ?? null;
          const hasExtraTiersVisible = visibleTierConfigs.some((tc) => tc.id !== 'intro');
          const canCollapseExtraTiers =
            hasExtraTiersVisible &&
            !query &&
            !visibleTierConfigs.some(
              (tc) => tc.id !== 'intro' && tc.params.some((p) => Boolean(flaggedMap[p.id])),
            );
          const anyTierOpenInAxis = visibleTierConfigs.some(
            (tc) =>
              Boolean(query && tc.params.length > 0) ||
              Boolean(openTiersByAxis[axis.type]?.[tc.id]),
          );

          return (
            <MinimalDisclosureBox
              key={axis.slotId}
              title={`${pickText(axis.letter)}. ${getAxisTitle(axis.type)}`}
              isOpen={isOpen}
              onToggle={() => toggleSection(axis.type)}
              infoTitle={getAxisTitle(axis.type)}
              infoText={tr(
                '{subtitle} • מצב Under: {under} | מצב Flow: {flow} | מצב Over: {over}.',
                '{subtitle} • Under: {under} | Flow: {flow} | Over: {over}.',
                {
                  subtitle: pickText(axis.subtitle),
                  under: pickText(axis.underLabel),
                  flow: pickText(axis.flowLabel),
                  over: pickText(axis.overLabel),
                },
              )}
              infoPrompt={pole.description}
              onInfoClick={() => openGuideTopic(axis.guideTopicId)}
              infoAriaLabel={tr('מידע על {axis}', 'Info about {axis}', {
                axis: getAxisTitle(axis.type),
              })}
              accentColor={axis.accentColor}
              accentBgColor={axis.bgColor}
              accentBorderColor={axis.borderColor}
              isDone={isDone}
              footerActions={
                <>
                  <button
                    type="button"
                    onClick={handleContinueToAnotherAxis}
                    style={{
                      borderColor: axis.borderColor,
                      backgroundColor: axis.bgColor,
                      color: axis.accentColor,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold hover:opacity-85 whitespace-nowrap"
                  >
                    <span>{tr('המשך לציר הבא', 'Continue to Next Axis')}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSave(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] disabled:opacity-50 whitespace-nowrap"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{tr('סיים ושמור', 'Finish & Save')}</span>
                  </button>
                </>
              }
            >
              {/* Axis-Level Tri-Polar Summary Balance Slider */}
              <div
                className={`rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] p-4 space-y-2.5 transition-all duration-300 ${
                  anyTierOpenInAxis ? 'ci-bg-dim-blur' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-xs font-bold"
                    style={{ color: pole.state === 'flow' ? '#3B6978' : axis.accentColor }}
                  >
                    {getSoftBalanceLabel(val, language)}
                  </span>
                  {val !== 0 && (
                    <button
                      type="button"
                      onClick={() => updateBalance(axis.type, 0)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5C6B70] hover:text-[#3B6978]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{tr('אפס למרכז Flow', 'Center Flow')}</span>
                    </button>
                  )}
                </div>

                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={1}
                  value={val}
                  onChange={(e) => updateBalance(axis.type, Number(e.target.value))}
                  className="h-3 touch-pan-y w-full cursor-pointer accent-[#3B6978]"
                />

                <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C6B70]">
                  <span className="truncate">{pickText(axis.underLabel)}</span>
                  <span className="shrink-0 font-semibold text-[#3B6978]">Flow</span>
                  <span className="truncate text-end">{pickText(axis.overLabel)}</span>
                </div>

                <p className="text-xs text-[#222B2E] leading-relaxed">{pole.description}</p>
              </div>

              {/* Tiers Block: היכרות / מתקדם / חקר */}
              <div className="rounded-xl border border-[#3B6978]/15 bg-white p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#3B6978]/15">
                  <InfoBubbleButton
                    size="sm"
                    align="start"
                    title={tr('היכרות · מתקדם · חקר', 'Intro · Advanced · Research')}
                    description={tr(
                      '30 הפרמטרים בכל ציר מחולקים ל:\n• היכרות: +{intro} (סה״כ {introTotal})\n• מתקדם: +{expansion} (סה״כ {expansionTotal})\n• חקר: +{research} (סה״כ {researchTotal})\nלחץ על החץ לפתיחה, או על "ערוך מכסות" להתאמת כמות הפרמטרים. בכל פרמטר ממוקם סליידר אישי (Under ↔ Flow ↔ Over).',
                      'The 30 parameters in each axis are grouped into Intro (+{intro}, total {introTotal}), Advanced (+{expansion}, total {expansionTotal}), and Research (+{research}, total {researchTotal}). Click the arrow to expand, or Edit Quotas to customize.',
                      {
                        intro: tierQuotas.intro,
                        introTotal,
                        expansion: tierQuotas.expansion,
                        expansionTotal,
                        research: tierQuotas.research,
                        researchTotal,
                      },
                    )}
                  />

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsEditingQuotas((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        isEditingQuotas
                          ? 'border-[#3B6978] bg-[#3B6978] text-white'
                          : 'border-[#3B6978]/15 bg-[#FCFBF8] text-[#3B6978] hover:bg-[#3B6978]/[0.06]'
                      }`}
                    >
                      <SlidersHorizontal className="h-3 w-3" />
                      <span>{tr('ערוך מכסות', 'Edit Quotas')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowAxisSearch((s) => !s)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] px-2.5 py-1 text-[11px] font-medium text-[#0369A1] hover:bg-[#F0F9FF]"
                    >
                      <Search className="h-3 w-3" />
                      <span>{tr('חיפוש', 'Search')}</span>
                    </button>
                  </div>
                </div>

                {/* Inline Quota Editor (toggled by "ערוך מכסות") */}
                {isEditingQuotas && (
                  <div className="rounded-xl border border-[#3B6978]/35/45 bg-[#3B6978]/[0.06] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-[#3B6978]">
                        {tr(
                          'עריכת מכסות: היכרות · הרחבה · חקר (סט: {t1}/{t2}/{t3})',
                          'Edit Quotas: Intro · Expansion · Research (Set: {t1}/{t2}/{t3})',
                          {
                            t1: defaultSetQuotas.intro,
                            t2: defaultSetQuotas.intro + defaultSetQuotas.expansion,
                            t3:
                              defaultSetQuotas.intro +
                              defaultSetQuotas.expansion +
                              defaultSetQuotas.research,
                          },
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={resetTierQuotas}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B6978] hover:underline"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>
                          {tr(
                            'אפס למכסות הסט ({intro} / +{expansion} / +{research})',
                            'Reset to Set Quotas ({intro} / +{expansion} / +{research})',
                            {
                              intro: defaultSetQuotas.intro,
                              expansion: defaultSetQuotas.expansion,
                              research: defaultSetQuotas.research,
                            },
                          )}
                        </span>
                      </button>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
                      <div className="rounded-lg border border-[#3B6978]/15 bg-white p-2.5">
                        <label className="block font-semibold text-[#3B6978]">
                          {tr('היכרות (תוספת)', 'Intro (+Count)')}
                        </label>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <input
                            type="number"
                            min={1}
                            max={Math.max(1, maxAxisParamCount - 2)}
                            value={tierQuotas.intro}
                            onChange={(e) =>
                              updateTierQuotas(Number(e.target.value) || defaultSetQuotas.intro, tierQuotas.expansion)
                            }
                            className="font-mono-tabular w-16 rounded-lg border border-[#3B6978]/15 px-2 py-1 text-xs font-bold text-[#264653]"
                          />
                          <span className="text-[11px] text-[#5C6B70]">
                            +{tierQuotas.intro} ({tr('עד {count}', 'Up to {count}', { count: introTotal })})
                          </span>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#3B6978]/15 bg-white p-2.5">
                        <label className="block font-semibold text-[#0369A1]">
                          {tr('הרחבה (תוספת)', 'Expansion (+Count)')}
                        </label>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <input
                            type="number"
                            min={0}
                            max={Math.max(0, maxAxisParamCount - tierQuotas.intro - 1)}
                            value={tierQuotas.expansion}
                            onChange={(e) =>
                              updateTierQuotas(tierQuotas.intro, Number(e.target.value) || 0)
                            }
                            className="font-mono-tabular w-16 rounded-lg border border-[#3B6978]/15 px-2 py-1 text-xs font-bold text-[#1E293B]"
                          />
                          <span className="text-[11px] text-[#475569]">
                            +{tierQuotas.expansion} ({tr('עד {count}', 'Up to {count}', { count: expansionTotal })})
                          </span>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#3B6978]/15 bg-white p-2.5">
                        <label className="block font-semibold text-[#6D28D9]">
                          {tr('חקר (השלמה ל-{max})', 'Research (Up to {max})', {
                            max: maxAxisParamCount,
                          })}
                        </label>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className="font-mono-tabular rounded-lg bg-[#F5F3FF] px-2.5 py-1 text-xs font-bold text-[#6D28D9]">
                            +{tierQuotas.research}
                          </span>
                          <span className="text-[11px] text-[#475569]">
                            +{tierQuotas.research} ({tr('עד {count}', 'Up to {count}', { count: researchTotal })})
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Optional Search Bar */}
                {showAxisSearch && (
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
                    <input
                      type="text"
                      value={axisSearchByAxis[axis.type] || ''}
                      onChange={(e) =>
                        setAxisSearchByAxis((prev) => ({ ...prev, [axis.type]: e.target.value }))
                      }
                      placeholder={tr('סנן מושגים או מקורות בציר זה...', 'Filter concepts in this axis...')}
                      className="w-full rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] py-2 ps-8 pe-8 text-xs text-[#1E293B] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                    />
                    {axisSearchByAxis[axis.type] && (
                      <button
                        type="button"
                        onClick={() =>
                          setAxisSearchByAxis((prev) => ({ ...prev, [axis.type]: '' }))
                        }
                        className="absolute top-1/2 end-2.5 -translate-y-1/2 text-[#94A3B8] hover:text-[#1E293B]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}

                {/* Progressive On-Demand Tier Sections: Intro shown first; Expansion & Research revealed via "הרחב עוד" */}
                <div className="pt-2">
                  {visibleTierConfigs.map((tConf, tierIdx) => {
                    const isTierOpen =
                      Boolean(query && tConf.params.length > 0) ||
                      Boolean(openTiersByAxis[axis.type]?.[tConf.id]);
                    const touchedInTier = tConf.params.filter((p) => Boolean(flaggedMap[p.id])).length;
                    const firstTierParamId = tConf.params[0]?.id;
                    const activeFocusedParamId =
                      focusedParamId && tConf.params.some((item) => item.id === focusedParamId)
                        ? focusedParamId
                        : firstTierParamId ?? null;
                    const fullTierIdx = tierConfigs.findIndex((item) => item.id === tConf.id);
                    const nextTierConf = fullTierIdx >= 0 ? tierConfigs[fullTierIdx + 1] : undefined;
                    const nextTierFirstParam = nextTierConf?.params[0] ?? null;

                    return (
                      <React.Fragment key={tConf.id}>
                        {tierIdx > 0 && (
                          <div className="flex items-center gap-4 py-5 sm:py-6" aria-hidden="true">
                            <div
                              className="h-[2px] flex-1 rounded-full"
                              style={{ backgroundColor: `${axis.borderColor}66` }}
                            />
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: axis.badgeColor }}
                            />
                            <div
                              className="h-[2px] flex-1 rounded-full"
                              style={{ backgroundColor: `${axis.borderColor}66` }}
                            />
                          </div>
                        )}
                        <div
                          className={`rounded-2xl border transition-all duration-300 ${
                            isTierOpen
                              ? `${tConf.accentBorder} bg-[#FCFBF8] shadow-sm relative z-10`
                              : anyTierOpenInAxis
                                ? 'border-[#3B6978]/15 bg-white ci-bg-dim-blur'
                                : 'border-[#3B6978]/15 bg-white hover:border-[#3B6978]/15'
                          }`}
                        >
                        {/* Tier Accordion Header — only היכרות / מתקדם / חקר + arrow */}
                        <div className="flex items-center justify-between gap-2 px-4 py-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <button
                              type="button"
                              onClick={() => toggleTierOpen(axis.type, tConf.id, firstTierParamId)}
                              className="flex items-center gap-2 text-start min-w-0"
                            >
                              <span className="font-display text-sm font-bold text-[#264653]">
                                {tr(tConf.titleHe, tConf.titleEn)}
                              </span>
                            </button>

                            <InfoBubbleButton
                              size="sm"
                              align="start"
                              title={`${tr(tConf.titleHe, tConf.titleEn)} (${tConf.quotaText})`}
                              description={tConf.desc}
                            />

                            {touchedInTier > 0 && (
                              <span className="font-mono-tabular rounded-full bg-[#3B6978] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                {touchedInTier}
                              </span>
                            )}
                          </div>

                          {(() => {
                            const shouldHighlightIntroArrow =
                              !anyTierOpenInAxis && tConf.id === 'intro';
                            return (
                              <button
                                type="button"
                                onClick={() => toggleTierOpen(axis.type, tConf.id, firstTierParamId)}
                                aria-expanded={isTierOpen}
                                aria-label={tr(tConf.titleHe, tConf.titleEn)}
                                style={
                                  shouldHighlightIntroArrow
                                    ? ({
                                        backgroundColor: axis.badgeColor,
                                        borderColor: axis.accentColor,
                                        color: '#FFFFFF',
                                        '--ci-pulse-color': `${axis.badgeColor}99`,
                                      } as React.CSSProperties)
                                    : undefined
                                }
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                  shouldHighlightIntroArrow
                                    ? 'ci-intro-arrow-blink shadow-sm'
                                    : 'border-[#3B6978]/15 bg-white text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:border-[#3B6978]/35 hover:text-[#3B6978]'
                                }`}
                              >
                                <ChevronDown
                                  className={`h-4 w-4 transition-transform ${
                                    isTierOpen ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            );
                          })()}
                        </div>

                        {/* Tier Parameters List (Opened on Request) — 1 Focused Parameter at a Time + Small Next Arrow, Rest Blurred */}
                        {isTierOpen && (
                          <div className="space-y-3 border-t-2 border-[#3B6978]/15 p-3.5">
                            {tConf.params.map((p, paramIdx) => {
                              const isParamOpen = expandedParamId === p.id;
                              const isFocusedParam = p.id === activeFocusedParamId || isParamOpen;
                              const nextParam = tConf.params[paramIdx + 1] ?? null;
                              const prevParam = paramIdx > 0 ? tConf.params[paramIdx - 1] : null;
                              const hasSliderTouch = typeof paramSliderValues[p.id] === 'number';
                              const paramVal = hasSliderTouch ? paramSliderValues[p.id] : 0;
                              const currentTag = flaggedMap[p.id];
                              const note = curatedParamNotes[p.id];
                              const activePoleState = hasSliderTouch
                                ? sliderValueToState(paramVal)
                                : currentTag || 'flow';
                              const activePoleDesc =
                                activePoleState === 'under'
                                  ? pickText(p.underDesc)
                                  : activePoleState === 'over'
                                    ? pickText(p.overDesc)
                                    : pickText(p.flowDesc);

                              return (
                                <div
                                  id={`param-card-${p.id}`}
                                  key={p.id}
                                  onClick={() => {
                                    if (!isFocusedParam) {
                                      focusParameter(p.id);
                                    }
                                  }}
                                  style={
                                    isFocusedParam
                                      ? { borderColor: axis.borderColor }
                                      : undefined
                                  }
                                  className={`rounded-xl border bg-white p-3.5 transition-all duration-300 space-y-2.5 ${
                                    isFocusedParam
                                      ? 'shadow-md relative z-10'
                                      : 'border-[#3B6978]/15 ci-bg-dim-blur cursor-pointer'
                                  }`}
                                >
                                  {/* Parameter Header: Title + i Info Bubble + State Badge + Details Toggle */}
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          focusParameter(p.id);
                                          setExpandedParamId(isParamOpen ? null : p.id);
                                        }}
                                        className="font-display truncate text-start text-xs font-bold text-[#1E293B] hover:text-[#3730A3] sm:text-sm"
                                      >
                                        {pickText(p.title)}
                                        {note?.highlighted ? ' ★' : ''}
                                      </button>

                                      <InfoBubbleButton
                                        size="sm"
                                        align="start"
                                        title={`${pickText(p.title)} (${tr(
                                          tConf.titleHe,
                                          tConf.titleEn,
                                        )})`}
                                        description={`Under: ${pickText(p.underDesc)}\nFlow: ${pickText(p.flowDesc)}\nOver: ${pickText(p.overDesc)}`}
                                        prompt={pickText(p.reflectionPrompt)}
                                      />
                                    </div>

                                    <div className="flex items-center gap-1.5">
                                      {(hasSliderTouch || currentTag) && (
                                        <button
                                          type="button"
                                          onClick={() => resetParameterSlider(p.id)}
                                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#3B6978]"
                                          title={tr('אפס סליידר פרמטר', 'Reset parameter slider')}
                                        >
                                          <RotateCcw className="h-3 w-3" />
                                          <span>{tr('אפס', 'Reset')}</span>
                                        </button>
                                      )}

                                      <button
                                        type="button"
                                        onClick={() => {
                                          focusParameter(p.id);
                                          setExpandedParamId(isParamOpen ? null : p.id);
                                        }}
                                        aria-expanded={isParamOpen}
                                        aria-label={pickText(p.title)}
                                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:border-[#3B6978]/35 hover:text-[#3B6978] transition-colors"
                                      >
                                        <ChevronDown
                                          className={`h-3.5 w-3.5 transition-transform ${
                                            isParamOpen ? 'rotate-180' : ''
                                          }`}
                                        />
                                      </button>
                                    </div>
                                  </div>

                                  {/* Parameter Tri-Polar Slider (מקם סליידר בכל פרמטר) */}
                                  <div className="rounded-xl border border-[#3B6978]/15 bg-[#FCFBF8] px-3 py-2.5 space-y-2">
                                    <div className="flex items-center justify-between gap-2 text-[11px]">
                                      <span
                                        className="font-semibold"
                                        style={{
                                          color:
                                            activePoleState === 'flow'
                                              ? '#3B6978'
                                              : activePoleState === 'under'
                                                ? '#2A82C5'
                                                : '#B8873D',
                                        }}
                                      >
                                        {hasSliderTouch || currentTag
                                          ? getSoftBalanceLabel(paramVal, language)
                                          : tr(
                                              'הזז סליידר למיקום הפרמטר (Under ↔ Flow ↔ Over)',
                                              'Slide to set parameter balance (Under ↔ Flow ↔ Over)',
                                            )}
                                      </span>
                                      <span className="font-mono-tabular text-[11px] font-bold text-[#475569]">
                                        {activePoleState === 'under'
                                          ? 'Under'
                                          : activePoleState === 'over'
                                            ? 'Over'
                                            : 'Flow'}
                                      </span>
                                    </div>

                                    <input
                                      type="range"
                                      min={-5}
                                      max={5}
                                      step={1}
                                      value={paramVal}
                                      onChange={(e) =>
                                        updateParameterSlider(
                                          p.id,
                                          axis.type,
                                          Number(e.target.value),
                                        )
                                      }
                                      aria-label={pickText(p.title)}
                                      className="h-3 touch-pan-y w-full cursor-pointer accent-[#3B6978]"
                                    />

                                    <div className="flex items-center justify-between gap-1 text-[10px]">
                                      <button
                                        type="button"
                                        onClick={() => toggleFlagParameter(p.id, axis.type, 'under')}
                                        className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                                          currentTag === 'under'
                                            ? 'bg-[#2A82C5] text-white'
                                            : 'text-[#2A82C5] hover:bg-[#E0F2FE]'
                                        }`}
                                      >
                                        Under (-5..-1)
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => toggleFlagParameter(p.id, axis.type, 'flow')}
                                        className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                                          currentTag === 'flow'
                                            ? 'bg-[#3B6978] text-white'
                                            : 'text-[#3B6978] hover:bg-[#3B6978]/12'
                                        }`}
                                      >
                                        Flow (0)
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => toggleFlagParameter(p.id, axis.type, 'over')}
                                        className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                                          currentTag === 'over'
                                            ? 'bg-[#C28E42] text-white'
                                            : 'text-[#9E6F2B] hover:bg-[#F7EFE1]'
                                        }`}
                                      >
                                        Over (+1..+5)
                                      </button>
                                    </div>

                                    {/* Live Pole Description for Current Slider Position */}
                                    <p className="text-xs leading-relaxed text-[#334155]">
                                      <strong
                                        className={
                                          activePoleState === 'under'
                                            ? 'text-[#2A82C5]'
                                            : activePoleState === 'over'
                                              ? 'text-[#9E6F2B]'
                                              : 'text-[#3B6978]'
                                        }
                                      >
                                        {activePoleState === 'under'
                                          ? 'Under:'
                                          : activePoleState === 'over'
                                            ? 'Over:'
                                            : 'Flow:'}
                                      </strong>{' '}
                                      {activePoleDesc}
                                    </p>
                                  </div>

                                  {/* Extended Full Parameter Details (Opened on Request) */}
                                  {isParamOpen && (
                                    <div className="space-y-3 border-t-2 border-[#3B6978]/15 pt-3">
                                      <div className="grid gap-2 text-xs sm:grid-cols-3">
                                        <div className="rounded-xl bg-[#F0F9FF] p-2.5 border border-[#BAE6FD] text-[#082F49]">
                                          <strong className="font-bold text-[#0369A1]">Under:</strong>{' '}
                                          {pickText(p.underDesc)}
                                        </div>
                                        <div className="rounded-xl bg-[#ECFDF5] p-2.5 border border-[#A7F3D0] text-[#264653]">
                                          <strong className="font-bold text-[#3B6978]">Flow:</strong>{' '}
                                          {pickText(p.flowDesc)}
                                        </div>
                                        <div className="rounded-xl bg-[#FBF5EA] p-2.5 border border-[#D8A458]/30 text-[#451A03]">
                                          <strong className="font-bold text-[#9E6F2B]">Over:</strong>{' '}
                                          {pickText(p.overDesc)}
                                        </div>
                                      </div>

                                      {note && (isHe ? note.noteHe : note.noteEn || note.noteHe) && (
                                        <p className="text-xs not-italic text-[#8A6024]">
                                          {isHe ? note.noteHe : note.noteEn || note.noteHe}
                                        </p>
                                      )}

                                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                        <div className="space-y-0.5">
                                          <span
                                            className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold me-2 ${tConf.badgeBg}`}
                                          >
                                            {tr(tConf.titleHe, tConf.titleEn)}
                                          </span>
                                          <span className="text-xs not-italic text-[#312E81]">
                                            {pickText(p.reflectionPrompt)}
                                          </span>
                                        </div>
                                        {p.suggestedScoreId && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openScoreTimer(
                                                p.suggestedScoreId!,
                                                personalJourney.hereAndNowTone,
                                              )
                                            }
                                            className="inline-flex items-center gap-1 rounded-lg bg-[#3B6978] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#2C525E] whitespace-nowrap"
                                          >
                                            <Play className="h-3 w-3" />
                                            <span>
                                              {tr(
                                                GUIDED_SCORES[p.suggestedScoreId].titleHe,
                                                GUIDED_SCORES[p.suggestedScoreId].titleEn,
                                              )}
                                            </span>
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  )}

                                  {/* Compact Parameter Stepper: Small Arrow to Next Parameter */}
                                  {isFocusedParam &&
                                    (nextParam || prevParam || nextTierFirstParam) && (
                                      <div className="flex items-center justify-between gap-2 pt-1">
                                        <div className="flex items-center gap-1.5">
                                          <span className="font-mono-tabular text-[10px] font-semibold text-[#5C6B70]/80">
                                            {paramIdx + 1} / {tConf.params.length}
                                          </span>
                                          {prevParam && (
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                focusParameter(prevParam.id, true);
                                              }}
                                              title={tr(
                                                'לפרמטר הקודם: {name}',
                                                'Previous parameter: {name}',
                                                { name: pickText(prevParam.title) },
                                              )}
                                              aria-label={tr(
                                                'לפרמטר הקודם: {name}',
                                                'Previous parameter: {name}',
                                                { name: pickText(prevParam.title) },
                                              )}
                                              className="flex h-6 w-6 items-center justify-center rounded-md border border-[#3B6978]/15 bg-[#FCFBF8] text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:text-[#3B6978] transition-colors"
                                            >
                                              <ArrowUp className="h-3 w-3" />
                                            </button>
                                          )}
                                        </div>

                                        {nextParam ? (
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              focusParameter(nextParam.id, true);
                                            }}
                                            title={tr(
                                              'לפרמטר הבא: {name}',
                                              'Next parameter: {name}',
                                              { name: pickText(nextParam.title) },
                                            )}
                                            aria-label={tr(
                                              'לפרמטר הבא: {name}',
                                              'Next parameter: {name}',
                                              { name: pickText(nextParam.title) },
                                            )}
                                            style={{
                                              backgroundColor: axis.badgeColor,
                                              borderColor: axis.accentColor,
                                            }}
                                            className="flex h-7 w-7 items-center justify-center rounded-lg border text-white shadow-xs hover:opacity-90 transition-opacity"
                                          >
                                            <ArrowDown className="h-3.5 w-3.5" />
                                          </button>
                                        ) : nextTierConf &&
                                          nextTierFirstParam &&
                                          visibleTierConfigs.some(
                                            (v) => v.id === nextTierConf.id,
                                          ) ? (
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              advanceToNextTier(
                                                axis.type,
                                                tConf.id,
                                                nextTierConf.id,
                                                nextTierFirstParam.id,
                                              );
                                            }}
                                            title={tr(
                                              'המשך לרמת {tier}',
                                              'Continue to {tier}',
                                              { tier: tr(nextTierConf.titleHe, nextTierConf.titleEn) },
                                            )}
                                            aria-label={tr(
                                              'המשך לרמת {tier}',
                                              'Continue to {tier}',
                                              { tier: tr(nextTierConf.titleHe, nextTierConf.titleEn) },
                                            )}
                                            style={{
                                              color: axis.accentColor,
                                              borderColor: axis.borderColor,
                                              backgroundColor: axis.bgColor,
                                            }}
                                            className="flex h-7 w-7 items-center justify-center rounded-lg border shadow-2xs hover:opacity-85 transition-opacity"
                                          >
                                            <ArrowDown className="h-3.5 w-3.5" />
                                          </button>
                                        ) : null}
                                      </div>
                                    )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                        </div>
                      </React.Fragment>
                    );
                  })}

                  {(nextHiddenTier || canCollapseExtraTiers) && (
                    <div className="pt-3 flex items-center justify-start gap-2">
                      {nextHiddenTier && (
                        <button
                          type="button"
                          onClick={() =>
                            handleRevealMoreTier(
                              axis.type,
                              nextHiddenTier.id,
                              nextHiddenTier.params[0]?.id,
                            )
                          }
                          title={tr(
                            'הצג גם את רמת {tier}',
                            'Also show {tier} tier',
                            { tier: tr(nextHiddenTier.titleHe, nextHiddenTier.titleEn) },
                          )}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#3B6978]/15 bg-[#FCFBF8] px-2.5 py-1 text-[11px] font-semibold text-[#3B6978] hover:border-[#3B6978]/35 hover:bg-[#3B6978]/[0.06] transition-colors whitespace-nowrap"
                        >
                          <Plus className="h-3 w-3" />
                          <span>{tr('הרחב עוד', 'Expand more')}</span>
                        </button>
                      )}
                      {canCollapseExtraTiers && (
                        <button
                          type="button"
                          onClick={() => handleCollapseExtraTiers(axis.type)}
                          className="inline-flex items-center gap-1 rounded-lg border border-transparent px-2 py-1 text-[11px] font-medium text-[#5C6B70]/80 hover:text-[#3B6978] hover:bg-[#FCFBF8] transition-colors whitespace-nowrap"
                        >
                          <ChevronUp className="h-3 w-3" />
                          <span>{tr('צמצם', 'Show less')}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </MinimalDisclosureBox>
          );
        })}
      </section>

      {/* GRAPHICAL SEPARATION: Unified Session Details & Insights Questionnaire */}
      <div
        className={`border-t-2 border-[#3B6978]/15 pt-6 ${
          isAxisOpen ? 'ci-bg-dim-blur' : 'transition-all duration-300'
        }`}
      >
        <div className="rounded-2xl border border-[#3B6978]/15 bg-[#FCFBF8] p-3.5 sm:p-4">
          <MinimalDisclosureBox
            title={tr('פרטי מפגש ותובנות', 'Session Details & Insights')}
            isOpen={openSection === 'session_insights'}
            onToggle={() => toggleSection('session_insights')}
            infoTitle={tr('פרטי מפגש ותובנות', 'Session Details & Insights')}
            infoText={tr(
              'כאן ניתן לתעד את הקשר המפגש (כותרת, שותף/ה או סולו, מסגרת, משך, ציר מרכזי מתוך 4 צירי המטריצה ונקודות מגע) ולשלב בהערות את המושגים שנגעת בהם במטריצה.',
              'Record session context (title, partner or solo, jam/lab, duration, primary Matrix axis, and contact surfaces) and weave your touched Matrix concepts directly into your notes.',
            )}
            infoPrompt={tr(
              'איזה רגע אחד או מושג מהמטריצה תרצה לזכור מהמפגש הזה?',
              'Which single moment or Matrix concept would you like to remember from this session?',
            )}
            onInfoClick={() => openGuideTopic('GUIDE_APP_OVERVIEW')}
            infoAriaLabel={tr('מידע על פרטי מפגש ותובנות', 'Session details and insights info')}
            accentColor="#3B6978"
            accentBgColor="#F2F6F7"
            accentBorderColor="#3B6978"
            isDone={Boolean(
              title.trim() || partner.trim() || reflectionNotes.trim() || keyTakeaway.trim(),
            )}
          >
            {(() => {
              const selectedPillarOption =
                pillarOptions.find(
                  (opt) => opt.label === pillarCategory || opt.he === pillarCategory || opt.en === pillarCategory,
                ) || pillarOptions[0];
              const touchedAxisList = AXIS_ORDER.filter((id) => touchedAxes[id]);
              const resolvedFlagged = flaggedList
                .map((item) => {
                  const param = getParameterById(item.paramId);
                  if (!param) return null;
                  const axisMeta = activeAxes.find((a) => a.type === param.axisId);
                  return {
                    ...item,
                    param,
                    axisMeta,
                  };
                })
                .filter(
                  (
                    entry,
                  ): entry is {
                    paramId: string;
                    state: AxisRegulationState;
                    value: number | undefined;
                    param: MatrixParameter;
                    axisMeta: ResolvedMatrixAxis | undefined;
                  } => Boolean(entry),
                );
              const quickAxisIntroParams = (
                projectedParametersByAxis[selectedPillarOption.axisId] || []
              ).slice(0, Math.min(3, activeSet.thresholds.tier1Max));

              const appendTermToNotes = (term: string) => {
                setReflectionNotes((prev) => {
                  const trimmed = prev.trim();
                  if (!trimmed) return `${term}: `;
                  if (trimmed.includes(term)) return prev;
                  return `${trimmed}\n• ${term}: `;
                });
              };

              return (
                <div className="space-y-4">
                  {/* Live Matrix Axes & Parameters Summary for the Notes Step */}
                  <div className="rounded-xl border border-[#3B6978]/15 bg-white p-3.5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#264653]">
                        {tr(
                          'צירים ופרמטרים מהסט הפעיל ({setName})',
                          'Axes & Parameters from Active Set ({setName})',
                          { setName: pickText(activeSet.name) },
                        )}
                      </span>
                      <span className="text-[11px] text-[#5C6B70]">
                        {tr(
                          'לחץ על ציר לבחירת ציר מרכזי או על פרמטר להוספה להערות',
                          'Tap an axis to set focus, or a parameter to add to notes',
                        )}
                      </span>
                    </div>

                    {/* 4 Exact Matrix Axis Selector Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {pillarOptions.map((opt) => {
                        const label = opt.label;
                        const isPrimary = pillarCategory === label;
                        const isTouched = touchedAxes[opt.axisId];
                        const balanceVal = axisBalances[opt.axisId];
                        const stateTag =
                          balanceVal <= -1 ? 'Under' : balanceVal >= 1 ? 'Over' : 'Flow';
                        return (
                          <button
                            key={opt.axisId}
                            type="button"
                            onClick={() => setPillarCategory(label)}
                            style={
                              isPrimary
                                ? {
                                    backgroundColor: opt.color,
                                    borderColor: opt.color,
                                    color: '#FFFFFF',
                                  }
                                : isTouched
                                  ? {
                                      backgroundColor: opt.bgColor,
                                      borderColor: opt.borderColor,
                                      color: opt.color,
                                    }
                                  : undefined
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                              isPrimary || isTouched
                                ? ''
                                : 'border-[#3B6978]/15 bg-[#FCFBF8] text-[#5C6B70] hover:bg-white hover:text-[#264653]'
                            }`}
                          >
                            <span
                              className="h-2 w-2 rounded-full shrink-0"
                              style={{
                                backgroundColor: isPrimary ? '#FFFFFF' : opt.color,
                              }}
                            />
                            <span>{label}</span>
                            {isTouched && (
                              <span
                                className={`font-mono-tabular text-[10px] font-semibold ${
                                  isPrimary ? 'opacity-90' : 'opacity-80'
                                }`}
                              >
                                · {stateTag}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Touched Matrix Parameters (or quick Intro concepts from selected axis) */}
                    <div className="border-t border-[#3B6978]/15 pt-2.5 space-y-1.5">
                      <div className="text-[11px] font-medium text-[#5C6B70]">
                        {resolvedFlagged.length > 0
                          ? tr(
                              'פרמטרים שסומנו בתיעוד ({count}) — לחץ לשילוב בהערות:',
                              'Parameters logged in this reflection ({count}) — tap to add to notes:',
                              { count: resolvedFlagged.length },
                            )
                          : touchedAxisList.length > 0
                            ? tr(
                                'מושגי היכרות בציר "{axis}" — לחץ לשילוב בהערות:',
                                'Intro concepts in "{axis}" — tap to add to notes:',
                                { axis: selectedPillarOption.label },
                              )
                            : tr(
                                'מושגי היכרות מוצעים ({axis}) — לחץ לשילוב בהערות:',
                                'Suggested Intro concepts ({axis}) — tap to add to notes:',
                                { axis: selectedPillarOption.label },
                              )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {resolvedFlagged.length > 0
                          ? resolvedFlagged.map(({ paramId, state, param, axisMeta }) => {
                              const paramName = pickText(param.title);
                              const stateLabel =
                                state === 'under'
                                  ? 'Under'
                                  : state === 'over'
                                    ? 'Over'
                                    : 'Flow';
                              return (
                                <button
                                  key={paramId}
                                  type="button"
                                  onClick={() => appendTermToNotes(paramName)}
                                  style={{
                                    borderColor: axisMeta?.borderColor || '#E7E5E4',
                                    backgroundColor: axisMeta?.bgColor || '#F7FAF9',
                                    color: axisMeta?.accentColor || '#3B6978',
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-opacity hover:opacity-85"
                                >
                                  <span>+ {paramName}</span>
                                  <span className="font-mono-tabular text-[10px] opacity-80">
                                    ({stateLabel})
                                  </span>
                                </button>
                              );
                            })
                          : quickAxisIntroParams.map((param) => {
                              const paramName = pickText(param.title);
                              return (
                                <button
                                  key={param.id}
                                  type="button"
                                  onClick={() => appendTermToNotes(paramName)}
                                  style={{
                                    borderColor: selectedPillarOption.borderColor,
                                    backgroundColor: selectedPillarOption.bgColor,
                                    color: selectedPillarOption.color,
                                  }}
                                  className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-85"
                                >
                                  <span>+ {paramName}</span>
                                </button>
                              );
                            })}
                      </div>
                    </div>
                  </div>

                  {/* Session Details */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('כותרת הרפלקציה', 'Reflection Title')}
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={tr(
                          'למשל: העברת משקל ונקודת מגע מתגלגלת',
                          'e.g. Weight sharing & rolling point of contact',
                        )}
                        className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('שם שותף/ה (או סולו)', 'Partner (or Solo)')}
                      </label>
                      <input
                        type="text"
                        value={partner}
                        onChange={(e) => setPartner(e.target.value)}
                        placeholder={tr('למשל: מאיה כ.', 'e.g. Maya K.')}
                        className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('מיקום / מסגרת', 'Jam, Clinic, or Workshop')}
                      </label>
                      <input
                        type="text"
                        value={jamName}
                        onChange={(e) => setJamName(e.target.value)}
                        placeholder={tr('למשל: ג׳אם שישי', 'e.g. Friday Open Jam')}
                        className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('משך בדקות', 'Duration (min)')}
                      </label>
                      <input
                        type="number"
                        min={10}
                        max={480}
                        step={5}
                        value={durationMinutes}
                        onChange={(e) => setDurationMinutes(Number(e.target.value) || 60)}
                        className="font-mono-tabular mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('ציר מרכזי (מתוך המטריצה)', 'Primary Matrix Axis')}
                      </label>
                      <select
                        value={pillarCategory}
                        onChange={(e) => setPillarCategory(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      >
                        {pillarOptions.map((opt) => {
                          const val = opt.label;
                          return (
                            <option key={opt.axisId} value={val}>
                              {val}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#5C6B70]">
                      {tr('נקודות מגע עיקריות', 'Primary Contact Surfaces')}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CONTACT_POINT_OPTIONS.map((cp) => {
                        const label = tr(cp.he, cp.en);
                        const active = contactPoints.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => toggleContactPoint(label)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                              active
                                ? 'border-[#3B6978] bg-[#3B6978] text-white'
                                : 'border-[#3B6978]/15 bg-white text-[#5C6B70] hover:bg-[#3B6978]/[0.06] hover:text-[#3B6978]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Unified Insights & Somatic Notes */}
                  <div className="border-t border-[#3B6978]/15 pt-4 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('הערות רפלקציה — תחושות בגוף, במגע ובמפגש', 'Reflection Notes — Sensations, Touch & Dialogue')}
                      </label>
                      <textarea
                        rows={3}
                        value={reflectionNotes}
                        onChange={(e) => setReflectionNotes(e.target.value)}
                        placeholder={tr(
                          'למשל: איך הרגישו העברת המשקל, העור כאיבר חישה, אמנות ההמתנה או אמירת "לא" שקטה...',
                          'e.g. How weight sharing, skin sensing, the art of waiting, or a calm "No" felt in your body...',
                        )}
                        className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white p-3 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#5C6B70]">
                        {tr('תובנת מפתח אחת', 'One Key Takeaway')}
                      </label>
                      <input
                        type="text"
                        value={keyTakeaway}
                        onChange={(e) => setKeyTakeaway(e.target.value)}
                        placeholder={tr(
                          'משפט קצר לזכור לג׳אם הבא...',
                          'A short sentence to carry to the next jam...',
                        )}
                        className="mt-1 w-full rounded-xl border border-[#3B6978]/15 bg-white px-3.5 py-2 text-sm text-[#264653] focus:border-[#3B6978] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              );
            })()}
          </MinimalDisclosureBox>
        </div>
      </div>

      {/* Always-Visible Step Navigation Bar: Continue to Another Axis OR Finish */}
      <div
        className={`sticky bottom-16 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#3B6978]/15 bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-sm backdrop-blur-xs transition-all duration-300 lg:bottom-4 ${
          isAnySectionOpen ? 'opacity-65 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={handleContinueToAnotherAxis}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/35 bg-[#3B6978]/[0.06] px-3.5 py-2 text-xs font-semibold text-[#3B6978] hover:bg-[#3B6978]/12 whitespace-nowrap"
        >
          <span>{tr('המשך לציר אחר', 'Next / Another Axis')}</span>
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B6978]/15 bg-white px-3 py-2 text-xs font-medium text-[#5C6B70] hover:bg-[#FCFBF8] hover:text-[#264653] whitespace-nowrap"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{tr('סיים וחזור לראשי', 'Finish & Home')}</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B6978] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C525E] disabled:opacity-50 whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{tr('סיים ושמור ביומן', 'Finish & Save Log')}</span>
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
