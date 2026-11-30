import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ProcessIndicator,
  type ProcessIndicatorStatus,
} from "@/components/custom/process-indicator"

const meta: Meta<typeof ProcessIndicator> = {
  title: "DS/ProcessIndicator",
  component: ProcessIndicator,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
}

export default meta
type Story = StoryObj<typeof ProcessIndicator>

export const Success: Story = {
  args: { status: "success" },
}

export const Processing: Story = {
  args: { status: "processing" },
}

export const InProgress: Story = {
  args: { status: "in-progress", progress: 66 },
}

export const Pending: Story = {
  args: { status: "pending" },
}

export const Warning: Story = {
  args: { status: "warning" },
}

export const Failure: Story = {
  args: { status: "failure" },
}

const PATTERN_ROWS: {
  status: ProcessIndicatorStatus
  name: string
  description: string
  progressSteps?: number[]
}[] = [
  {
    status: "success",
    name: "Normal / Success",
    description: "Indicates completion or stability with no issues present.",
  },
  {
    status: "processing",
    name: "Processing",
    description: "System process has started and has not finished running.",
  },
  {
    status: "in-progress",
    name: "In progress",
    description: "Radial progress bar representing % of steps completed.",
    progressSteps: [0, 33, 66, 100],
  },
  {
    status: "pending",
    name: "Pending",
    description: "Job has started but cannot begin due to insufficient resources.",
  },
  {
    status: "warning",
    name: "Warning",
    description: "Indicates an inline issue that needs attention.",
  },
  {
    status: "failure",
    name: "Failure",
    description: "Indicates a process failure that needs immediate attention.",
  },
]

export const AllStates: Story = {
  render: () => (
    <div className="w-[560px] divide-y divide-border-subtle rounded-md border border-border-default bg-surface-1">
      {PATTERN_ROWS.map((row) => (
        <div
          key={row.status}
          className="grid grid-cols-[120px_140px_1fr] items-center gap-4 px-4 py-3"
        >
          <div className="flex items-center gap-2">
            {row.progressSteps ? (
              row.progressSteps.map((step) => (
                <ProcessIndicator
                  key={step}
                  status="in-progress"
                  progress={step}
                />
              ))
            ) : (
              <ProcessIndicator status={row.status} />
            )}
          </div>
          <span className="text-sm font-medium text-text-primary">
            {row.name}
          </span>
          <span className="text-xs text-text-secondary">{row.description}</span>
        </div>
      ))}
    </div>
  ),
}
