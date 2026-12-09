# User Theme and Sections APIs

Public storefront routes for reading the selected theme and active homepage sections.

## Base configuration

- Base prefix: `/api/user`
- Authentication: not required
- Tenant header: `x-subdomain`
- Optional language header/query: `lang`

Store status errors:

- `402 Payment Required`: package limit or upgrade block
- `403 Forbidden`: expired or inactive subscription
- `404 Not Found`: subdomain not found

## Get User Theme

`GET /api/user/theme`

Headers:

| Header | Required | Description |
|---|---:|---|
| `x-subdomain` | Yes | Tenant subdomain, for example `rerestore` |
| `lang` | No | Requested language |

Success response:

```json
{
  "success": true,
  "data": {
    "theme": {
      "id": "660e8400-e29b-41d4-a716-446655440001",
      "name": "Modern Store"
    }
  }
}
```

When no theme is selected:

```json
{
  "success": true,
  "data": {
    "theme": null
  }
}
```

The storefront reads `theme.name` and selects the matching component from
`src/components/templates/StorefrontTemplate.jsx`. The `black` theme is applied
to the shared header, every route, and the footer; unknown names use the default
template. Keep reusable storefront templates in this folder so they can be
copied into the admin project.

## Get User Sections

`GET /api/user/sections`

Headers:

| Header | Required | Description |
|---|---:|---|
| `x-subdomain` | Yes | Tenant subdomain |
| `lang` | No | Requested language |

Query parameters:

| Parameter | Type | Default | Description |
|---|---|---:|---|
| `page` | integer string | `1` | Page number |
| `limit` | integer string | `10` | Number of sections |
| `lang` | string | - | Optional language |

Success response:

```json
{
  "success": true,
  "data": {
    "sections": [
      {
        "id": "770e8400-e29b-41d4-a716-446655440001",
        "name": "hero_banner",
        "data": [
          {
            "title": "Summer Offers",
            "image": "https://api-rerestore.wegostores.com/uploads/banner.png"
          }
        ],
        "status": true
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  }
}
```

Only active sections with `status === true` should be displayed. The project renderer also
guards against `status === false`.

## Frontend usage

```jsx
import { useThemeAndSections } from '@/hooks'

const { theme, sections, pagination, isLoading, isError } =
  useThemeAndSections({ page: 1, limit: 10 })
```

Supported section names include:

- `hero_banner`, `hero_slider`, `hero`
- `features_bar`
- `categories_grid`, `categories`
- `flash_discounts`, `flash_offers`
- `discounts`
- `products_grid`, `products`
- `brands_strip`, `brands`
