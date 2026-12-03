# Public Store Settings API

`GET /api/user/settings`

This public endpoint does not require authentication.

## Headers

| Header | Required | Description |
|---|---:|---|
| `x-subdomain` | Yes or via host | Tenant subdomain |
| `lang` | No | Preferred language |

## Response

```json
{
  "success": true,
  "data": {
    "settings": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "whatsapp": "+201000000000",
      "instagram": "https://instagram.com/mystore",
      "tiktok": "https://tiktok.com/@mystore",
      "facebook": "https://facebook.com/mystore",
      "brand_name": "My Store",
      "logo": "https://api.example.com/uploads/logo.png",
      "lat": "30.04440000",
      "lng": "31.23570000",
      "address": "Cairo, Egypt",
      "map_url": "https://www.google.com/maps/search/?api=1&query=30.04440000,31.23570000"
    }
  }
}
```

If no settings exist, the API returns:

```json
{
  "success": true,
  "data": {
    "settings": null
  }
}
```

## Frontend usage

`useSiteConfig()` loads the public settings and merges them into:

- `storeName`
- `logo`
- `socialLinks`
- `footer.contact.address`
- `footer.contact.phone`
- `mapUrl`
