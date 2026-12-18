export type PriorityCode = "P1" | "P2" | "P3";

export interface GlossaryTerm {
  key: "P1_P3" | "STEADI" | "COCHRANE" | "INFORMED_CONSENT" | "ERGONOMIC_REACH" | "RED_FLAGS";
  term: string;
  plainLabel: string;
  explanation: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  summary: string;
  expandedDescription: string;
}

export interface RealityMetric {
  id: string;
  valueText: string;
  numericTarget: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  barPercent: number;
  label: string;
  detail: string;
  sourceTag: string;
  isExploratorySurvey?: boolean;
}

export interface HomeRiskZone {
  order: "01" | "02" | "03" | "04";
  slug: "bathroom" | "staircase" | "kitchen-hallway" | "bedroom";
  name: string;
  shortTabLabel: string;
  concernRatePercent: number;
  concernLabel: string;
  sampleNote: string;
  recommendedPriority: PriorityCode;
  priorityLabel: string;
  everydayCause: string;
  aestheticSolutions: string[];
  hotspotCoords: { xPercent: number; yPercent: number };
  imageSrc: string;
}

export interface WorkflowStep {
  stepNumber: "01" | "02" | "03" | "04";
  iconName: "QrCode" | "ClipboardCheck" | "Compass" | "PhoneCall";
  title: string;
  durationBadge: string;
  summary: string;
  expandedDetail: string;
  deliverableOutput: string;
}

export interface DeliverableTaskItem {
  id: string;
  priority: PriorityCode;
  priorityLabel: string;
  timeframe: string;
  room: string;
  task: string;
  whyItMatters: string;
  assignee: string;
  estimatedBudget: string;
  glossaryKey?: GlossaryTerm["key"];
}

export interface SampleRoomDossier {
  slug: "bathroom" | "staircase" | "kitchen-hallway" | "bedroom";
  roomName: string;
  priority: PriorityCode;
  imageSrc: string;
  beforeHazards: string[];
  afterSolutions: string[];
  aestheticNote: string;
  estimatedRoomBudget: string;
  suggestedAssignee: string;
}

export interface ServicePackage {
  id: "basic-99k" | "personalized-199k" | "home-visit-299k";
  name: "Gói Cơ Bản" | "Gói Cá Nhân Hóa" | "Gói Thăm Nhà 60 Phút";
  statusBadge?: string;
  statusTone?: "recommended" | "status";
  subtitle: string;
  priceVnd: number;
  priceFormatted: string;
  unitLabel: string;
  isRecommended: boolean;
  isExperimental?: boolean;
  legalNote?: string;
  features: string[];
  pilotNote?: string;
}

export interface PackageFeatureComparisonRow {
  feature: string;
  basic: string;
  personalized: string;
  homeVisit: string;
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
  roleSummary: string;
  expandedResponsibility: string;
}

export interface EditorialFaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface QuickRiskOption {
  id: string;
  label: string;
  priorityWeight: PriorityCode;
  zoneHint: string;
}
