import type { Meta, StoryObj } from "@storybook/react-vite"
import { InfoIcon } from "lucide-react"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  HoverPopover,
  HoverPopoverTrigger,
  HoverPopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { iconStrokeWidth } from "@/components/custom/icons/icon-weight"

const meta: Meta<typeof Popover> = {
  title: "DS/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
}

export default meta
type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary-outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Diamond details</PopoverTitle>
          <PopoverDescription>
            Additional metadata and verification status for the selected diamond
            record.
          </PopoverDescription>
        </PopoverHeader>
        <Separator className="my-3 bg-border-subtle" />
        <div className="flex justify-end">
          <Button variant="secondary-outline" size="sm">
            Learn more
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const OpenOnHover: Story = {
  render: () => (
    <HoverPopover>
      <HoverPopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-sm text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <InfoIcon className="size-4" strokeWidth={iconStrokeWidth.regular} />
          Hover over me
        </button>
      </HoverPopoverTrigger>
      <HoverPopoverContent>
        <PopoverHeader>
          <PopoverTitle>Hover popover</PopoverTitle>
          <PopoverDescription>
            Opens on hover or keyboard focus and stays open while interacting
            with links or actions inside.
          </PopoverDescription>
        </PopoverHeader>
        <div className="mt-3">
          <Button variant="secondary-outline" size="sm">
            Learn more
          </Button>
        </div>
      </HoverPopoverContent>
    </HoverPopover>
  ),
}

export const Placements: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="secondary-outline" size="sm">
              {side}
            </Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-56">
            <PopoverHeader>
              <PopoverTitle className="capitalize">{side} placement</PopoverTitle>
              <PopoverDescription>
                Anchored to the {side} edge of the trigger.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
}
