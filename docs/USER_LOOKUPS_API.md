# User Lookups API

The storefront loads city, zone, and payment lookup data from these endpoints.
Requests send `Accept-Language: ar` or `Accept-Language: en`; lookup requests do
not send a `lang` query parameter.

| Data | Endpoint | Query parameters |
|---|---|---|
| Active cities | `GET /api/user/lookups/cities` | None |
| Active zones | `GET /api/user/lookups/zones` | Optional `city_id` |
| Payment methods and gateways | `GET /api/user/lookups/payment-methods` | None |

The API response envelope is unwrapped by the shared Axios client. The
corresponding response data contains `cities`, `zones`, or `payment_methods` and
`auto_payment_methods`.

The checkout renders manual payment methods and automatic methods from these
arrays. Cash on delivery is handled as an automatic method with
`default_name: "cash"`.
