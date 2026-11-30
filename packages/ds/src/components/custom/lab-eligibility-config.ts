import type { ProcessIndicatorStatus } from "@/components/custom/process-indicator"

export type LabEligibilityStatus =
  | "initial"
  | "in-progress"
  | "invalid-report"
  | "not-processable"
  | "eligible"
  | "processing"
  | "pending"
  | "warning"

export type LabCriterionState =
  | "success"
  | "failure"
  | "incomplete"
  | "processing"
  | "pending"
  | "warning"

export interface LabCriterionItem {
  id: string
  label: string
  state: LabCriterionState
  href?: string
}

export interface LabEligibilityConfig {
  indicatorStatus: ProcessIndicatorStatus
  progress?: number
  ariaLabel: string
  criteria: LabCriterionItem[]
}

const PROGRESS_ONE_THIRD = 33
const PROGRESS_TWO_THIRDS = 66

export const LAB_ELIGIBILITY_CONFIG: Record<
  LabEligibilityStatus,
  LabEligibilityConfig
> = {
  initial: {
    indicatorStatus: "in-progress",
    progress: PROGRESS_ONE_THIRD,
    ariaLabel: "Lab eligibility in progress (1 of 3 criteria met)",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "incomplete" },
      { id: "processable", label: "Processable scan report", state: "incomplete" },
    ],
  },
  "in-progress": {
    indicatorStatus: "in-progress",
    progress: PROGRESS_TWO_THIRDS,
    ariaLabel: "Lab eligibility in progress (2 of 3 criteria met)",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "success" },
      { id: "processable", label: "Processable scan report", state: "incomplete" },
    ],
  },
  "invalid-report": {
    indicatorStatus: "failure",
    ariaLabel: "Lab eligibility failed: scan report not supported",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report not supported", state: "failure" },
      { id: "processable", label: "Processable scan report", state: "incomplete" },
    ],
  },
  "not-processable": {
    indicatorStatus: "failure",
    ariaLabel: "Lab eligibility failed: scan report not processable",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "success" },
      { id: "processable", label: "Scan report not processable", state: "failure" },
    ],
  },
  eligible: {
    indicatorStatus: "success",
    ariaLabel: "Lab eligible",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "success" },
      { id: "processable", label: "Processable scan report", state: "success" },
    ],
  },
  processing: {
    indicatorStatus: "processing",
    ariaLabel: "Lab eligibility processing",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "success" },
      { id: "processable", label: "Processable scan report", state: "processing" },
    ],
  },
  pending: {
    indicatorStatus: "pending",
    ariaLabel: "Lab eligibility pending",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "pending" },
      { id: "processable", label: "Processable scan report", state: "incomplete" },
    ],
  },
  warning: {
    indicatorStatus: "warning",
    ariaLabel: "Lab eligibility requires attention",
    criteria: [
      { id: "polished", label: "Polished diamond", state: "success" },
      { id: "scan-report", label: "Scan report", state: "warning" },
      { id: "processable", label: "Processable scan report", state: "incomplete" },
    ],
  },
}
