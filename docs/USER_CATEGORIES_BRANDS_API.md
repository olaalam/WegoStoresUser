# Featured Categories and Brands APIs

## Featured categories

`GET /api/user/categories/featured`

Query parameters:

| Parameter | Default | Description |
|---|---:|---|
| `page` | `1` | Page number |
| `limit` | `10` | Page size |
| `lang` | - | Preferred category name language |

Returns categories where `featured === true`, ordered by `order_number`.

## Featured brands

`GET /api/user/brands/featured`

Query parameters:

| Parameter | Default | Description |
|---|---:|---|
| `page` | `1` | Page number |
| `limit` | `10` | Page size |

Returns brands where `featured === true`.

Both endpoints use pagination and the public response format of their corresponding
all-items endpoint.
