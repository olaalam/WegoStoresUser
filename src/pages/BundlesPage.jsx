import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Package, PackageX, Search, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useCart, useGet, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { parseLocalizedText } from '@/lib/normalizers'
import { useLocaleStore } from '@/stores/useLocaleStore'

/* ---------- helpers ---------- */

function getBundleName(bundle, lang) {
  return parseLocalizedText(bundle.name ?? bundle.names, lang)
}

function getBundleImage(bundle) {
  return bundle.image || bundle.gallery?.[0] || ''
}

function getItemName(item, lang) {
  return parseLocalizedText(item.product?.name ?? item.name ?? item.product_name, lang)
}

function getItemKey(item, index) {
  return item.id || item.product_id || index
}

function itemsLabel(count, isArabic) {
  return isArabic ? `${count} منتجات` : `${count} ${count === 1 ? 'item' : 'items'}`
}

/* ---------- shared pieces ---------- */

function BundleImage({ bundle, lang }) {
  const image = getBundleImage(bundle)

  return image ? (
    <img
      src={image}
      alt={getBundleName(bundle, lang)}
      loading="lazy"
      className="size-full object-cover"
    />
  ) : (
    <div className="flex size-full items-center justify-center bg-muted text-muted-foreground">
      <Package className="size-12 stroke-1" aria-hidden="true" />
    </div>
  )
}

function BundleSkeleton({ detail = false }) {
  if (detail) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-5 w-28" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-xl border bg-card">
            <Skeleton className="aspect-[4/3] rounded-none" />
            <div className="space-y-3 p-4">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function EmptyBundles({ lang, onRetry, detail = false }) {
  const isArabic = lang === 'ar'

  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
      <PackageX className="mb-4 size-10 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
      <h2 className="text-lg font-semibold">
        {detail
          ? isArabic ? 'تعذر تحميل تفاصيل الباقة' : 'This bundle couldn’t be loaded'
          : isArabic ? 'لا توجد باقات متاحة الآن' : 'No bundles available yet'}
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {detail
          ? isArabic
            ? 'قد تكون الباقة غير متاحة أو أن الرابط غير صحيح.'
            : 'It may no longer be available, or the link is incorrect.'
          : isArabic
            ? 'تحقق مرة أخرى قريبًا، فقد نضيف باقات جديدة.'
            : 'Check back soon. New bundles are added regularly.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            {isArabic ? 'إعادة المحاولة' : 'Try again'}
          </Button>
        )}
        {detail && (
          <Button asChild>
            <Link to="/bundles">{isArabic ? 'عرض كل الباقات' : 'View all bundles'}</Link>
          </Button>
        )}
      </div>
    </div>
  )
}

/* ---------- list page ---------- */

function BundleCard({ bundle, lang, currency, addItem, isMutating }) {
  const isArabic = lang === 'ar'
  const name = getBundleName(bundle, lang)
  const description = parseLocalizedText(bundle.description, lang)
  const items = Array.isArray(bundle.bundle_items) ? bundle.bundle_items : []
  const includedNames = items.map((item) => getItemName(item, lang)).filter(Boolean)
  const previewNames = includedNames.slice(0, 3).join(isArabic ? '، ' : ', ')
  const remaining = includedNames.length - 3

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-foreground/25">
      <Link
        to={`/bundles/${bundle.id}`}
        aria-label={isArabic ? `عرض تفاصيل ${name}` : `View ${name}`}
        className="relative block aspect-[4/3] overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <BundleImage bundle={bundle} lang={lang} />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex-1">
          <h2 className="line-clamp-2 text-base font-semibold leading-snug sm:text-lg">
            <Link
              to={`/bundles/${bundle.id}`}
              className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {name}
            </Link>
          </h2>

          {description && (
            <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted-foreground">{description}</p>
          )}

          {items.length > 0 && (
            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{itemsLabel(items.length, isArabic)}:</span>{' '}
              {previewNames}
              {remaining > 0 && (isArabic ? ` و${remaining} أخرى` : ` and ${remaining} more`)}
            </p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4">
          <p className="text-lg font-semibold tabular-nums">
            {formatPrice(bundle.final_price ?? bundle.price, currency)}
          </p>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to={`/bundles/${bundle.id}`}>{isArabic ? 'التفاصيل' : 'Details'}</Link>
            </Button>
            <Button
              size="sm"
              className="gap-1.5"
              disabled={isMutating}
              onClick={() => addItem({ bundle, quantity: 1 })}
            >
              <ShoppingCart className="size-4" aria-hidden="true" />
              {isArabic ? 'أضف' : 'Add'}
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

/* ---------- detail page ---------- */

function BundleDetails({ bundle, lang, currency, addItem, isMutating }) {
  const isArabic = lang === 'ar'
  const name = getBundleName(bundle, lang)
  const description = parseLocalizedText(bundle.description, lang)
  const items = Array.isArray(bundle.bundle_items) ? bundle.bundle_items : []
  const BackIcon = isArabic ? ChevronRight : ChevronLeft

  return (
    <div className="space-y-8">
      <Link
        to="/bundles"
        className="inline-flex items-center gap-1 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <BackIcon className="size-4" aria-hidden="true" />
        {isArabic ? 'كل الباقات' : 'All bundles'}
      </Link>

      <section className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
          <BundleImage bundle={bundle} lang={lang} />
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{name}</h1>
          {items.length > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">{itemsLabel(items.length, isArabic)}</p>
          )}

          {description && (
            <p className="mt-5 max-w-prose whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
              {description}
            </p>
          )}

          <div className="mt-8 rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{isArabic ? 'سعر الباقة' : 'Bundle price'}</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
              {formatPrice(bundle.final_price ?? bundle.price, currency)}
            </p>
            <Button
              size="lg"
              className="mt-5 w-full gap-2"
              disabled={isMutating}
              onClick={() => addItem({ bundle, quantity: 1 })}
            >
              <ShoppingCart className="size-4" aria-hidden="true" />
              {isArabic ? 'أضف إلى السلة' : 'Add to cart'}
            </Button>
          </div>
        </div>
      </section>

      {items.length > 0 && (
        <section aria-labelledby="bundle-contents">
          <h2 id="bundle-contents" className="text-lg font-semibold">
            {isArabic ? 'محتويات الباقة' : 'What’s included'}
          </h2>
          <ul className="mt-4 divide-y overflow-hidden rounded-xl border bg-card">
            {items.map((item, index) => {
              const itemName = getItemName(item, lang)
              const itemImage = item.product?.image ?? item.image

              return (
                <li key={getItemKey(item, index)} className="flex items-center gap-4 p-3 sm:p-4">
                  {itemImage ? (
                    <img src={itemImage} alt="" loading="lazy" className="size-14 shrink-0 rounded-lg border bg-muted object-cover" />
                  ) : (
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-lg border bg-muted text-muted-foreground">
                      <Package className="size-5" aria-hidden="true" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1 truncate text-sm font-medium sm:text-base">{itemName}</span>
                  <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                    ×{Number(item.quantity) > 0 ? item.quantity : 1}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}

/* ---------- page ---------- */

export function BundlesPage() {
  const { id } = useParams()
  const [searchTerm, setSearchTerm] = useState('')
  const lang = useLocaleStore((state) => state.lang)
  const { addItem, isMutating } = useCart()
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const isArabic = lang === 'ar'

  const listQuery = useGet({
    queryKey: ['bundles', searchTerm],
    url: ENDPOINTS.products.bundles,
    params: {
      page: 1,
      limit: 50,
      search: searchTerm.trim() || undefined,
    },
    enabled: !id,
  })
  const detailQuery = useGet({
    queryKey: ['bundle', id],
    url: id ? ENDPOINTS.products.bundle(id) : undefined,
    enabled: Boolean(id),
  })

  const isLoading = id ? detailQuery.isLoading : listQuery.isLoading
  const detailCandidate = detailQuery.data?.bundle
    ?? detailQuery.data?.data?.bundle
    ?? detailQuery.data?.data
    ?? detailQuery.data
  const bundle = detailCandidate
    && typeof detailCandidate === 'object'
    && !Array.isArray(detailCandidate)
    && (detailCandidate.id || detailCandidate._id || detailCandidate.name || detailCandidate.names)
    ? detailCandidate
    : null
  const bundles = Array.isArray(listQuery.data?.bundles) ? listQuery.data.bundles : []

  if (isLoading) return <BundleSkeleton detail={Boolean(id)} />

  if (id) {
    if (detailQuery.isError || !bundle) {
      return (
        <EmptyBundles
          lang={lang}
          detail
          onRetry={detailQuery.isError ? () => detailQuery.refetch() : undefined}
        />
      )
    }

    return (
      <BundleDetails
        bundle={bundle}
        lang={lang}
        currency={currency}
        addItem={addItem}
        isMutating={isMutating}
      />
    )
  }

  if (listQuery.isError) {
    return <EmptyBundles lang={lang} onRetry={() => listQuery.refetch()} />
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {isArabic ? 'الباقات' : 'Bundles'}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {isArabic
              ? 'مجموعات منتجات جاهزة بسعر واحد.'
              : 'Ready-made sets of products at one price.'}
          </p>
        </div>
        {bundles.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {isArabic
              ? `${bundles.length} ${bundles.length === 1 ? 'باقة' : 'باقات'}`
              : `${bundles.length} ${bundles.length === 1 ? 'bundle' : 'bundles'}`}
          </p>
        )}
      </header>

      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder={isArabic ? 'ابحث عن باقة' : 'Search bundles'}
          aria-label={isArabic ? 'البحث عن الباقات' : 'Search bundles'}
          className="pl-9"
        />
      </div>

      {bundles.length === 0 ? (
        <EmptyBundles lang={lang} />
      ) : (
        <section
          aria-label={isArabic ? 'الباقات المتاحة' : 'Available bundles'}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {bundles.map((item) => (
            <BundleCard
              key={item.id}
              bundle={item}
              lang={lang}
              currency={currency}
              addItem={addItem}
              isMutating={isMutating}
            />
          ))}
        </section>
      )}
    </div>
  )
}