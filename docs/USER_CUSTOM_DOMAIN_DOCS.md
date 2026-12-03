# Custom Domain Tenant Resolution

The storefront supports wildcard subdomains and custom domains.

## Tenant detection

- Query parameter: `?subdomain=ahmed`
- Wildcard host: `ahmed.wegostores.com`
- Local wildcard host: `ahmed.localhost`
- Custom domain: `myshop.com`

## API headers

Wildcard subdomains send:

```text
x-subdomain: ahmed
```

Custom domains send:

```text
x-custom-domain: myshop.com
Origin: https://myshop.com
```

The backend resolves the merchant from `central.users.custom_domain` and connects
requests to the merchant tenant database.

## API configuration

For wildcard domains, configure:

```env
VITE_API_URL=https://api-{subdomain}.wegostores.com/api
VITE_ROOT_DOMAIN=wegostores.com
VITE_SUBDOMAIN=ahmed
```

For custom domains, configure a shared API base:

```env
VITE_API_BASE_URL=https://api.wegostores.com/api
VITE_ROOT_DOMAIN=wegostores.com
```
