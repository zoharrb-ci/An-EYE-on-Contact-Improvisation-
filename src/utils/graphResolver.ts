import graphEdges from '../data/graphEdges.json';
import { GraphEdge, EcosystemNodeRef, IntensityLevel } from '../types/graphLayer';

export function getNextSuggestionForNode(
  nodeRef: EcosystemNodeRef,
  maxIntensity: IntensityLevel = 'medium'
): GraphEdge | null {
  const rank: Record<IntensityLevel, number> = { low: 1, medium: 2, high: 3 };
  const candidates = (graphEdges as GraphEdge[])
    .filter((e) => e.from === nodeRef && rank[e.intensityLevel] <= rank[maxIntensity])
    .sort((a, b) => b.weight - a.weight);

  return candidates[0] ?? null;
}

export function getAllEdgesForNode(nodeRef: EcosystemNodeRef): GraphEdge[] {
  return (graphEdges as GraphEdge[]).filter(
    (e) => e.from === nodeRef || e.to === nodeRef
  );
}
