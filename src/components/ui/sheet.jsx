import { X } from 'lucide-react'
import { Dialog as RadixDialog } from 'radix-ui'
import { cn } from '@/lib/utils'

export const Sheet = RadixDialog.Root
export const SheetTrigger = RadixDialog.Trigger
export const SheetClose = RadixDialog.Close

export function SheetContent({ className, children, side = 'right', ...props }) {
  const sideClasses = {
    right: 'inset-y-0 right-0 h-full w-80 border-l',
    left: 'inset-y-0 left-0 h-full w-80 border-r',
  }

  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
      <RadixDialog.Content
        className={cn(
          'fixed z-50 flex flex-col gap-4 bg-background p-6 shadow-xl outline-none',
          sideClasses[side] || sideClasses.right,
          className,
        )}
        {...props}
      >
        <RadixDialog.Close
          aria-label="Close menu"
          className="absolute top-4 right-4 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="size-4" />
        </RadixDialog.Close>
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}

export function SheetHeader({ className, ...props }) {
  return <div className={cn('flex flex-col gap-1 text-left', className)} {...props} />
}

export function SheetTitle({ className, ...props }) {
  return <RadixDialog.Title className={cn('text-lg font-semibold', className)} {...props} />
}
