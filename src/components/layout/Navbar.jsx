import { useEffect, useMemo, useState } from 'react'
import {
  ChevronDown,
  Globe,
  Heart,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Package,
  RotateCcw,
  Search,
  ShoppingBag,
  Store,
  Sun,
  User,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useCart, useSiteConfig } from '@/hooks'
import { cn } from '@/lib/utils'
import { resolveSubdomain } from '@/lib/tenant'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCartStore } from '@/stores/useCartStore'
import { useLocaleStore } from '@/stores/useLocaleStore'

const COPY = {
  en: {
    home: 'Home', categories: 'Categories', brands: 'Brands', more: 'More',
    cart: 'Cart', signIn: 'Sign in', signOut: 'Sign out', orders: 'My orders', refunds: 'My refunds',
    addresses: 'My addresses', profile: 'My profile', wishlist: 'Wishlist', menu: 'Open menu',
    account: 'Account menu', language: 'Switch language', theme: 'Toggle color theme',
    bundles: 'Bundles',
  },
  ar: {
    home: 'الرئيسية', categories: 'الفئات', brands: 'الماركات', more: 'المزيد',
    cart: 'السلة', signIn: 'تسجيل الدخول', signOut: 'تسجيل الخروج', orders: 'طلباتي', refunds: 'الاسترجاعات',
    addresses: 'عناويني', profile: 'ملفي الشخصي', wishlist: 'المفضلة', menu: 'فتح القائمة',
    account: 'قائمة الحساب', language: 'تغيير اللغة', theme: 'تغيير المظهر',
    bundles: 'الباقات',
  },
}

/* "/brands/", "/brands?x=1" and "/brands" count as the same destination */
const normalizeHref = (href) => (href || '/').split('?')[0].replace(/\/+$/, '') || '/'

/* Keep core links inline and secondary backend links in More to protect header space. */
const INLINE_LINKS = 4

function CountBadge({ count }) {
  if (!count) return null
  return (
    <span
      key={count}
      aria-hidden="true"
      className="animate-badge-bounce absolute -end-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-primary-foreground ring-2 ring-background"
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

function DesktopLink({ item, className }) {
  return (
    <NavLink
      to={item.href}
      end={normalizeHref(item.href) === '/'}
      className={({ isActive }) =>
        cn(
          'relative flex h-[4.5rem] items-center gap-1.5 px-3 text-sm font-medium whitespace-nowrap transition-colors',
          'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300',
          isActive
            ? 'text-foreground after:scale-x-100'
            : 'text-muted-foreground hover:text-foreground hover:after:scale-x-50',
          'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
          className,
        )
      }
    >
      {item.label}
      {item.badge && (
        <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
          {item.badge}
        </Badge>
      )}
    </NavLink>
  )
}

function MobileLink({ item, onNavigate }) {
  return (
    <NavLink
      to={item.href}
      end={normalizeHref(item.href) === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
          isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted',
        )
      }
    >
      <span>{item.label}</span>
      {item.badge && <Badge variant="secondary">{item.badge}</Badge>}
    </NavLink>
  )
}

export function Navbar({ themeName }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { data: siteConfig } = useSiteConfig()
  const { itemCount } = useCart()
  const wishlistCount = useCartStore((state) => state.wishlist.length)
  const { customer, logout } = useAuthStore()
  const { lang, toggleLang } = useLocaleStore()
  const { resolvedTheme, setTheme } = useTheme()
  const navigate = useNavigate()

  const t = COPY[lang === 'ar' ? 'ar' : 'en']
  const isBlueTemplate = typeof themeName === 'string' && themeName.trim().toLowerCase() === 'blue'
  const isNewTemplate = typeof themeName === 'string' && themeName.trim().toLowerCase() === 'new'
  const announcement = siteConfig?.announcementBar
  const activeSubdomain = resolveSubdomain()
  const brandTitle =
    siteConfig?.storeName && siteConfig.storeName !== 'WegoStores'
      ? siteConfig.storeName
      : activeSubdomain || 'WegoStores'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /*
   * One list for desktop and mobile. The three core pages come first with our own
   * localized labels, then the store's navigation from the backend, skipping anything
   * that points to the same page or has the same label, so nothing appears twice.
   */
  const links = useMemo(() => {
    const base = [
      { href: '/', label: t.home },
      { href: '/categories', label: t.categories },
      { href: '/bundles', label: t.bundles },
      { href: '/brands', label: t.brands },
    ]
    const seenHref = new Set(base.map((l) => normalizeHref(l.href)))
    const seenLabel = new Set(base.map((l) => l.label.trim().toLowerCase()))
    const extra = (siteConfig?.navigation || []).filter((item) => {
      if (!item?.href || !item?.label) return false
      const href = normalizeHref(item.href)
      const label = item.label.trim().toLowerCase()
      if (seenHref.has(href) || seenLabel.has(label)) return false
      seenHref.add(href)
      seenLabel.add(label)
      return true
    })
    return [...base, ...extra]
  }, [siteConfig?.navigation, t])

  const firstName = customer?.name?.split(' ')[0] || ''
  const initial = (customer?.name || customer?.email || 'A').charAt(0).toUpperCase()
  const closeMobile = () => setMobileOpen(false)
  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  const submitSearch = (event) => {
    event.preventDefault()
    const query = searchTerm.trim()
    if (!query) return
    navigate(`/products?search=${encodeURIComponent(query)}`)
    setSearchTerm('')
    setMobileOpen(false)
  }

  return (
    <header
      className={cn(
        'black-template-header sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl transition-shadow duration-300',
        scrolled ? 'shadow-md shadow-slate-950/5' : 'shadow-none',
      )}
    >
      {announcement?.enabled && (
        <div className="announcement-bar px-4 py-2 text-center text-xs font-medium text-primary-foreground">
          <span>{announcement.text} </span>
          {announcement.ctaLabel && (
            <Link
              to={announcement.ctaHref || '/offers'}
              className="font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              {announcement.ctaLabel}
            </Link>
          )}
        </div>
      )}

      <div className="black-template-header-inner mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* ── Left: menu, logo, links ── */}
        <div className="flex min-w-0 items-center gap-2 lg:gap-6">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t.menu}>
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={lang === 'ar' ? 'right' : 'left'}
              className={cn(
                'black-template-mobile-menu flex w-[85vw] max-w-sm flex-col gap-0 p-0',
                isBlueTemplate && 'blue-template-mobile-menu',
                isNewTemplate && 'new-template-mobile-menu',
              )}
            >
              <SheetHeader className="black-template-mobile-menu-header border-b p-5 text-start">
                <SheetTitle className="black-template-mobile-menu-wordmark capitalize">{brandTitle}</SheetTitle>
              </SheetHeader>

              <form
                className="flex items-center gap-2 border-b px-4 py-3"
                role="search"
                onSubmit={submitSearch}
              >
                <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={lang === 'ar' ? 'ابحث عن المنتجات...' : 'Search for products...'}
                  aria-label={lang === 'ar' ? 'ابحث عن المنتجات' : 'Search for products'}
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                />
                <button type="submit" aria-label={lang === 'ar' ? 'بحث' : 'Search'} className="grid size-8 place-items-center rounded-md hover:bg-muted">
                  <Search className="size-4" aria-hidden="true" />
                </button>
              </form>

              <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Main">
                {links.map((item) => (
                  <MobileLink key={item.href} item={item} onNavigate={closeMobile} />
                ))}

                <Separator className="my-3" />

                <NavLink
                  to="/categories?wishlist=true"
                  onClick={closeMobile}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium hover:bg-muted"
                >
                  <span className="flex items-center gap-3"><Heart className="size-5" />{t.wishlist}</span>
                  {wishlistCount > 0 && <Badge variant="secondary">{wishlistCount}</Badge>}
                </NavLink>

                {customer && (
                  <>
                    <NavLink to="/profile" onClick={closeMobile} className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">
                      <User className="size-5" />{t.profile}
                    </NavLink>
                    <NavLink to="/orders" onClick={closeMobile} className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">
                      <Package className="size-5" />{t.orders}
                    </NavLink>
                    <NavLink to="/refunds" onClick={closeMobile} className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">
                      <RotateCcw className="size-5" />{t.refunds}
                    </NavLink>
                    <NavLink to="/addresses" onClick={closeMobile} className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">
                      <MapPin className="size-5" />{t.addresses}
                    </NavLink>
                  </>
                )}
              </nav>

              <div className="space-y-3 border-t p-4">
                {customer ? (
                  <Button variant="outline" className="w-full gap-2" onClick={() => { logout(); closeMobile() }}>
                    <LogOut className="size-4" />{t.signOut}
                  </Button>
                ) : (
                  <Button asChild className="w-full gap-2" onClick={closeMobile}>
                    <Link to="/login"><User className="size-4" />{t.signIn}</Link>
                  </Button>
                )}
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 gap-2 uppercase" onClick={toggleLang}>
                    <Globe className="size-4" />{lang}
                  </Button>
                  <Button variant="outline" size="icon" onClick={toggleTheme} aria-label={t.theme} className="relative">
                    <Sun className="size-4 scale-100 transition-all dark:scale-0" />
                    <Moon className="absolute size-4 scale-0 transition-all dark:scale-100" />
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link to="/" className="flex shrink-0 items-center gap-2.5 font-bold tracking-tight">
            {siteConfig?.logo ? (
              <img src={siteConfig.logo} alt="" className="size-9 rounded-xl object-contain" />
            ) : (
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <Store className="size-[18px]" aria-hidden="true" />
              </span>
            )}
            <span className="black-template-wordmark max-w-32 truncate text-base capitalize sm:max-w-44 sm:text-lg">{brandTitle}</span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {links.slice(0, INLINE_LINKS).map((item) => (
              <DesktopLink key={item.href} item={item} />
            ))}

            {links.length > INLINE_LINKS && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-9 gap-1 px-3 text-sm font-medium text-muted-foreground">
                    {t.more}
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-44">
                  {links.slice(INLINE_LINKS).map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link to={item.href} className="flex items-center justify-between gap-3">
                        {item.label}
                        {item.badge && <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">{item.badge}</Badge>}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>
        </div>

        <form className="black-template-search hidden md:flex" role="search" onSubmit={submitSearch}>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={lang === 'ar' ? 'ابحث عن المنتجات...' : 'Search for products...'}
            aria-label={lang === 'ar' ? 'ابحث عن المنتجات' : 'Search for products'}
          />
          <button type="submit" aria-label={lang === 'ar' ? 'بحث' : 'Search'}>
            <Search className="size-4" aria-hidden="true" />
          </button>
        </form>

        {/* ── Right: actions ── */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <Button variant="ghost" size="sm" onClick={toggleLang} aria-label={t.language} className="black-template-secondary-action hidden gap-1.5 px-2.5 text-xs font-semibold uppercase sm:inline-flex">
            <Globe className="size-4" aria-hidden="true" />
            {lang}
          </Button>

          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={t.theme} className="black-template-secondary-action relative hidden sm:inline-flex">
            <Sun className="size-4 scale-100 transition-all dark:scale-0" />
            <Moon className="absolute size-4 scale-0 transition-all dark:scale-100" />
          </Button>

          <Button variant="ghost" size="icon" asChild className="relative">
            <Link to="/categories?wishlist=true" aria-label={`${t.wishlist}${wishlistCount ? ` (${wishlistCount})` : ''}`}>
              <Heart className="size-[18px]" />
              <CountBadge count={wishlistCount} />
            </Link>
          </Button>

          <Button variant="outline" size="sm" asChild className="relative mx-1 gap-2">
            <Link to="/cart" aria-label={`${t.cart}${itemCount ? ` (${itemCount})` : ''}`}>
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">{t.cart}</span>
              <CountBadge count={itemCount} />
            </Link>
          </Button>

          {customer ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-10 gap-2 rounded-full ps-1 pe-1 md:pe-3" aria-label={t.account}>
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {initial}
                  </span>
                  <span className="hidden max-w-24 truncate text-sm font-medium md:inline">{firstName}</span>
                  <ChevronDown className="hidden size-4 text-muted-foreground md:block" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuLabel className="space-y-0.5">
                  <p className="truncate text-sm font-semibold">{customer.name}</p>
                  {customer.email && <p className="truncate text-xs font-normal text-muted-foreground">{customer.email}</p>}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="gap-2"><User className="size-4" />{t.profile}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/orders" className="gap-2"><Package className="size-4" />{t.orders}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/refunds" className="gap-2"><RotateCcw className="size-4" />{t.refunds}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/addresses" className="gap-2"><MapPin className="size-4" />{t.addresses}</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={logout} className="gap-2 text-destructive focus:text-destructive">
                  <LogOut className="size-4" />{t.signOut}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button size="sm" asChild className="hidden gap-1.5 sm:inline-flex">
              <Link to="/login"><User className="size-4" />{t.signIn}</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}