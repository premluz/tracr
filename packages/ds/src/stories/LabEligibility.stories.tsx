import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  LabEligibilityCell,
  LabEligibilityPopoverCard,
  type LabEligibilityStatus,
} from "@/components/custom/lab-eligibility"
import { SurfaceProvider } from "@/components/custom/surface-context"

const meta: Meta<typeof LabEligibilityCell> = {
  title: "DS/LabEligibility",
  component: LabEligibilityCell,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
}

export default meta
type Story = StoryObj<typeof LabEligibilityCell>

export const HoverInteractive: Story = {
  args: {
    status: "eligible",
  },
}

const POPOVER_EXAMPLES: { status: LabEligibilityStatus; title: string }[] = [
  { status: "initial", title: "Initial state - Valid polished diamond present" },
  { status: "invalid-report", title: "Invalid report, unable to process" },
  { status: "not-processable", title: "Valid report, unable to process" },
  { status: "eligible", title: "Valid report, processable" },
]

export const PopoverExamples: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {POPOVER_EXAMPLES.map(({ status, title }) => (
        <div key={status} className="flex flex-col gap-3">
          <span className="text-xs font-medium text-text-secondary">
            {title}
          </span>
          <SurfaceProvider level={1}>
            <div className="w-80 rounded-md border border-border-default bg-surface-1 p-4 shadow-lg">
              <LabEligibilityPopoverCard status={status} />
            </div>
          </SurfaceProvider>
        </div>
      ))}
    </div>
  ),
}

const ALL_CELL_STATES: { status: LabEligibilityStatus; label: string }[] = [
  { status: "eligible", label: "Eligible" },
  { status: "initial", label: "In progress (1/3)" },
  { status: "in-progress", label: "In progress (2/3)" },
  { status: "processing", label: "Processing" },
  { status: "pending", label: "Pending" },
  { status: "warning", label: "Warning" },
  { status: "invalid-report", label: "Invalid report" },
  { status: "not-processable", label: "Not processable" },
]

export const AllHoverStates: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6 rounded-md border border-border-default bg-surface-1 px-6 py-4">
      {ALL_CELL_STATES.map(({ status, label }) => (
        <div key={status} className="flex flex-col items-center gap-2">
          <LabEligibilityCell status={status} />
          <span className="text-xs text-text-muted">{label}</span>
        </div>
      ))}
    </div>
  ),
}
