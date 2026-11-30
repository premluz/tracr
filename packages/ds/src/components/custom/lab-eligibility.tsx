import { ExternalLinkIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  HoverPopover,
  HoverPopoverTrigger,
  HoverPopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  ProcessIndicator,
  type ProcessIndicatorStatus,
} from "@/components/custom/process-indicator"
import { iconStrokeWidth } from "@/components/custom/icons/icon-weight"
import {
  LAB_ELIGIBILITY_CONFIG,
  type LabCriterionItem,
  type LabEligibilityStatus,
} from "@/components/custom/lab-eligibility-config"

export { LAB_ELIGIBILITY_CONFIG } from "@/components/custom/lab-eligibility-config"
export type {
  LabCriterionItem,
  LabCriterionState,
  LabEligibilityConfig,
  LabEligibilityStatus,
} from "@/components/custom/lab-eligibility-config"

function CriterionRow({
  item,
  onCriterionClick,
}: {
  item: LabCriterionItem
  onCriterionClick?: (item: LabCriterionItem) => void
}) {
  const indicatorStatus: ProcessIndicatorStatus =
    item.state === "incomplete" ? "in-progress" : item.state

  return (
    <li className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2.5">
        <ProcessIndicator status={indicatorStatus} progress={0} size="sm" />
        <span className="truncate text-xs text-text-secondary">{item.label}</span>
      </div>
      <button
        type="button"
        aria-label={`Open ${item.label} documentation`}
        onClick={(e) => {
          e.stopPropagation()
          onCriterionClick?.(item)
        }}
        className="shrink-0 cursor-pointer rounded-xs p-0.5 text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-ring"
      >
        <ExternalLinkIcon
          className="size-3.5"
          strokeWidth={iconStrokeWidth.regular}
        />
      </button>
    </li>
  )
}

export interface LabEligibilityPopoverCardProps {
  status: LabEligibilityStatus
  onLearnMore?: () => void
  onCriterionClick?: (item: LabCriterionItem) => void
  className?: string
}

export function LabEligibilityPopoverCard({
  status,
  onLearnMore,
  onCriterionClick,
  className,
}: LabEligibilityPopoverCardProps) {
  const config = LAB_ELIGIBILITY_CONFIG[status]

  return (
    <div className={cn("w-full", className)}>
      <PopoverHeader>
        <PopoverTitle>Lab eligible</PopoverTitle>
        <PopoverDescription>
          Your diamond must meet the following criteria to be eligible for 3rd
          party lab grading. Tracr will validate the physical diamond in the lab
          against the digital Tracr record.
        </PopoverDescription>
      </PopoverHeader>
      <Separator className="my-3.5 bg-border-subtle" />
      <ul className="space-y-2.5">
        {config.criteria.map((item) => (
          <CriterionRow
            key={item.id}
            item={item}
            onCriterionClick={onCriterionClick}
          />
        ))}
      </ul>
      <div className="mt-4">
        <Button
          variant="secondary-outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            onLearnMore?.()
          }}
        >
          Learn more
        </Button>
      </div>
    </div>
  )
}

export interface LabEligibilityCellProps {
  status: LabEligibilityStatus
  onLearnMore?: () => void
  onCriterionClick?: (item: LabCriterionItem) => void
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
}

export function LabEligibilityCell({
  status,
  onLearnMore,
  onCriterionClick,
  side = "bottom",
  align = "center",
}: LabEligibilityCellProps) {
  const config = LAB_ELIGIBILITY_CONFIG[status]

  return (
    <HoverPopover>
      <HoverPopoverTrigger asChild>
        <button
          type="button"
          aria-label={config.ariaLabel}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex cursor-pointer items-center justify-center rounded-full p-0.5 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <ProcessIndicator
            status={config.indicatorStatus}
            progress={config.progress}
            label={config.ariaLabel}
          />
        </button>
      </HoverPopoverTrigger>
      <HoverPopoverContent side={side} align={align} className="w-80">
        <LabEligibilityPopoverCard
          status={status}
          onLearnMore={onLearnMore}
          onCriterionClick={onCriterionClick}
        />
      </HoverPopoverContent>
    </HoverPopover>
  )
}
