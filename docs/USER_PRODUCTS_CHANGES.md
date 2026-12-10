# User Products API Changes

## Stock visibility

Product responses may omit `stock` entirely when the store sets `stock_status` to `hide`.

The frontend normalizer marks:

- `stockVisible: true` when `stock` is present
- `stockVisible: false` when `stock` is omitted

Hidden stock shows neutral availability instead of inventing a quantity.

## Best sellers

`GET /api/user/products/best-seller`

Returns up to 10 published products ordered by `seller_count`.

## Featured products

`GET /api/user/products/product-featured`

Query parameters:

| Parameter | Default | Description |
|---|---:|---|
| `page` | `1` | Page number |
| `limit` | `10` | Page size |
| `lang` | - | Preferred language |

Returns published products where `is_featured === true`.

Both endpoints use the same product object format and stock visibility rules as the
other public product APIs.

## Custom labels

Product responses from the user and public product endpoints may include a
`custom_label` string containing the label translated for the active `lang`.
The value is `null` when no custom label is assigned.

The frontend normalizes this field and displays it on product cards, quick view,
and product details. Labels are hidden when the API returns `null`.
