import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

function TabsUnico({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function TabsListUnico({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "border-2 rounded-full text-white mx-auto inline-flex h-9 w-fit items-center justify-center p-[3px]", // Changed to red background, no border, adjusted rounding
        className
      )}
      {...props}
    />
  )
}

function TabsTriggerUnico({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "data-[state=active]:bg-white data-[state=active]:text-[#ff0000] focus-visible:ring-ring/50 focus-visible:outline-none text-white inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-full border-none px-4 py-1 text-sm font-medium whitespace-nowrap transition-[color,background-color] focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TabsContentUnico({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none size-[70%] mx-auto sm:w-1/2 sm:mx-auto", className)}
      {...props}
    />
  )
}

export { TabsUnico, TabsListUnico, TabsTriggerUnico, TabsContentUnico }