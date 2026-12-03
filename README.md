# WegoStores User Storefront

React + Vite storefront for the WegoStores public tenant APIs.

## Development

```powershell
npm install
npm run dev
```

Build and lint:

```powershell
npm run build
npm run lint
```

## API configuration

The Axios client sends public requests to `/api/user` and adds:

- `x-subdomain`: resolved tenant subdomain
- `lang`: current storefront language

The API template can be configured with `VITE_API_URL` or `VITE_API_BASE_URL`.
Set `VITE_ENABLE_API_FALLBACK=true` to enable static fallback data for development.

## Theme and sections APIs

- `GET /api/user/theme`
- `GET /api/user/sections?page=1&limit=10&lang=ar`

The APIs use `useThemeAndSections()` in `src/hooks/useThemeAndSections.js`.
The home page renders active sections through `DynamicSectionRenderer`.

See [User Theme and Sections API documentation](docs/USER_THEMES_SECTIONS_DOCS.md).
