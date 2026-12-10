import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

/* Page title block used by every list page, so headings look and read the same everywhere. */
export function PageHeader({ title, description, children, className, dir }) {
  return (
    <header
      dir={dir}
      className={cn(
        'flex flex-col gap-4 border-b pb-6 md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
        {description && (
          <p className="max-w-prose text-sm text-muted-foreground sm:text-base">{description}</p>
        )}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </header>
  )
}

/* Empty / error state that always tells the user what to do next. */
export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-16 text-center',
        className,
      )}
    >
      {Icon && (
        <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <div className="space-y-1">
        <p className="text-lg font-semibold">{title}</p>
        {description && (
          <p className="mx-auto max-w-sm text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  )
}

/* Responsive product grid. Children fade in one after another, once, when the list loads. */
export function ProductGrid({ children, className }) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function StaggerItem({ index = 0, children }) {
  return (
    <div
      className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 motion-safe:fill-mode-both motion-safe:duration-500"
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
    >
      {children}
    </div>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="space-y-3 rounded-2xl border p-3">
      <Skeleton className="aspect-square w-full rounded-xl" />
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-9 w-full rounded-lg" />
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <ProductGrid>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </ProductGrid>
  )
}

export function PaginationBar({ pagination, page, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-3 pt-2">
      <Button
        variant="outline"
        size="sm"
        className="gap-1"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        Previous
      </Button>
      <span className="min-w-28 text-center text-sm text-muted-foreground" aria-live="polite">
        Page {pagination.page ?? page} of {pagination.totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        className="gap-1"
        disabled={page >= pagination.totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
        <ChevronRight className="size-4" aria-hidden="true" />
      </Button>
    </nav>
  )
}