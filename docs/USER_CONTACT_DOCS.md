# User Contact API

## Send contact message

`POST /api/user/contacts`

This is a public endpoint and does not require authentication.

Headers:

| Header | Required | Description |
|---|---:|---|
| `x-subdomain` | Yes | Tenant subdomain |
| `Content-Type` | Yes | `application/json` |

Body:

| Field | Type | Required |
|---|---|---|
| `f_name` | string | Yes, 1-255 characters |
| `l_name` | string | Yes, 1-255 characters |
| `phone` | string | Yes, 1-50 characters |
| `email` | string | Yes, valid email |
| `title` | string | Yes, 1-255 characters |
| `message` | string | Yes |

Example:

```json
{
  "f_name": "rerestore",
  "l_name": "Ali",
  "phone": "01012345678",
  "email": "rerestore@example.com",
  "title": "Product inquiry",
  "message": "Is this product currently available?"
}
```

Success: `201 Created`

```json
{
  "success": true,
  "data": {
    "message": "Contact message sent successfully"
  }
}
```

Rate limit: `429 Too Many Requests` after 3 messages within 5 minutes per IP and subdomain.
