export type PriorityCode = "P1" | "P2" | "P3";

export interface ValuePillar {
  id: string;
  title: string;
  slideSummary: string;
  expandedDescription: string;
  iconName: "HeartHandshake" | "ShieldPlus" | "Home";
}

export interface ScientificMetric {
  id: string;
  value: string;
  numericTarget: number;
  suffix: string;
  prefix?: string;
  decimals: number;
  label: string;
  expandedExplanation: string;
  subNote?: string;
  accentTone: "crimson" | "teal" | "amber" | "slate";
}

export interface UrbanRealityStat {
  id: string;
  value: string;
  householdRatio: string;
  title: string;
  expandedDescription: string;
}

export interface HomeRiskZone {
  order: "01" | "02" | "03" | "04";
  slug: "bathroom" | "staircase" | "kitchen-hallway" | "bedroom";
  name: string;
  concernRatePercent: number;
  concernLabel: string;
  rankLabel: string;
  slideSummary: string;
  clinicalExplanation: string;
  recommendedPriority: PriorityCode;
  sampleInterventions: string[];
  hotspotCoords: { xPercent: number; yPercent: number };
  imageSrc: string;
}

export interface SurveyBarItem {
  id: string;
  label: string;
  percent: number;
  percentFormatted: string;
  ratioNote: string;
  expandedInsight: string;
}

export interface CustomerRole {
  step: "1" | "2" | "3";
  metricBadge: string;
  roleTitle: string;
  slideSummary: string;
  expandedPersona: string;
}

export interface WorkflowStep {
  stepNumber: "01" | "02" | "03" | "04";
  title: string;
  slideSummary: string;
  expandedDetail: string;
  durationBadge: string;
}

export interface PriorityLevelSpec {
  code: PriorityCode;
  title: string;
  badgeText: string;
  slideExample: string;
  expandedObjective: string;
  concreteChecklist: {
    room: string;
    task: string;
    assignee: string;
    estimatedBudget: string;
  }[];
}

export interface CompetitorRow {
  id: string;
  competitorGroup: string;
  strengths: string;
  weaknessesOrGap: string;
  giaAnAdvantage: string;
}

export interface DeepCompetitorCard {
  categoryTag: string;
  title: string;
  highlightIssue: string;
  detail: string;
  isGiaAn?: boolean;
}

export interface ServicePackage {
  id: "basic-99k" | "personalized-199k" | "home-visit-299k";
  badge: string;
  name: string;
  subtitle: string;
  priceVnd: number;
  priceFormatted: string;
  unitLabel: string;
  isFlagship: boolean;
  isExperimental?: boolean;
  legalNote?: string;
  features: string[];
  expandedValueNote: string;
}

export interface WtpBracketPoint {
  bracket: string;
  onlineQrPercent: number;
  homeVisitPercent: number;
}

export interface MonthlyMilestone {
  monthCode: "T1" | "T2" | "T3" | "T4" | "T5" | "T6";
  monthTitle: string;
  slideSummary: string;
  expandedDeliverable: string;
}

export interface PilotKpiGauge {
  id: string;
  targetText: string;
  percentValue: number;
  label: string;
  meaning: string;
}

export interface StrategicStage {
  horizonBadge: string;
  title: string;
  bullets: string[];
  expandedVision: string;
}

export interface PilotBudgetItem {
  id: string;
  category: string;
  sharePercent: number;
  amountVnd: number;
  amountFormatted: string;
  color: string;
}

export interface FinancialYearProjection {
  yearLabel: string;
  ordersPerMonth: number;
  ordersLabel: string;
  annualRevenueMillion: number;
  netOperatingMillion: number;
  revenueFormatted: string;
  netFormatted: string;
  note: string;
}

export interface TeamMember {
  code: "01" | "02" | "03" | "04";
  department: "ĐIỀU PHỐI" | "CHUYÊN MÔN" | "TRUYỀN THÔNG" | "CÔNG NGHỆ";
  fullName: string;
  slideRole: string;
  expandedResponsibility: string;
}
