# User Search API

The public user endpoints accept an optional `search` query parameter.
Search terms are trimmed, and matching is case-insensitive.

## Endpoints

| Method | Endpoint | Search fields |
|---|---|---|
| `GET` | `/api/user/categories` | `category.name` (localized JSON) |
| `GET` | `/api/user/categories/featured` | `category.name` (localized JSON) |
| `GET` | `/api/user/brands` | `brand.name` |
| `GET` | `/api/user/brands/featured` | `brand.name` |
| `GET` | `/api/user/products` | `products.name`, `products.description` (localized JSON), `products.code`, `products.scan_code` |
| `GET` | `/api/user/products/flash-discounts` | `products.name`, `products.description`, `flash_discount.name` (localized JSON), `products.code`, `products.scan_code` |
| `GET` | `/api/user/products/bundles` | `bundles.name`, `bundles.description` (localized JSON) |

## Query parameters

| Parameter | Type | Required | Default | Description |
|---|---|---:|---:|---|
| `lang` | string | No | First active language | Response language |
| `page` | number | No | `1` | Page number |
| `limit` | number | No | `10` | Items per page |
| `search` | string | No | - | Case-insensitive search term |
| `category_id` | UUID | No | - | Products filter for `/api/user/products` |

The `search` parameter is applied to both the count query and the data query,
so `pagination.total` and `pagination.totalPages` remain accurate.

## Examples

```text
GET /api/user/categories?lang=ar&page=1&limit=8&search=ملابس
GET /api/user/brands?lang=ar&page=1&limit=8&search=nike
GET /api/user/products?lang=ar&page=1&limit=12&search=iphone
GET /api/user/products/flash-discounts?lang=ar&page=1&limit=8&search=عرض
GET /api/user/products/bundles?lang=ar&page=1&limit=50&search=عرض
```

All endpoints are `GET` requests and use the tenant subdomain from the Host or
the `x-subdomain` header. They do not require an Authorization token.
