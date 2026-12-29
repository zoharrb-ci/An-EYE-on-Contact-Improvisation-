export type AxisSlotId = 'mechanics' | 'somatic' | 'relational' | 'creative';
export type PathwayStage = 'opening' | 'deepening' | 'integration';
export type IntensityLevel = 'low' | 'medium' | 'high';
export type RelationTiming = 'before' | 'during' | 'after';

export type EcosystemNodeRef =
  | `param:${string}`
  | `res:${string}`
  | `inq:${string}`;

export interface GraphEdge {
  id: string;
  from: EcosystemNodeRef;
  to: EcosystemNodeRef;
  relationType: 'prepares' | 'deepens' | 'balances' | 'references';
  labelHe: string;
  labelEn: string;
  timing: RelationTiming;
  weight: number; // 0.1 - 1.0
  intensityLevel: IntensityLevel;
  pathwayStage: PathwayStage;
  axisSlotId: AxisSlotId;
  embeddingId?: string;
  verified?: boolean;
}
