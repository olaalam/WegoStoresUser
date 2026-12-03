import { ChevronDown } from 'lucide-react'
import { Accordion as RadixAccordion } from 'radix-ui'
import { cn } from '@/lib/utils'

export function Accordion({ className, ...props }) {
  return <RadixAccordion.Root className={cn('w-full divide-y rounded-xl border', className)} {...props} />
}

export function AccordionItem({ className, ...props }) {
  return <RadixAccordion.Item className={cn('px-5', className)} {...props} />
}

export function AccordionTrigger({ className, children, ...props }) {
  return (
    <RadixAccordion.Header className="flex">
      <RadixAccordion.Trigger
        className={cn(
          'flex flex-1 items-center justify-between py-4 text-left text-sm font-semibold transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200" />
      </RadixAccordion.Trigger>
    </RadixAccordion.Header>
  )
}

export function AccordionContent({ className, children, ...props }) {
  return (
    <RadixAccordion.Content
      className={cn('overflow-hidden pb-4 text-sm leading-relaxed text-muted-foreground', className)}
      {...props}
    >
      {children}
    </RadixAccordion.Content>
  )
}
