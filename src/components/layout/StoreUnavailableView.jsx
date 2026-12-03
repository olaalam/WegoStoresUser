import { useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, RefreshCw, Store } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useStoreStatusStore } from '@/stores/useStoreStatusStore'

export function StoreUnavailableView({ blockedState }) {
  const queryClient = useQueryClient()
  const clearBlocked = useStoreStatusStore((state) => state.clearBlocked)

  const handleRetry = async () => {
    clearBlocked()
    await queryClient.invalidateQueries()
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg text-center">
        <CardHeader className="items-center space-y-3">
          <div className="flex size-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="size-7" />
          </div>
          <Badge variant="outline" className="gap-1.5">
            <Store className="size-3.5" />
            HTTP {blockedState?.code || 402}
          </Badge>
          <CardTitle className="text-2xl">Store Temporarily Unavailable</CardTitle>
          <CardDescription className="text-sm leading-relaxed">
            {blockedState?.message ||
              'This storefront is currently paused until the store owner renews or upgrades their package.'}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {blockedState?.blocked_to_upgrade && (
            <p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
              The store owner has been notified to upgrade their subscription package. Access will
              resume automatically once approved.
            </p>
          )}

          <Button onClick={handleRetry} variant="outline" className="gap-2">
            <RefreshCw className="size-4" />
            Check Availability Again
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
