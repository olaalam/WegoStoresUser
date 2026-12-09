const BLACK_TEMPLATE_STYLES = String.raw`/* ---------- Black fashion storefront template ---------- */

[data-theme-name="black"] {
  --background: #fff;
  --foreground: #090909;
  --card: #fff;
  --card-foreground: #090909;
  --popover: #fff;
  --popover-foreground: #090909;
  --primary: #000;
  --primary-foreground: #fff;
  --secondary: #f1f1f1;
  --secondary-foreground: #111;
  --muted: #f1f1f1;
  --muted-foreground: #737373;
  --accent: #ececec;
  --accent-foreground: #111;
  --border: #e7e7e7;
  --input: #e5e5e5;
  --ring: #333;
  --radius: 0.9rem;
  color-scheme: light;
}

[data-theme-name="black"] header.sticky {
  border-color: #ededed;
  background: rgb(255 255 255 / 96%);
  box-shadow: none;
}

[data-theme-name="black"] .black-template-header-inner {
  gap: clamp(0.75rem, 2vw, 2rem);
}

[data-theme-name="black"] .black-template-wordmark {
  text-transform: uppercase;
}

.black-template-mobile-menu {
  --background: #fff;
  --foreground: #090909;
  --card: #fff;
  --card-foreground: #090909;
  --popover: #fff;
  --popover-foreground: #090909;
  --primary: #000;
  --primary-foreground: #fff;
  --secondary: #f1f1f1;
  --secondary-foreground: #111;
  --muted: #f1f1f1;
  --muted-foreground: #737373;
  --accent: #ececec;
  --accent-foreground: #111;
  --border: #e7e7e7;
  --input: #e5e5e5;
  --ring: #333;
  color-scheme: light;
  border-color: #e7e7e7;
  background: #fff;
  color: #090909;
}

.black-template-mobile-menu nav a[aria-current="page"] {
  background: #f1f0ef;
  color: #090909;
}

.black-template-mobile-menu nav a:not([aria-current="page"]):hover {
  background: #f7f7f7;
}

.black-template-mobile-menu-header {
  border-color: #e7e7e7;
  background: #fff;
}

.black-template-mobile-menu-wordmark {
  font-weight: 900;
  letter-spacing: -0.06em;
  text-transform: uppercase;
}

[data-theme-name="black"] .announcement-bar {
  background: #000;
  color: #fff;
  animation: none;
}

[data-theme-name="black"] .black-template-main {
  padding-top: 2rem;
  padding-bottom: 3rem;
}

[data-theme-name="black"] .black-template-page h1,
[data-theme-name="black"] .black-template-products-page h1 {
  font-weight: 900;
  letter-spacing: -0.045em;
}

[data-theme-name="black"] .black-template-page input,
[data-theme-name="black"] .black-template-page select,
[data-theme-name="black"] .black-template-page textarea {
  border-radius: 0.65rem;
}

[data-theme-name="black"] .black-template-products-toolbar {
  border-color: #e7e7e7;
  background: rgb(255 255 255 / 96%);
  box-shadow: none;
}

[data-theme-name="black"] .black-template-category-banner {
  border: 0;
  border-radius: 1.25rem;
  box-shadow: none;
}

[data-theme-name="black"] .black-template-offers-hero {
  border-radius: 1.25rem;
  background: #f3f1f0;
  color: #090909;
}

[data-theme-name="black"] .black-template-offers-hero h1 {
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-offers-hero p {
  color: #666;
}

[data-theme-name="black"] .black-template-offers-hero > svg {
  color: rgb(0 0 0 / 7%);
}

[data-theme-name="black"] .black-template-landing {
  position: relative;
  display: flex;
  min-height: 28rem;
  align-items: center;
  overflow: hidden;
  border-radius: 1.5rem;
  background: #f3f1f0;
}

[data-theme-name="black"] .black-template-landing-image {
  position: absolute;
  inset-block: 0;
  inset-inline-end: 0;
  width: 58%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

[data-theme-name="black"] .black-template-landing-copy {
  position: relative;
  z-index: 1;
  width: min(58%, 42rem);
  padding: clamp(1.5rem, 5vw, 4rem);
}

[data-theme-name="black"] .black-template-landing-copy > p {
  margin-bottom: 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
}

[data-theme-name="black"] .black-template-landing-copy h1 {
  margin-bottom: 1.5rem;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 0.98;
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-landing-copy a {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 1.5rem;
  border-radius: 999px;
  background: #000;
  padding: 0.65rem 1.5rem;
  color: #fff;
  font-size: 0.875rem;
  font-weight: 600;
}

[data-theme-name="black"] .black-template-hero {
  border: 0;
  border-radius: 1.5rem;
  box-shadow: none;
}

[data-theme-name="black"] .black-template-hero-slide {
  min-height: 34rem;
  justify-content: center;
  background: transparent;
  padding: clamp(2rem, 6vw, 5rem);
  color: #090909;
}

[data-theme-name="black"] .black-template-hero-image {
  inset: 0;
  width: 100%;
  height: 100%;
  object-position: center;
}

[data-theme-name="black"] .black-template-hero .black-template-hero-overlay {
  inset: 0;
  width: 100%;
  background: linear-gradient(90deg, rgb(0 0 0 / 68%) 0%, rgb(0 0 0 / 38%) 48%, rgb(0 0 0 / 8%) 100%);
}

[data-theme-name="black"] .black-template-hero .black-template-hero-copy {
  color: #fff;
  max-width: 39rem;
}

[data-theme-name="black"] .black-template-hero .black-template-hero-copy p {
  color: rgb(255 255 255 / 84%);
}

[data-theme-name="black"] .black-template-hero .black-template-hero-copy h1 {
  max-width: 14ch;
  font-size: clamp(2.6rem, 5.7vw, 4.7rem);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 0.98;
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-hero .black-template-hero-cta {
  min-width: 13rem;
  min-height: 3.25rem;
  justify-content: center;
  border-radius: 999px;
  background: #fff;
  color: #000;
}

[data-theme-name="black"] .black-template-hero .black-template-hero-secondary {
  border-color: #090909;
  background: transparent;
  color: #090909;
}

[data-theme-name="black"] .black-template-category {
  border: 0;
  border-radius: 1rem;
  background: #f1f0ef;
}

[data-theme-name="black"] .black-template-category > div:first-child {
  background: #f1f0ef;
}

[data-theme-name="black"] .product-card {
  overflow: visible;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

[data-theme-name="black"] .product-card > div:first-child {
  border-radius: 1rem;
  background: #f1f0ef;
}

[data-theme-name="black"] .product-card > div:first-child img {
  padding: 1.25rem;
}

[data-theme-name="black"] .product-card > div:last-child {
  padding-inline: 0;
}

[data-theme-name="black"] .product-card > div:last-child > div:last-child {
  opacity: 1;
}

@media (min-width: 768px) {
  [data-theme-name="black"] .product-card > div:last-child > div:last-child {
    opacity: 0;
    transition: opacity 180ms ease;
  }

  [data-theme-name="black"] .product-card:hover > div:last-child > div:last-child,
  [data-theme-name="black"] .product-card:focus-within > div:last-child > div:last-child {
    opacity: 1;
  }
}

@media (max-width: 640px) {
  [data-theme-name="black"] .black-template-landing {
    min-height: 32rem;
    align-items: flex-end;
  }

  [data-theme-name="black"] .black-template-landing-image {
    inset-block: 0 auto;
    width: 100%;
    height: 68%;
  }

  [data-theme-name="black"] .black-template-landing-copy {
    width: 100%;
    padding: 1.5rem;
  }

  [data-theme-name="black"] .black-template-hero-slide {
    min-height: 37rem;
    justify-content: flex-end;
    padding: 1.5rem;
  }

  [data-theme-name="black"] .black-template-hero-image {
    inset: 0;
    width: 100%;
    height: 100%;
  }

  [data-theme-name="black"] .black-template-hero .black-template-hero-overlay {
    inset: 0;
    width: 100%;
    background: linear-gradient(180deg, rgb(0 0 0 / 18%) 0%, rgb(0 0 0 / 76%) 100%);
  }

  [data-theme-name="black"] .black-template-hero .black-template-hero-copy h1 {
    font-size: clamp(2.2rem, 11vw, 3.2rem);
  }
}

[data-theme-name="black"] .storefront-section-heading {
  padding-inline-start: 0;
  text-transform: uppercase;
}

[data-theme-name="black"] .storefront-section-heading::before {
  display: none;
}

[data-theme-name="black"] .brand-tile {
  border: 0;
  background: transparent;
  box-shadow: none;
}

[data-theme-name="black"] footer {
  background: #f1f0ef;
}

[data-theme-name="black"] .black-template-footer {
  border-color: #e7e7e7;
}

[data-theme-name="black"] .black-template-footer-cta {
  min-height: 8rem;
}

[data-theme-name="black"] .black-template-footer-cta h2 {
  max-width: 34rem;
  line-height: 1.05;
}

[data-theme-name="black"] .black-template-header > div:last-child {
  width: 100%;
  max-width: 80rem;
  margin-inline: auto;
}

[data-theme-name="black"] .black-template-search {
  display: none;
  direction: ltr;
}

[data-theme-name="black"] .black-template-wordmark {
  max-width: 10rem;
  font-size: 1.65rem;
  font-weight: 900;
  letter-spacing: -0.07em;
  text-transform: uppercase;
}

@media (min-width: 1024px) {
  [data-theme-name="black"] .black-template-header > div:last-child {
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(12rem, 24vw, 23rem) auto;
  }

  [data-theme-name="black"] .black-template-header-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(10rem, 18vw) auto;
    gap: clamp(0.75rem, 1.5vw, 1.25rem);
  }

  [data-theme-name="black"] .black-template-search {
    display: flex;
    width: 100%;
    min-width: 0;
    height: 2.75rem;
    align-items: center;
    border-radius: 999px;
    background: #f1f0ef;
    padding-inline: 1rem 0.35rem;
  }

  [data-theme-name="black"] .black-template-search input {
    min-width: 0;
    flex: 1;
    border: 0;
    outline: 0;
    background: transparent;
    font: inherit;
    font-size: 0.8rem;
    text-align: left;
  }

  [data-theme-name="black"] .black-template-secondary-action {
    display: none;
  }

  [data-theme-name="black"] .black-template-search button {
    display: grid;
    width: 2rem;
    height: 2rem;
    flex: 0 0 2rem;
    place-items: center;
    border-radius: 50%;
    background: #fff;
  }
}

[data-theme-name="black"] .black-template-brand-strip {
  border-radius: 1.25rem;
  background: #050505;
  padding: clamp(1.25rem, 3vw, 2rem);
  color: #fff;
}

[data-theme-name="black"] .black-template-brand-strip h2,
[data-theme-name="black"] .black-template-brand-strip a {
  color: #fff;
}

[data-theme-name="black"] .black-template-brand-list {
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  align-items: center;
}

[data-theme-name="black"] .black-template-brand-list > a {
  width: 100%;
  max-width: 16rem;
  justify-self: center;
  color: #fff;
  text-align: center;
}

[data-theme-name="black"] .black-template-brand-list .brand-tile {
  min-height: 4.5rem;
  color: #fff;
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-brand-list .brand-tile > div {
  min-height: 4.5rem;
  padding: 0.5rem;
}

[data-theme-name="black"] .black-template-brand-list .brand-tile > div > span:last-child {
  display: none;
}

[data-theme-name="black"] .black-template-home-categories h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 900;
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-category-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

[data-theme-name="black"] .black-template-category {
  position: relative;
  grid-column: span 2;
  aspect-ratio: 1.7;
  min-height: 9rem;
  isolation: isolate;
}

[data-theme-name="black"] .black-template-category::after {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  background: linear-gradient(90deg, rgb(255 255 255 / 92%), transparent 72%);
  content: "";
  pointer-events: none;
}

[data-theme-name="black"] .black-template-category > div:first-child {
  position: absolute;
  inset: 0;
  height: 100%;
}

[data-theme-name="black"] .black-template-category > div:last-child {
  position: absolute;
  inset-block-start: 1rem;
  inset-inline-start: 1rem;
  z-index: 2;
  max-width: 70%;
  padding: 0;
  font-size: clamp(1rem, 2vw, 1.5rem);
}

[data-theme-name="black"] .black-template-category > div:last-child p {
  white-space: normal;
}

[data-theme-name="black"] .black-template-category-grid > a:nth-child(4n + 2),
[data-theme-name="black"] .black-template-category-grid > a:nth-child(4n + 3) {
  grid-column: span 2;
}

[data-theme-name="black"] .black-template-product-feed h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 900;
}

[data-theme-name="black"] .black-template-product-feed .storefront-stagger {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

[data-theme-name="black"] .product-card {
  gap: 0;
}

[data-theme-name="black"] .product-card .black-template-product-meta {
  order: 2;
  margin-top: 0.7rem;
}

[data-theme-name="black"] .product-card .black-template-product-brand {
  display: none;
}

[data-theme-name="black"] .product-card h3 {
  order: 1;
  min-height: 0;
  font-size: 0.95rem;
  font-weight: 600;
}

[data-theme-name="black"] .product-card > div:last-child > div:nth-last-child(2) {
  order: 3;
  margin-top: 0.3rem;
  font-size: 1.1rem;
}

[data-theme-name="black"] .product-card > div:first-child {
  aspect-ratio: 1 / 1;
}

[data-theme-name="black"] .black-template-product-page h1,
[data-theme-name="black"] .black-template-cart h1 {
  font-weight: 900;
  letter-spacing: -0.04em;
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-product-layout {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
}

[data-theme-name="black"] .black-template-product-image {
  border: 0;
  border-radius: 1.25rem;
  background: #f1f0ef;
}

[data-theme-name="black"] .black-template-product-image img {
  padding: clamp(1rem, 4vw, 3rem);
}

[data-theme-name="black"] .black-template-product-gallery ul button {
  border-radius: 0.8rem;
  background: #f1f0ef;
}

[data-theme-name="black"] .black-template-product-info > h1 {
  font-size: clamp(1.8rem, 3.2vw, 3rem);
  line-height: 1.05;
}

[data-theme-name="black"] .black-template-product-price > span:first-child {
  font-size: clamp(1.8rem, 3vw, 2.5rem);
}

[data-theme-name="black"] .black-template-product-info fieldset button {
  min-width: 3.5rem;
  border-radius: 999px;
}

[data-theme-name="black"] .black-template-reviews {
  border-top: 1px solid #e7e7e7;
  padding-top: 2rem;
}

[data-theme-name="black"] .black-template-reviews h2 {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
}

[data-theme-name="black"] .black-template-review-card {
  min-height: 10rem;
  border-radius: 1rem;
  padding: 1.25rem;
}

[data-theme-name="black"] .black-template-cart {
  gap: 1.25rem;
}

[data-theme-name="black"] .black-template-cart-item,
[data-theme-name="black"] .black-template-order-summary {
  border-radius: 1rem;
  box-shadow: none;
}

[data-theme-name="black"] .black-template-cart-item img {
  border-radius: 0.75rem;
  background: #f1f0ef;
}

[data-theme-name="black"] .black-template-order-summary {
  position: sticky;
  top: 6rem;
}

[data-theme-name="black"] .black-template-products-page > header h1,
[data-theme-name="black"] .black-template-catalog-heading h1 {
  font-weight: 900;
  text-transform: uppercase;
}

[data-theme-name="black"] .black-template-products-toolbar {
  border-radius: 1rem;
}

[data-theme-name="black"] .black-template-catalog {
  display: grid;
  grid-template-columns: minmax(13rem, 17rem) minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(1.25rem, 3vw, 2rem);
  row-gap: 1.5rem;
  direction: ltr;
}

[data-theme-name="black"] .black-template-catalog > * {
  margin-block-start: 0;
}

[data-theme-name="black"] .black-template-category-banner,
[data-theme-name="black"] .black-template-catalog-heading {
  grid-column: 1 / -1;
}

[data-theme-name="black"] .black-template-category-banner {
  border: 0;
  border-radius: 1.25rem;
  box-shadow: none;
}

[data-theme-name="black"] .black-template-catalog-sidebar {
  position: sticky;
  grid-column: 1;
  grid-row: 2;
  top: 6rem;
  margin: 0;
  border: 1px solid #e7e7e7;
  border-radius: 1rem;
  background: #fff;
  padding: 1rem;
  box-shadow: none;
}

[data-theme-name="black"] .black-template-filter-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e7e7e7;
  font-weight: 700;
}

[data-theme-name="black"] .black-template-catalog-sidebar > div:first-of-type {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

[data-theme-name="black"] .black-template-catalog-sidebar > div:first-of-type > div:last-child {
  width: 100%;
}

[data-theme-name="black"] .black-template-category-nav {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  margin: 0;
  overflow: visible;
  padding: 0.5rem 0;
}

[data-theme-name="black"] .black-template-category-nav button {
  justify-content: flex-start;
  border: 0;
  background: transparent;
  padding-inline: 0.2rem;
  color: #666;
}

[data-theme-name="black"] .black-template-category-nav button[aria-pressed="true"] {
  color: #000;
  font-weight: 700;
}

[data-theme-name="black"] .black-template-price-filter {
  display: grid;
  gap: 0.65rem;
  border-top: 1px solid #e7e7e7;
  padding-top: 1rem;
}

[data-theme-name="black"] .black-template-price-filter legend {
  padding-top: 0.75rem;
  font-weight: 700;
}

[data-theme-name="black"] .black-template-price-filter input {
  width: 100%;
  accent-color: #000;
  direction: ltr;
}

[data-theme-name="black"] .black-template-catalog-results {
  grid-column: 2;
  grid-row: 2;
  min-width: 0;
}

[data-theme-name="black"] .black-template-catalog-results > .grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem 1rem;
}

@media (max-width: 900px) {
  [data-theme-name="black"] .black-template-product-feed .storefront-stagger {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  [data-theme-name="black"] .black-template-catalog {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="black"] .black-template-catalog > * {
    grid-column: 1;
    grid-row: auto;
  }

  [data-theme-name="black"] .black-template-catalog-sidebar {
    position: static;
  }

  [data-theme-name="black"] .black-template-catalog-results > .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  [data-theme-name="black"] .black-template-brand-list {
    grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
  }

  [data-theme-name="black"] .black-template-category-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  [data-theme-name="black"] .black-template-category {
    grid-column: span 2;
    min-height: 8rem;
  }

  [data-theme-name="black"] .black-template-product-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="black"] .black-template-product-gallery {
    position: static;
  }

  [data-theme-name="black"] .black-template-category-nav {
    flex-direction: row;
    overflow: auto;
  }
}`

function TemplateFrame({ name, children }) {
  return (
    <div
      data-theme-name={name}
      className={`storefront-template storefront-template--${name} flex min-h-screen flex-col bg-background text-foreground`}
    >
      {children}
    </div>
  )
}

function DefaultTemplate({ children }) {
  return <TemplateFrame name="default">{children}</TemplateFrame>
}

function BlackTemplate({ children }) {
  return (
    <TemplateFrame name="black">
      <style>{BLACK_TEMPLATE_STYLES}</style>
      {children}
    </TemplateFrame>
  )
}

const STOREFRONT_TEMPLATES = Object.freeze({
  default: DefaultTemplate,
  black: BlackTemplate,
})

export function StorefrontTemplate({ name, children }) {
  const templateName = typeof name === 'string' ? name.trim().toLowerCase() : ''
  const Template = STOREFRONT_TEMPLATES[templateName] || DefaultTemplate

  return <Template>{children}</Template>
}
