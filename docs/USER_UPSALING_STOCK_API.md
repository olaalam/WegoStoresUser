# User Upsaling and Stock Validation

## Upsaling products

`GET /api/user/products/upsaling/:product_id`

Query parameter:

| Parameter | Type | Description |
|---|---|---|
| `lang` | string | Preferred product name language |

Success:

```json
{
  "success": true,
  "data": {
    "recomm_products_ids": [
      {
        "id": "22222222-2222-2222-2222-222222222222",
        "name": "Jeans"
      }
    ]
  }
}
```

Only published recommended products are returned. The frontend fetches each
recommendation's detail and renders it as a product card.

## Cart stock validation

The backend validates stock for:

- `POST /api/user/cart/items`
- `PUT /api/user/cart/items/:id`

For a variant product, `value_ids` identify `productValues.quantity`.
For a product without variants, `products.stock` is checked.

Frontend fallback data must not mask `400 Bad Request` stock errors.
Stock errors are shown directly to the customer.

Example:

```text
Insufficient stock for "Cotton T-Shirt". Available stock: 3
```

## Checkout stock validation

`POST /api/user/checkout` validates all cart items before order creation,
payment initialization, or shipping creation.
