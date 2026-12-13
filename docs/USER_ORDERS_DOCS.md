# User Orders APIs

Authenticated customer order history and order details.

## Authentication

All `/api/user/orders` customer routes require:

```text
Authorization: Bearer <customer_jwt_token>
x-subdomain: <tenant_subdomain>
lang: ar
```

## Order history

`GET /api/user/orders`

Query parameters:

| Parameter | Type | Description |
|---|---|---|
| `page` | integer string | Page number; default `1` |
| `limit` | integer string | Page size; default `10` |
| `status` | string | `pending`, `approve`, `reject`, `canceled`, or `returned` |
| `date_from` | date/datetime | Earliest creation date |
| `date_to` | date/datetime | Latest creation date |
| `search` | string | Search by `order_number` |
| `payment_method` | string | Payment method value |
| `payment_method_id` | UUID | Payment method ID |
| `lang` | string | Response language |

Success response:

```json
{
  "success": true,
  "data": {
    "orders": [],
    "pagination": {
      "total": 0,
      "page": 1,
      "limit": 10,
      "totalPages": 0
    }
  }
}
```

Only orders belonging to the authenticated customer are returned. Orders in the `faild`
state are excluded.

## Order details

`GET /api/user/orders/:id`

Path parameter:

| Parameter | Type | Description |
|---|---|---|
| `id` | UUID | Order ID |

Success response:

```json
{
  "success": true,
  "data": {
    "order": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "order_number": 1024,
      "status": "approve",
      "shiping_status": "out_for_delivery",
      "shipping_tracking_number": "123456789",
      "address": {},
      "payment_method_details": {},
      "products": []
    }
  }
}
```

The response includes totals, payment details, delivery address, shipping state/tracking,
and product attributes. `404` is returned if the order does not belong to the customer,
does not exist, or has state `faild`.

## Edit or cancel a pending order

`PUT /api/user/orders/:id` uses the authenticated customer token and accepts an order UUID
or order number. Only orders with status `pending` can be edited or canceled.

For edits, send one or more of `items`, `address_id`, `shiping`, `shiping_price`,
`payment_method`, `payment_method_id`, or `receipt`. Sending `items` replaces the order's
items; each item must include a product or bundle ID and a quantity of at least one.
The backend recalculates totals and stock transactionally. Online-payment orders cannot
be edited. A manual payment method requires a receipt.

To cancel, send only:

```json
{
  "status": "canceled",
  "reject_reason": "Optional cancellation reason"
}
```

Edits and cancellations are available from the authenticated order-tracking details
view while the order is pending.

## Frontend usage

- `ENDPOINTS.orders.list`
- `ENDPOINTS.orders.detail(id)`
- `ENDPOINTS.orders.update(id)`
- `/orders`
- `/order-tracking/:orderNumber`

Supported order status filters are `pending`, `approve`, `reject`, `canceled`,
`returned`, `out_for_deliver`, and `delivered`.
