# WegoStores User Storefront

React + Vite storefront for the WegoStores public tenant APIs.

## Development

```powershell
npm install
npm run dev
```

Build and lint:

```powershell
npm run build
npm run lint
```

## API configuration

The Axios client sends public requests to `/api/user` and adds:

- `x-subdomain`: resolved tenant subdomain
- `lang`: current storefront language

The API template can be configured with `VITE_API_URL` or `VITE_API_BASE_URL`.
The storefront is API-only: it does not use static product, order, CMS, or
cart fallback data.

For custom domains, set `VITE_API_BASE_URL` to the shared storefront API base
(for example `https://api.wegostores.com/api`). Requests use `x-custom-domain`
and the browser `Origin` header so the backend can resolve the tenant.

## Theme and sections APIs

- `GET /api/user/theme`
- `GET /api/user/sections?page=1&limit=10&lang=ar`

The APIs use `useThemeAndSections()` in `src/hooks/useThemeAndSections.js`.
The home page renders active sections through `DynamicSectionRenderer`.
`theme.name` selects a storefront template from `src/components/templates/`;
the `black`, `blue`, and `new` templates style the shared shell and all
storefront routes.

See [User Theme and Sections API documentation](docs/USER_THEMES_SECTIONS_DOCS.md).

## Customer orders

- `GET /api/user/orders`
- `GET /api/user/orders/:id`

Authenticated customers can view order history at `/orders` and order details through
`/order-tracking/:orderId`.

See [User Orders API documentation](docs/USER_ORDERS_DOCS.md).

## Public contact API

The contact page submits `f_name`, `l_name`, `phone`, `email`, `title`, and `message`
to `POST /api/user/contacts`.

See [User Contact API documentation](docs/USER_CONTACT_DOCS.md).

## Order ratings

Delivered customer orders can be rated from 1 to 5 with an optional comment:
`POST /api/user/orders/rate`.

See [User Order Rating API documentation](docs/USER_ORDERS_RATING_DOCS.md).

## Public store settings

`useSiteConfig()` loads `GET /api/user/settings` for the tenant brand name, logo,
address, map URL, WhatsApp, and social links.

See [Settings User API documentation](docs/SETTINGS_USER_API.md).

## Automatic payment methods

Checkout supports manual receipt-based methods and online gateways from
`GET /api/user/lookups/payment-methods`.

Cities, zones, and payment methods are loaded from the User Lookups API.
See [User Lookups API documentation](docs/USER_LOOKUPS_API.md) and
[Automatic Payment Methods API documentation](docs/AUTO_PAYMENT_METHODS_API.md).

## Upsaling and stock validation

Product pages load recommendations from `/api/user/products/upsaling/:product_id`.
Cart and checkout rely on the backend for stock validation, and `400` stock errors
are shown instead of being replaced by local fallback data.

See [Upsaling and Stock Validation API documentation](docs/USER_UPSALING_STOCK_API.md).

## Featured categories and brands

The category and brand pages include featured-only filters backed by
`GET /api/user/categories/featured` and `GET /api/user/brands/featured`.

See [Featured Categories and Brands API documentation](docs/USER_CATEGORIES_BRANDS_API.md).

## Product reviews

Product cards and details show the average customer rating when enabled.
Delivered customers can submit a 1–5 product rating through
`POST /api/user/products/review` when `can_review` is true.

See [Product Reviews API documentation](docs/USER_PRODUCTS_REVIEWS.md).
