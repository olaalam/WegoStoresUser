# Automatic Payment Methods

`GET /api/user/lookups/payment-methods` returns manual payment methods and active
automatic payment methods. The request uses the `Accept-Language` header.

## Manual methods

The `payment_methods` array contains receipt-based methods.

Submit them with `multipart/form-data`:

- `payment_method`
- `payment_method_id`
- `receipt`
- Address or guest fields

## Automatic methods

The `auto_payment_methods` array contains enabled online gateways and cash on
delivery:

| `default_name` | Gateway |
|---|---|
| `paymob` | Paymob card payment |
| `paymob_wallet` | Paymob mobile wallet |
| `fawry` | Fawry |
| `gedia` | Geidea |
| `kashier` | Kashier |
| `cash` | Cash on Delivery |

Submit JSON using the fixed `default_name` value:

```json
{
  "payment_method": "paymob_wallet",
  "wallet_phone": "01012345678",
  "address_id": "550e8400-e29b-41d4-a716-446655440000",
  "shiping": "boosta",
  "shiping_price": 50
}
```

Do not send `payment_method_id` or `receipt` for automatic methods.
For `paymob_wallet`, `wallet_phone` is optional and defaults to the customer phone.

Successful checkout may return `payment_url`. The browser should redirect to it.
