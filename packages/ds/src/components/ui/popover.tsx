import * as React from "react"
import {
  Popover as PopoverPrimitive,
  HoverCard as HoverCardPrimitive,
} from "radix-ui"

import { cn } from "@/lib/utils"
import {
  SurfaceProvider,
  useSurface,
  getNextSurfaceLevel,
  type SurfaceLevel,
} from "@/components/custom/surface-context"

const SURFACE_BG: Record<SurfaceLevel, string> = {
  0: "bg-surface-0",
  1: "bg-surface-1",
  2: "bg-surface-2",
  3: "bg-surface-3",
  4: "bg-surface-4",
  5: "bg-surface-5",
}

const POPOVER_CONTENT_BASE_CLASS =
  "ds-popover-motion z-50 w-72 rounded-md border border-border-default p-4 text-text-primary shadow-lg outline-hidden"

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  const surface = useSurface()
  const nextLevel = getNextSurfaceLevel(surface.level)
  const contentBg = SURFACE_BG[nextLevel]

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          POPOVER_CONTENT_BASE_CLASS,
          "origin-(--radix-popover-content-transform-origin)",
          contentBg,
          className
        )}
        {...props}
      >
        <SurfaceProvider level={nextLevel}>{children}</SurfaceProvider>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

function HoverPopover({
  openDelay = 120,
  closeDelay = 150,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return (
    <HoverCardPrimitive.Root
      data-slot="hover-popover"
      openDelay={openDelay}
      closeDelay={closeDelay}
      {...props}
    />
  )
}

function HoverPopoverTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger
      data-slot="hover-popover-trigger"
      {...props}
    />
  )
}

function HoverPopoverContent({
  className,
  align = "center",
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  const surface = useSurface()
  const nextLevel = getNextSurfaceLevel(surface.level)
  const contentBg = SURFACE_BG[nextLevel]

  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        data-slot="hover-popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          POPOVER_CONTENT_BASE_CLASS,
          "origin-(--radix-hover-card-content-transform-origin)",
          contentBg,
          className
        )}
        {...props}
      >
        <SurfaceProvider level={nextLevel}>{children}</SurfaceProvider>
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: React.ComponentProps<"h4">) {
  return (
    <h4
      data-slot="popover-title"
      className={cn("text-sm font-semibold leading-none text-text-primary", className)}
      {...props}
    />
  )
}

function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="popover-description"
      className={cn("text-xs leading-relaxed text-text-secondary", className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  HoverPopover,
  HoverPopoverTrigger,
  HoverPopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
}
