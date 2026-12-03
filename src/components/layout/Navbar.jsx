import { useState } from 'react'
import {
  Globe,
  Heart,
  MapPin,
  Menu,
  Moon,
  ShoppingBag,
  Store,
  Sun,
  User,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Link, NavLink } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useCart, useSiteConfig } from '@/hooks'
import { resolveSubdomain } from '@/lib/tenant'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCartStore } from '@/stores/useCartStore'
import { useLocaleStore } from '@/stores/useLocaleStore'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: siteConfig } = useSiteConfig()
  const { itemCount } = useCart()
  const wishlistCount = useCartStore((state) => state.wishlist.length)
  const { customer, logout } = useAuthStore()
  const { lang, toggleLang } = useLocaleStore()
  const { resolvedTheme, setTheme } = useTheme()

  const navLinks = siteConfig?.navigation || []
  const announcement = siteConfig?.announcementBar
  const activeSubdomain = resolveSubdomain()
  const brandTitle =
    siteConfig?.storeName && siteConfig.storeName !== 'WegoStores'
      ? siteConfig.storeName
      : activeSubdomain || 'WegoStores'

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      {announcement?.enabled && (
        <div className="border-b bg-primary px-4 py-1.5 text-center text-xs font-medium text-primary-foreground">
          <span>{announcement.text} </span>
          {announcement.ctaLabel && (
            <Link to={announcement.ctaHref || '/offers'} className="underline underline-offset-4">
              {announcement.ctaLabel}
            </Link>
          )}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={lang === 'ar' ? 'right' : 'left'}>
              <SheetHeader>
                <SheetTitle>{siteConfig?.storeName || 'WegoStores'}</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-2">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium ${
                        isActive ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    {item.badge && <Badge variant="secondary">{item.badge}</Badge>}
                  </NavLink>
                ))}
                {customer && (
                  <>
                    <NavLink
                      to="/orders"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                    >
                      <ShoppingBag className="size-4" />
                      My Orders
                    </NavLink>
                    <NavLink
                      to="/addresses"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                    >
                      <MapPin className="size-4" />
                      My Addresses
                    </NavLink>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>

          <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
            {siteConfig?.logo ? (
              <img
                src={siteConfig.logo}
                alt={brandTitle}
                className="size-8 rounded-md object-contain"
              />
            ) : (
              <Store className="size-5 text-primary" />
            )}
            <span className="text-lg capitalize">{brandTitle}</span>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 transition-colors ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                <span>{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                    {item.badge}
                  </Badge>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLang}
            aria-label="Switch language"
            className="gap-1.5 px-2.5 text-xs font-semibold uppercase"
          >
            <Globe className="size-4" />
            <span>{lang}</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link to="/categories?wishlist=true" className="gap-1.5">
              <Heart className="size-4" />
              <span>{wishlistCount}</span>
            </Link>
          </Button>

          {customer && (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
                <Link to="/orders" className="gap-1.5">
                  <ShoppingBag className="size-4" />
                  <span>Orders</span>
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
                <Link to="/addresses" className="gap-1.5">
                  <MapPin className="size-4" />
                  <span>Addresses</span>
                </Link>
              </Button>
            </>
          )}

          <Button variant="outline" size="sm" asChild>
            <Link to="/cart" className="relative gap-2">
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <Badge className="ml-0.5 h-5 min-w-5 justify-center px-1.5 text-xs">
                  {itemCount}
                </Badge>
              )}
            </Link>
          </Button>

          {customer ? (
            <Button variant="ghost" size="sm" onClick={logout}>
              Sign out ({customer.name?.split(' ')[0] || 'Account'})
            </Button>
          ) : (
            <Button size="sm" asChild>
              <Link to="/login" className="gap-1.5">
                <User className="size-4" />
                <span className="hidden sm:inline">Sign in</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
