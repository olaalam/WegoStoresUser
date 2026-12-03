# User Order Rating API

## Rate delivered order

`POST /api/user/orders/rate`

Customer authentication is required.

Headers:

| Header | Required | Description |
|---|---:|---|
| `Authorization` | Yes | `Bearer <customer_access_token>` |
| `x-subdomain` | Yes | Tenant subdomain |
| `Content-Type` | Yes | `application/json` |

Body:

| Field | Type | Required | Description |
|---|---|---:|---|
| `order_id` | UUID | Yes | Order being rated |
| `rate` | number | Yes | Integer from `1` to `5` |
| `comment` | string or null | No | Optional customer comment |

Example:

```json
{
  "order_id": "550e8400-e29b-41d4-a716-446655440000",
  "rate": 5,
  "comment": "Excellent product and on-time delivery"
}
```

Success: `200 OK`

```json
{
  "success": true,
  "data": {
    "message": "Order rated successfully",
    "order": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "rate": 5,
      "comment": "Excellent product and on-time delivery"
    }
  }
}
```

Only delivered orders owned by the authenticated customer can be rated.

- `400`: Invalid input or order is not delivered.
- `401`: Invalid or missing token.
- `404`: Order not found or not owned by the customer.

Order lists include `rate` for each order. Order details include `rate` and `comment`.
