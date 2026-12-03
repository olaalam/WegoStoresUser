import { Tabs as RadixTabs } from 'radix-ui'
import { cn } from '@/lib/utils'

export function Tabs({ className, ...props }) {
  return <RadixTabs.Root className={cn('flex flex-col gap-3', className)} {...props} />
}

export function TabsList({ className, ...props }) {
  return (
    <RadixTabs.List
      className={cn(
        'inline-flex h-10 w-fit items-center rounded-lg bg-muted p-1 text-muted-foreground',
        className,
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }) {
  return (
    <RadixTabs.Trigger
      className={cn(
        'inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs',
        className,
      )}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }) {
  return (
    <RadixTabs.Content
      className={cn('outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
      {...props}
    />
  )
}
