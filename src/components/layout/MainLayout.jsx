import { Loader2, Store } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { StorefrontTemplate } from '@/components/templates/StorefrontTemplate'
import { useGet } from '@/hooks/useGet'
import { useSiteConfig } from '@/hooks/useSiteConfig'
import { ENDPOINTS } from '@/lib/endpoints'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useStoreStatusStore } from '@/stores/useStoreStatusStore'
import { Navbar } from './Navbar'
import { StoreUnavailableView } from './StoreUnavailableView'

const CURRENT_YEAR = new Date().getFullYear()

export function MainLayout() {
  const { data: siteConfig } = useSiteConfig()
  const themeQuery = useGet({
    queryKey: ['theme'],
    url: ENDPOINTS.storefront.theme,
  })
  const lang = useLocaleStore((state) => state.lang)
  const blockedState = useStoreStatusStore((state) => state.blockedState)
  const footer = siteConfig?.footer
  const location = useLocation()
  const themeName = themeQuery.data?.theme?.name

  if (themeQuery.isLoading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-background text-muted-foreground"
        role="status"
        aria-label="Loading storefront theme"
      >
        <Loader2 className="size-6 animate-spin" />
      </div>
    )
  }

  return (
    <StorefrontTemplate name={themeName}>
      <Navbar themeName={themeName} />

      <main className="black-template-main mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {blockedState ? (
          <StoreUnavailableView blockedState={blockedState} />
        ) : (
          <div key={`${location.pathname}-${lang}`} className="page-enter black-template-page">
            <Outlet />
          </div>
        )}
      </main>

      <footer className="black-template-footer border-t bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
          <div className="space-y-3 lg:col-span-2">
            <Link to="/" className="group flex items-center gap-2 font-bold">
              {siteConfig?.logo ? (
                <img
                  src={siteConfig.logo}
                  alt={siteConfig.storeName}
                  className="size-9 rounded-md object-contain"
                />
              ) : (
                <Store className="size-5 text-primary transition-transform duration-300 group-hover:-rotate-12" />
              )}
              <span className="text-lg">{siteConfig?.storeName || 'WegoStores'}</span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">{footer?.description}</p>
            {footer?.contact && (
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>{footer.contact.email}</p>
                <p>{footer.contact.phone}</p>
                {footer.contact.mapUrl ? (
                  <a
                    href={footer.contact.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block transition-colors hover:text-primary hover:underline"
                  >
                    {footer.contact.address}
                  </a>
                ) : (
                  <p>{footer.contact.address}</p>
                )}
              </div>
            )}
          </div>

          {(footer?.columns || []).map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-foreground rtl:hover:-translate-x-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t bg-muted/40 py-4 text-center text-xs text-muted-foreground">
          © {CURRENT_YEAR} {siteConfig?.storeName || 'WegoStores'}. All rights reserved.
        </div>
      </footer>
    </StorefrontTemplate>
  )
}

