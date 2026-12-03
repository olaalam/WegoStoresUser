# Product Reviews

## Product ratings

When `settings.review_active === true`, public product lists and details include
`rate`, calculated from customer reviews.

No `rate` field is returned when reviews are disabled.

## Product detail

`GET /api/user/products/:id`

The optional customer token controls `can_review`.

`can_review` is `true` only when:

- the customer is authenticated
- product reviews are active
- the customer has not reviewed the product
- the customer has a `delivered` order containing the product

## Submit review

`POST /api/user/products/review`

Authentication is required.

```json
{
  "product_id": "11111111-2222-3333-4444-555555555555",
  "rate": 5
}
```

`rate` must be from `1` to `5`.

The frontend hides the review form unless `can_review === true`.
