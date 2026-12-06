import { Link, useParams } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useCart, useGet, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { parseLocalizedText } from '@/lib/normalizers'
import { useLocaleStore } from '@/stores/useLocaleStore'

export function BundlesPage() {
  const { id } = useParams()
  const lang = useLocaleStore((state) => state.lang)
  const { addItem, isMutating } = useCart()
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency

  const listQuery = useGet({
    queryKey: ['bundles'],
    url: ENDPOINTS.products.bundles,
    params: { page: 1, limit: 50 },
    enabled: !id,
  })
  const detailQuery = useGet({
    queryKey: ['bundle', id],
    url: id ? ENDPOINTS.products.bundle(id) : undefined,
    enabled: Boolean(id),
  })

  const isLoading = id ? detailQuery.isLoading : listQuery.isLoading
  const bundles = id
    ? (detailQuery.data?.bundle ? [detailQuery.data.bundle] : [])
    : (listQuery.data?.bundles ?? [])

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-72 rounded-2xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{lang === 'ar' ? 'الباقات' : 'Bundles'}</h1>
          {id && <Link to="/bundles" className="text-sm text-primary hover:underline">{lang === 'ar' ? 'عرض كل الباقات' : 'View all bundles'}</Link>}
        </div>
      </div>

      {bundles.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">{lang === 'ar' ? 'لا توجد باقات متاحة' : 'No bundles available'}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bundles.map((bundle) => (
            <Card key={bundle.id} className="overflow-hidden rounded-2xl">
              {bundle.image && <img src={bundle.image} alt="" className="aspect-video w-full bg-white object-contain p-4" />}
              <CardHeader>
                <CardTitle className="line-clamp-2">{parseLocalizedText(bundle.name, lang)}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {bundle.description && (
                  <p className="line-clamp-3 text-sm text-muted-foreground">{parseLocalizedText(bundle.description, lang)}</p>
                )}
                {Array.isArray(bundle.bundle_items) && bundle.bundle_items.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {bundle.bundle_items.slice(0, 4).map((item, index) => (
                      <Badge key={item.id || index} variant="secondary">
                        {parseLocalizedText(item.product?.name, lang)}
                      </Badge>
                    ))}
                  </div>
                )}
                <p className="text-lg font-bold">{formatPrice(bundle.final_price ?? bundle.price, currency)}</p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <Link to={`/bundles/${bundle.id}`}>{lang === 'ar' ? 'التفاصيل' : 'Details'}</Link>
                </Button>
                <Button
                  className="flex-1 gap-2"
                  disabled={isMutating}
                  onClick={() => addItem({ bundle, quantity: 1 })}
                >
                  <ShoppingCart className="size-4" />
                  {lang === 'ar' ? 'أضف للسلة' : 'Add'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
