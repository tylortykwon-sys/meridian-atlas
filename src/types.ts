export type RegionId =
  | 'face-scalp'
  | 'hand'
  | 'neck-shoulder'
  | 'chest-abdomen'
  | 'waist-leg'
  | 'knee-foot'

export interface MapCoordinate {
  mapId: string
  x: number // percentage 0..100
  y: number // percentage 0..100
  labelPosition?: 'top' | 'bottom' | 'left' | 'right'
}

export interface LabelHotspot {
  mapId: string
  pointId: string
  label: string
  x: number // center percentage 0..100
  y: number // center percentage 0..100
  w: number // width percentage
  h: number // height percentage
}

export interface Acupoint {
  id: string
  name: string
  hanja?: string
  code: string
  meridian: string
  region: RegionId
  isCombo?: boolean
  location: string
  symptoms: string[]
  symptomTags: string[] // normalized tags for quick filtering
  effects: string
  method: string
  durationSeconds: number // recommended press time per rep
  recommendedReps: number
  caution?: string
  pairIds?: string[]
  pairNote?: string
  maps: MapCoordinate[]
  dailyTip?: string
  targetGroups?: ('office' | 'mid-male' | 'mid-female' | 'student')[]
}

export interface VisualMap {
  id: string
  region: RegionId
  title: string
  subtitle: string
  image?: string // path under /images/...
  isSvgDiagram?: boolean // true for knee-foot custom vector atlas
  aspectHint: string
  legend?: string
}

export interface TargetGuideItem {
  rank: number
  symptom: string
  pointIds: string[]
  pointLabel: string
  effect: string
  method: string
}

export interface TargetProfile {
  id: 'office' | 'mid-male' | 'mid-female' | 'student'
  title: string
  subtitle: string
  badge: string
  color: string
  items: TargetGuideItem[]
}

export interface HandMassageItem {
  id: number
  title: string
  symptomTag: string
  description: string
}

export interface HandQuickCard {
  id: number
  title: string
  subtitle: string
  description: string
  tip: string
  relatedPointId: string
  color: string
}

export interface FaceLiftingStep {
  step: number
  title: string
  path: string
  pointIds: string[]
  technique: string
  purpose: string
  pressure: '부드럽게' | '깊고 지그시' | '사선 리프팅'
}
