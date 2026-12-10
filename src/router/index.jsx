import { Navigate, createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { AboutPage } from '@/pages/AboutPage'
import { AddressesPage } from '@/pages/AddressesPage'
import { BrandDetailsPage } from '@/pages/BrandDetailsPage'
import { BrandsPage } from '@/pages/BrandsPage'
import { BundlesPage } from '@/pages/BundlesPage'
import { CartPage } from '@/pages/CartPage'
import { CategoriesPage } from '@/pages/CategoriesPage'
import { CheckoutPage } from '@/pages/CheckoutPage'
import { ContactPage } from '@/pages/ContactPage'
import { DiscountProductsPage } from '@/pages/DiscountProductsPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProductsPage } from '@/pages/ProductsPage'
import { OffersPage } from '@/pages/OffersPage'
import { OrdersPage } from '@/pages/OrdersPage'
import { OrderTrackingPage } from '@/pages/OrderTrackingPage'
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { RefundsPage } from '@/pages/RefundsPage'
import { ProductDetailsPage } from '@/pages/ProductDetailsPage'
import { SignupPage } from '@/pages/SignupPage'
import { TermsPage } from '@/pages/TermsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },

      // Brands
      { path: 'brands', element: <BrandsPage /> },
      { path: 'brands/:slug', element: <BrandDetailsPage /> },
      { path: 'bundles', element: <BundlesPage /> },
      { path: 'bundles/:id', element: <BundlesPage /> },
      { path: 'brand', element: <Navigate to="/brands" replace /> },
      { path: 'brand/:slug', element: <BrandDetailsPage /> },

      // Categories
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'categories/:slug', element: <CategoriesPage /> },
      { path: 'category', element: <Navigate to="/categories" replace /> },
      { path: 'category/:slug', element: <CategoriesPage /> },

      // Single Product
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:id', element: <ProductDetailsPage /> },
      { path: 'product/:id', element: <ProductDetailsPage /> },

      // Cart, Offers, Checkout, Order Tracking
      { path: 'cart', element: <CartPage /> },
      { path: 'card', element: <Navigate to="/cart" replace /> },
      { path: 'offers', element: <OffersPage /> },
      { path: 'discounts/:discountId', element: <DiscountProductsPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'order-tracking', element: <OrderTrackingPage /> },
      { path: 'order-tracking/:orderNumber', element: <OrderTrackingPage /> },

      // Customer Auth & Addresses
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'addresses', element: <AddressesPage /> },
      { path: 'refunds', element: <RefundsPage /> },

      // Info & Legal CMS Pages
      { path: 'about-us', element: <AboutPage /> },
      { path: 'about', element: <Navigate to="/about-us" replace /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'privacy-policy', element: <PrivacyPolicyPage /> },
      { path: 'terms-and-conditions', element: <TermsPage /> },

      // Fallback
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
