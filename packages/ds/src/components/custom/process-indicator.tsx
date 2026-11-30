import {
  CircleAlertIcon,
  CircleCheckIcon,
  ClockIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { iconStrokeWidth } from "@/components/custom/icons/icon-weight"

export type ProcessIndicatorStatus =
  | "success"
  | "processing"
  | "in-progress"
  | "pending"
  | "warning"
  | "failure"

export type ProcessIndicatorSize = "sm" | "md" | "lg"

export interface ProcessIndicatorProps {
  status: ProcessIndicatorStatus
  /** Completion percentage (0-100) used when status is "in-progress". */
  progress?: number
  size?: ProcessIndicatorSize
  label?: string
  className?: string
}

const SIZE_CLASSES: Record<ProcessIndicatorSize, string> = {
  sm: "size-4",
  md: "size-4.5",
  lg: "size-5",
}

const DEFAULT_LABELS: Record<ProcessIndicatorStatus, string> = {
  success: "Complete",
  processing: "Processing",
  "in-progress": "In progress",
  pending: "Pending",
  warning: "Warning",
  failure: "Failed",
}

const RING_VIEWBOX_SIZE = 20
const RING_CENTER = RING_VIEWBOX_SIZE / 2
const RING_RADIUS = 8.25
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS
const PERCENT_MIN = 0
const PERCENT_MAX = 100

function RadialProgressIcon({
  progress,
  sizeClass,
  ariaLabel,
  className,
}: {
  progress: number
  sizeClass: string
  ariaLabel: string
  className?: string
}) {
  const clamped = Math.min(PERCENT_MAX, Math.max(PERCENT_MIN, progress))
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - clamped / PERCENT_MAX)

  return (
    <svg
      viewBox={`0 0 ${RING_VIEWBOX_SIZE} ${RING_VIEWBOX_SIZE}`}
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={cn(sizeClass, "shrink-0", className)}
    >
      <circle
        cx={RING_CENTER}
        cy={RING_CENTER}
        r={RING_RADIUS}
        stroke="currentColor"
        strokeWidth={iconStrokeWidth.regular}
        className="text-text-disabled"
      />
      {clamped > PERCENT_MIN && (
        <circle
          cx={RING_CENTER}
          cy={RING_CENTER}
          r={RING_RADIUS}
          stroke="currentColor"
          strokeWidth={iconStrokeWidth.regular}
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
          className="text-status-success"
        />
      )}
    </svg>
  )
}

export function ProcessIndicator({
  status,
  progress = PERCENT_MIN,
  size = "md",
  label,
  className,
}: ProcessIndicatorProps) {
  const sizeClass = SIZE_CLASSES[size]
  const ariaLabel = label ?? DEFAULT_LABELS[status]
  const strokeWidth = iconStrokeWidth.regular

  if (status === "in-progress" && progress < PERCENT_MAX) {
    return (
      <RadialProgressIcon
        progress={progress}
        sizeClass={sizeClass}
        ariaLabel={ariaLabel}
        className={className}
      />
    )
  }

  if (status === "success" || (status === "in-progress" && progress >= PERCENT_MAX)) {
    return (
      <CircleCheckIcon
        aria-label={ariaLabel}
        strokeWidth={strokeWidth}
        className={cn(sizeClass, "shrink-0 text-status-success", className)}
      />
    )
  }

  if (status === "processing") {
    return (
      <ClockIcon
        aria-label={ariaLabel}
        strokeWidth={strokeWidth}
        className={cn(sizeClass, "shrink-0 text-badge-blue", className)}
      />
    )
  }

  if (status === "pending") {
    return (
      <ClockIcon
        aria-label={ariaLabel}
        strokeWidth={strokeWidth}
        className={cn(sizeClass, "shrink-0 text-text-muted", className)}
      />
    )
  }

  if (status === "warning") {
    return (
      <TriangleAlertIcon
        aria-label={ariaLabel}
        strokeWidth={strokeWidth}
        className={cn(sizeClass, "shrink-0 text-status-warning", className)}
      />
    )
  }

  return (
    <CircleAlertIcon
      aria-label={ariaLabel}
      strokeWidth={strokeWidth}
      className={cn(sizeClass, "shrink-0 text-status-error", className)}
    />
  )
}
