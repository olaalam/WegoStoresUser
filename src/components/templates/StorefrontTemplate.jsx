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
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem 1rem;
  }

  [data-theme-name="black"] .black-template-filter-heading {
    grid-column: 1 / -1;
  }

  [data-theme-name="black"] .black-template-catalog-results > .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  [data-theme-name="black"] .black-template-products-toolbar {
    position: static;
    top: auto;
  }

  [data-theme-name="black"] .black-template-brand-list {
    grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
  }

  [data-theme-name="black"] .black-template-catalog-sidebar {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="black"] .black-template-filter-heading {
    grid-column: 1;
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

const BLUE_TEMPLATE_STYLES = String.raw`/* ---------- Blue megamart storefront template ---------- */

[data-theme-name="blue"] {
  --background: #eaf7fc;
  --foreground: #17283b;
  --card: #fff;
  --card-foreground: #17283b;
  --popover: #fff;
  --popover-foreground: #17283b;
  --primary: #078fbd;
  --primary-foreground: #fff;
  --secondary: #e9f6fb;
  --secondary-foreground: #17435a;
  --muted: #f1f5f7;
  --muted-foreground: #667785;
  --accent: #dff3fa;
  --accent-foreground: #075a7b;
  --border: #e4edf1;
  --input: #d9e8ef;
  --ring: #078fbd;
  --radius: 0.8rem;
  color-scheme: light;
}

[data-theme-name="blue"] header.sticky {
  border-color: #e4edf1;
  background: rgb(255 255 255 / 97%);
  box-shadow: 0 2px 12px rgb(24 70 95 / 5%);
}

[data-theme-name="blue"] .black-template-main {
  max-width: 80rem;
  background: #fff;
  padding-top: 2rem;
  padding-bottom: 3.5rem;
}

[data-theme-name="blue"] .black-template-page {
  min-height: 28rem;
}

[data-theme-name="blue"] .announcement-bar {
  background: #e5f5fb;
  color: #17435a;
  animation: none;
}

[data-theme-name="blue"] .black-template-header-inner {
  gap: 1rem;
}

[data-theme-name="blue"] .black-template-wordmark {
  color: #087ba5;
  font-weight: 800;
}

[data-theme-name="blue"] .black-template-hero {
  border: 0;
  border-radius: 0.85rem;
  box-shadow: none;
}

[data-theme-name="blue"] .black-template-hero-slide {
  min-height: 17rem;
  justify-content: center;
  border-radius: 0.85rem;
  background: linear-gradient(115deg, #1d2b4d 0%, #202c4c 72%, #26365a 100%);
  padding: clamp(1.5rem, 5vw, 3.5rem);
}

[data-theme-name="blue"] .black-template-hero-image {
  inset: 0 0 0 auto;
  width: 58%;
  height: 100%;
  object-position: center;
}

[data-theme-name="blue"] .black-template-hero .black-template-hero-overlay {
  inset: 0;
  width: 100%;
  background: linear-gradient(90deg, #1d2b4d 0%, rgb(29 43 77 / 94%) 42%, rgb(29 43 77 / 15%) 100%);
}

[data-theme-name="blue"] .black-template-hero .black-template-hero-copy {
  max-width: 55%;
}

[data-theme-name="blue"] .black-template-hero .black-template-hero-copy h1 {
  max-width: 15ch;
  font-size: clamp(1.9rem, 4vw, 3.25rem);
  font-weight: 750;
  line-height: 1.05;
}

[data-theme-name="blue"] .black-template-hero .black-template-hero-cta {
  min-height: 2.8rem;
  border-radius: 0.5rem;
  background: #078fbd;
  color: #fff;
}

[data-theme-name="blue"] .black-template-home-categories,
[data-theme-name="blue"] .black-template-product-feed {
  color: #263648;
}

[data-theme-name="blue"] .black-template-home-categories h2,
[data-theme-name="blue"] .black-template-product-feed h2 {
  width: fit-content;
  border-bottom: 2px solid #078fbd;
  padding-bottom: 0.6rem;
}

[data-theme-name="blue"] .black-template-category-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem 0.75rem;
}

[data-theme-name="blue"] .black-template-category {
  overflow: visible;
  border: 0;
  background: transparent;
  text-align: center;
  box-shadow: none;
}

[data-theme-name="blue"] .black-template-category > div:first-child {
  width: min(100%, 6rem);
  aspect-ratio: 1;
  margin-inline: auto;
  border: 1px solid #d5eaf2;
  border-radius: 50%;
  background: #f2f6f8;
}

[data-theme-name="blue"] .black-template-category > div:first-child img {
  border-radius: 50%;
  padding: 0.65rem;
  object-fit: contain;
}

[data-theme-name="blue"] .black-template-category-copy {
  padding: 0.65rem 0.25rem;
}

[data-theme-name="blue"] .black-template-category-copy p {
  font-size: 0.8rem;
  font-weight: 500;
}

[data-theme-name="blue"] .product-card {
  overflow: hidden;
  border-color: #e8eef1;
  border-radius: 0.85rem;
  box-shadow: 0 2px 8px rgb(24 70 95 / 5%);
}

[data-theme-name="blue"] .product-card > div:first-child {
  background: #f4f6f7;
}

[data-theme-name="blue"] .product-card .black-template-product-brand {
  color: #667785;
}

[data-theme-name="blue"] .product-card > div:last-child > div:nth-last-child(2) {
  border-top: 1px solid #edf2f4;
  padding-top: 0.55rem;
}

[data-theme-name="blue"] .product-card > div:last-child > div:nth-last-child(2) > span:first-child {
  color: #087ba5;
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

[data-theme-name="blue"] .black-template-catalog {
  display: grid;
  grid-template-columns: minmax(13rem, 17rem) minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(1.25rem, 2.5vw, 2rem);
  row-gap: 1.5rem;
  direction: ltr;
}

[data-theme-name="blue"] .black-template-category-banner,
[data-theme-name="blue"] .black-template-catalog-heading {
  grid-column: 1 / -1;
}

[data-theme-name="blue"] .black-template-catalog-sidebar {
  grid-column: 1;
  grid-row: 2;
  position: sticky;
  top: 6rem;
  border: 1px solid #e1edf2;
  border-radius: 1rem;
  background: #fff;
  padding: 1.1rem;
  box-shadow: 0 8px 24px rgb(26 72 96 / 6%);
}

[data-theme-name="blue"] .black-template-filter-heading {
  border-bottom-color: #e8f0f3;
}

[data-theme-name="blue"] .black-template-filter-heading button {
  color: #087ba5;
}

[data-theme-name="blue"] .black-template-category-nav button[aria-pressed="true"] {
  border-radius: 0.55rem;
  background: #e8f6fb;
  color: #087ba5;
}

[data-theme-name="blue"] .blue-template-price-filter {
  gap: 0.85rem;
  margin-top: 1rem;
  border: 1px solid #e1edf2;
  border-radius: 0.9rem;
  background: #f8fbfc;
  padding: 0.9rem;
}

[data-theme-name="blue"] .blue-template-price-filter legend {
  padding-inline: 0.25rem;
  color: #263648;
  font-size: 0.9rem;
  font-weight: 700;
}

[data-theme-name="blue"] .blue-template-price-value {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

[data-theme-name="blue"] .blue-template-price-value output {
  border: 1px solid #cceaf4;
  border-radius: 0.55rem;
  background: #eaf7fc;
  padding: 0.35rem 0.55rem;
  color: #087ba5;
  font-size: 0.8rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}

[data-theme-name="blue"] .blue-template-price-range {
  width: 100%;
  height: 0.45rem;
  appearance: none;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    #078fbd 0 var(--range-progress),
    #dce8ee var(--range-progress) 100%
  );
  cursor: pointer;
  direction: ltr;
}

[data-theme-name="blue"] .blue-template-price-range::-webkit-slider-thumb {
  width: 1.1rem;
  height: 1.1rem;
  appearance: none;
  border: 3px solid #fff;
  border-radius: 50%;
  background: #078fbd;
  box-shadow: 0 1px 5px rgb(22 83 109 / 30%);
}

[data-theme-name="blue"] .blue-template-price-range::-moz-range-thumb {
  width: 0.8rem;
  height: 0.8rem;
  border: 3px solid #fff;
  border-radius: 50%;
  background: #078fbd;
  box-shadow: 0 1px 5px rgb(22 83 109 / 30%);
}

[data-theme-name="blue"] .blue-template-price-range:focus-visible {
  outline: 3px solid rgb(7 143 189 / 28%);
  outline-offset: 4px;
}

[data-theme-name="blue"] .blue-template-price-range:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

[data-theme-name="blue"] .blue-template-price-bounds span {
  border: 1px solid #e5edf1;
  border-radius: 0.4rem;
  background: #fff;
  padding: 0.25rem 0.4rem;
  font-size: 0.68rem;
  font-variant-numeric: tabular-nums;
}

[data-theme-name="blue"] .black-template-products-toolbar {
  border-color: #e2edf2;
  border-radius: 1rem;
  background: rgb(255 255 255 / 96%);
  padding: 0.75rem;
  box-shadow: 0 8px 24px rgb(26 72 96 / 7%);
}

[data-theme-name="blue"] .black-template-products-toolbar input,
[data-theme-name="blue"] .black-template-products-toolbar select {
  min-height: 3rem;
  border-color: #e1edf2;
  border-radius: 0.65rem;
  background: #f8fbfc;
}

[data-theme-name="blue"] .black-template-catalog-results {
  grid-column: 2;
  grid-row: 2;
  min-width: 0;
}

.blue-template-mobile-menu {
  --background: #fff;
  --foreground: #17283b;
  --card: #fff;
  --card-foreground: #17283b;
  --popover: #fff;
  --popover-foreground: #17283b;
  --primary: #078fbd;
  --primary-foreground: #fff;
  --secondary: #e9f6fb;
  --secondary-foreground: #17435a;
  --muted: #f1f7f9;
  --muted-foreground: #667785;
  --accent: #dff3fa;
  --accent-foreground: #075a7b;
  --border: #e4edf1;
  --input: #d9e8ef;
  --ring: #078fbd;
  color-scheme: light;
  border-color: #e1edf2;
  background: #fff;
  color: #17283b;
}

.blue-template-mobile-menu .black-template-mobile-menu-header {
  border-color: #e4edf1;
  background: linear-gradient(120deg, #f1fafe, #fff 75%);
}

.blue-template-mobile-menu .black-template-mobile-menu-wordmark {
  color: #087ba5;
  font-weight: 800;
  letter-spacing: -0.035em;
}

.blue-template-mobile-menu nav a[aria-current="page"] {
  border-inline-start: 3px solid #078fbd;
  background: #e8f6fb;
  color: #087ba5;
}

.blue-template-mobile-menu nav a:not([aria-current="page"]):hover {
  background: #f2f8fa;
}

[data-theme-name="blue"] .black-template-brand-strip {
  border-radius: 0.85rem;
  background: #eaf7fc;
  color: #17283b;
}

[data-theme-name="blue"] footer {
  --foreground: #fff;
  --muted-foreground: rgb(255 255 255 / 78%);
  --border: rgb(255 255 255 / 20%);
  --card: transparent;
  --muted: rgb(255 255 255 / 10%);
  background: #078fbd;
  color: #fff;
}

[data-theme-name="blue"] .black-template-footer {
  border-color: rgb(255 255 255 / 20%);
}

@media (min-width: 640px) {
  [data-theme-name="blue"] .black-template-category-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  [data-theme-name="blue"] .black-template-header-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(15rem, 24rem) auto;
    grid-template-rows: 4rem 2.8rem;
    gap: 0 1.25rem;
    height: auto;
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
  }

  [data-theme-name="blue"] .black-template-header-inner > div:first-child {
    display: contents;
  }

  [data-theme-name="blue"] .black-template-header-inner > div:first-child > a {
    grid-column: 1;
    grid-row: 1;
  }

  [data-theme-name="blue"] .black-template-header-inner nav[aria-label="Main"] {
    grid-column: 1 / -1;
    grid-row: 2;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    overflow: hidden;
  }

  [data-theme-name="blue"] .black-template-header-inner nav[aria-label="Main"] > a {
    height: auto;
    border-radius: 999px;
    background: #f2f7f9;
    padding: 0.45rem 0.9rem;
    color: #33495b;
    font-size: 0.75rem;
  }

  [data-theme-name="blue"] .black-template-header-inner nav[aria-label="Main"] > a::after {
    display: none;
  }

  [data-theme-name="blue"] .black-template-header-inner nav[aria-label="Main"] > a[aria-current="page"] {
    background: #078fbd;
    color: #fff;
  }

  [data-theme-name="blue"] .black-template-search {
    display: flex;
    grid-column: 2;
    grid-row: 1;
    width: 100%;
    min-width: 0;
    height: 2.6rem;
    align-items: center;
    border: 1px solid #e4edf1;
    border-radius: 0.55rem;
    background: #f7fafb;
    padding-inline: 0.9rem 0.3rem;
  }

  [data-theme-name="blue"] .black-template-search input {
    min-width: 0;
    flex: 1;
    border: 0;
    outline: 0;
    background: transparent;
    font: inherit;
    font-size: 0.78rem;
  }

  [data-theme-name="blue"] .black-template-search button {
    display: grid;
    width: 2rem;
    height: 2rem;
    place-items: center;
    border: 0;
    border-radius: 0.4rem;
    background: #078fbd;
    color: white;
  }

  [data-theme-name="blue"] .black-template-header-inner > div:last-child {
    grid-column: 3;
    grid-row: 1;
  }

  [data-theme-name="blue"] .black-template-product-feed .storefront-stagger {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1rem;
  }

  [data-theme-name="blue"] .black-template-category-grid {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  [data-theme-name="blue"] .black-template-catalog {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="blue"] .black-template-catalog > * {
    grid-column: 1;
    grid-row: auto;
  }

  [data-theme-name="blue"] .black-template-catalog-sidebar {
    position: static;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem 1rem;
  }

  [data-theme-name="blue"] .black-template-filter-heading {
    grid-column: 1 / -1;
  }

  [data-theme-name="blue"] .black-template-category-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  [data-theme-name="blue"] .black-template-products-toolbar {
    position: static;
    top: auto;
  }

  [data-theme-name="blue"] .black-template-main {
    padding-top: 1.25rem;
  }

  [data-theme-name="blue"] .black-template-catalog-sidebar {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="blue"] .black-template-category-nav {
    display: flex;
    flex-direction: row;
    overflow-x: auto;
  }

  [data-theme-name="blue"] .black-template-category-nav button {
    flex: 0 0 auto;
  }

  [data-theme-name="blue"] .black-template-hero-slide {
    min-height: 22rem;
    justify-content: flex-end;
  }

  [data-theme-name="blue"] .black-template-hero-image {
    inset: 0 0 auto;
    width: 100%;
    height: 68%;
  }

  [data-theme-name="blue"] .black-template-hero .black-template-hero-overlay {
    background: linear-gradient(180deg, rgb(29 43 77 / 8%) 0%, rgb(29 43 77 / 94%) 75%);
  }

  [data-theme-name="blue"] .black-template-hero .black-template-hero-copy {
    max-width: 100%;
  }
}`

const NEW_TEMPLATE_STYLES = String.raw`/* ---------- Panto-inspired furniture storefront template ---------- */

[data-theme-name="new"] {
  --background: #f7f7f5;
  --foreground: #242424;
  --card: #fff;
  --card-foreground: #242424;
  --popover: #fff;
  --popover-foreground: #242424;
  --primary: #d98742;
  --primary-foreground: #fff;
  --secondary: #f0eeeb;
  --secondary-foreground: #292725;
  --muted: #f1f0ee;
  --muted-foreground: #77736f;
  --accent: #f7e9dd;
  --accent-foreground: #9c5425;
  --border: #e9e7e4;
  --input: #e5e2de;
  --ring: #d98742;
  --radius: 0.7rem;
  color-scheme: light;
}

[data-theme-name="new"] header.sticky {
  border-color: #343536;
  background: #191a1b;
  color: #fff;
  box-shadow: none;
}

[data-theme-name="new"] .announcement-bar {
  background: #d98742;
  color: #fff;
  animation: none;
}

[data-theme-name="new"] .black-template-header-inner {
  gap: 1rem;
}

[data-theme-name="new"] .black-template-wordmark {
  color: #fff;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.035em;
}

[data-theme-name="new"] .black-template-header-inner nav[aria-label="Main"] > a {
  color: rgb(255 255 255 / 76%);
}

[data-theme-name="new"] .black-template-header-inner nav[aria-label="Main"] > a:hover,
[data-theme-name="new"] .black-template-header-inner nav[aria-label="Main"] > a[aria-current="page"] {
  color: #fff;
}

[data-theme-name="new"] .black-template-header-inner nav[aria-label="Main"] > a::after {
  background: #e29a5a;
}

[data-theme-name="new"] .black-template-header-inner > div:last-child > button,
[data-theme-name="new"] .black-template-header-inner > div:last-child > a {
  color: #fff;
}

[data-theme-name="new"] .black-template-header-inner > div:last-child > a[class*="border"] {
  border-color: rgb(255 255 255 / 24%);
  background: rgb(255 255 255 / 8%);
}

[data-theme-name="new"] .black-template-main {
  max-width: 90rem;
  padding-top: 2rem;
  padding-bottom: 4rem;
}

[data-theme-name="new"] .black-template-page {
  color: #242424;
}

[data-theme-name="new"] .black-template-catalog {
  display: grid;
  grid-template-columns: minmax(14rem, 17rem) minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(1.25rem, 2.5vw, 2rem);
  row-gap: 1.5rem;
  direction: ltr;
}

[data-theme-name="new"] .black-template-category-banner,
[data-theme-name="new"] .black-template-catalog-heading {
  grid-column: 1 / -1;
}

[data-theme-name="new"] .black-template-catalog-heading {
  margin-bottom: 0.25rem;
  border-color: #e8e5e1;
  padding-bottom: 1.25rem;
}

[data-theme-name="new"] .black-template-catalog-heading h1 {
  color: #242424;
  font-size: clamp(1.8rem, 3vw, 2.45rem);
  font-weight: 750;
  letter-spacing: -0.045em;
}

[data-theme-name="new"] .black-template-catalog-sidebar {
  grid-column: 1;
  grid-row: 2;
  position: sticky;
  top: 6rem;
  margin: 0;
  border: 1px solid #e8e5e1;
  border-radius: 0.85rem;
  background: #fff;
  padding: 1rem;
  box-shadow: 0 8px 24px rgb(42 35 28 / 5%);
}

[data-theme-name="new"] .black-template-category-nav {
  display: flex;
  flex-direction: row;
  overflow-x: auto;
}

[data-theme-name="new"] .black-template-category-nav button {
  flex: 0 0 auto;
}

[data-theme-name="new"] .black-template-filter-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eeeae6;
  padding-bottom: 0.75rem;
  font-weight: 700;
}

[data-theme-name="new"] .black-template-filter-heading button {
  color: #ad632f;
  font-size: 0.75rem;
}

[data-theme-name="new"] .black-template-catalog-sidebar > div:nth-child(2) {
  display: grid;
  gap: 0.65rem;
  padding-top: 1rem;
}

[data-theme-name="new"] .black-template-catalog-sidebar > div:nth-child(2) > div {
  align-items: center;
}

[data-theme-name="new"] .black-template-catalog-sidebar > div:nth-child(2) h3 {
  font-size: 0.85rem;
  font-weight: 700;
}

[data-theme-name="new"] .black-template-catalog-sidebar > div:nth-child(2) > div > button {
  min-height: 1.9rem;
  border-color: #ead9cc;
  border-radius: 999px;
  color: #a45e2d;
  font-size: 0.7rem;
}

[data-theme-name="new"] .black-template-category-nav {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin: 0;
  overflow: visible;
  padding: 0.15rem 0 0;
}

[data-theme-name="new"] .black-template-category-nav button {
  min-height: 2.35rem;
  justify-content: flex-start;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  padding-inline: 0.7rem;
  color: #6f6b67;
  font-size: 0.8rem;
  text-align: start;
}

[data-theme-name="new"] .black-template-category-nav button:hover {
  background: #f7f4f1;
  color: #292725;
}

[data-theme-name="new"] .black-template-category-nav button[aria-pressed="true"] {
  background: #f8eee6;
  color: #a45e2d;
  font-weight: 700;
}

[data-theme-name="new"] .new-template-price-filter {
  display: grid;
  gap: 0.8rem;
  margin-top: 1rem;
  border: 1px solid #eee8e2;
  border-radius: 0.75rem;
  background: #fbfaf9;
  padding: 0.85rem;
}

[data-theme-name="new"] .new-template-price-filter legend {
  padding-inline: 0.25rem;
  color: #292725;
  font-size: 0.85rem;
  font-weight: 700;
}

[data-theme-name="new"] .new-template-price-value {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

[data-theme-name="new"] .new-template-price-value output {
  border: 1px solid #f0dfd1;
  border-radius: 0.45rem;
  background: #fbf0e7;
  padding: 0.3rem 0.5rem;
  color: #a45e2d;
  font-size: 0.75rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}

[data-theme-name="new"] .new-template-price-range {
  width: 100%;
  height: 0.4rem;
  appearance: none;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    #d98742 0 var(--range-progress),
    #e8e2dc var(--range-progress) 100%
  );
  cursor: pointer;
  direction: ltr;
}

[data-theme-name="new"] .new-template-price-range::-webkit-slider-thumb {
  width: 1rem;
  height: 1rem;
  appearance: none;
  border: 3px solid #fff;
  border-radius: 50%;
  background: #d98742;
  box-shadow: 0 1px 5px rgb(89 55 31 / 30%);
}

[data-theme-name="new"] .new-template-price-range::-moz-range-thumb {
  width: 0.75rem;
  height: 0.75rem;
  border: 3px solid #fff;
  border-radius: 50%;
  background: #d98742;
  box-shadow: 0 1px 5px rgb(89 55 31 / 30%);
}

[data-theme-name="new"] .new-template-price-range:focus-visible {
  outline: 3px solid rgb(217 135 66 / 28%);
  outline-offset: 4px;
}

[data-theme-name="new"] .new-template-price-range:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

[data-theme-name="new"] .new-template-price-bounds span {
  border: 1px solid #eee8e2;
  border-radius: 0.35rem;
  background: #fff;
  padding: 0.2rem 0.35rem;
  color: #77736f;
  font-size: 0.65rem;
  font-variant-numeric: tabular-nums;
}

[data-theme-name="new"] .black-template-catalog-results {
  grid-column: 2;
  grid-row: 2;
  min-width: 0;
}

[data-theme-name="new"] .black-template-products-toolbar {
  position: sticky;
  top: 5.5rem;
  z-index: 20;
  margin-bottom: 1.25rem;
  border: 1px solid #e9e5e0;
  border-radius: 0.85rem;
  background: rgb(255 255 255 / 94%);
  padding: 0.65rem;
  box-shadow: 0 6px 20px rgb(42 35 28 / 5%);
  backdrop-filter: blur(14px);
}

[data-theme-name="new"] .black-template-products-toolbar input,
[data-theme-name="new"] .black-template-products-toolbar select {
  min-height: 2.85rem;
  border-color: #e9e5e0;
  border-radius: 0.6rem;
  background: #fbfaf9;
  font-size: 0.82rem;
}

[data-theme-name="new"] .black-template-catalog-results > .grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

[data-theme-name="new"] .black-template-hero {
  overflow: hidden;
  border: 0;
  border-radius: 0.35rem;
  background: #202122;
  box-shadow: none;
}

[data-theme-name="new"] .black-template-hero-slide {
  min-height: clamp(30rem, 61vw, 42rem);
  align-items: center;
  justify-content: flex-start;
  gap: 1.25rem;
  background: #202122;
  padding: clamp(5rem, 10vw, 7.5rem) 1.5rem 3rem;
  text-align: center;
}

[data-theme-name="new"] .black-template-hero-image {
  inset: 0;
  width: 100%;
  height: 100%;
  object-position: center 58%;
}

[data-theme-name="new"] .black-template-hero .black-template-hero-overlay {
  inset: 0;
  width: 100%;
  background:
    linear-gradient(180deg, rgb(15 16 17 / 76%) 0%, rgb(15 16 17 / 57%) 38%, rgb(15 16 17 / 20%) 72%, rgb(15 16 17 / 12%) 100%),
    linear-gradient(90deg, rgb(15 16 17 / 18%), rgb(15 16 17 / 18%));
}

[data-theme-name="new"] .black-template-hero .black-template-hero-copy {
  max-width: 54rem;
}

[data-theme-name="new"] .black-template-hero .black-template-hero-copy p {
  color: rgb(255 255 255 / 79%);
}

[data-theme-name="new"] .black-template-hero .black-template-hero-copy h1 {
  max-width: 16ch;
  margin-inline: auto;
  font-size: clamp(2.5rem, 6vw, 4.6rem);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.06;
  text-wrap: balance;
}

[data-theme-name="new"] .black-template-hero .black-template-hero-cta {
  min-height: 3rem;
  border-radius: 999px;
  background: #d98742;
  color: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 20%);
}

[data-theme-name="new"] .black-template-hero .black-template-hero-secondary {
  min-height: 3rem;
  border-color: rgb(255 255 255 / 45%);
  border-radius: 999px;
  background: rgb(255 255 255 / 10%);
  color: #fff;
  backdrop-filter: blur(8px);
}

[data-theme-name="new"] .black-template-product-feed {
  border-radius: 0.5rem;
  background: #f2f2f1;
  padding: clamp(1.25rem, 4vw, 3rem);
}

[data-theme-name="new"] .black-template-product-feed > div:first-child {
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1.75rem;
  text-align: center;
}

[data-theme-name="new"] .black-template-product-feed > div:first-child > div {
  justify-content: center;
}

[data-theme-name="new"] .black-template-product-feed h2 {
  padding-inline-start: 0;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.035em;
}

[data-theme-name="new"] .black-template-product-feed h2::before {
  display: none;
}

[data-theme-name="new"] .black-template-product-feed > div:first-child > button {
  align-self: center;
  color: #b96a2e;
}

[data-theme-name="new"] .black-template-product-feed .storefront-stagger {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

[data-theme-name="new"] .product-card {
  overflow: hidden;
  border: 0;
  border-radius: 0.85rem;
  background: #fff;
  box-shadow: 0 3px 14px rgb(35 32 28 / 5%);
}

[data-theme-name="new"] .product-card:hover {
  border-color: transparent;
  box-shadow: 0 14px 28px rgb(35 32 28 / 11%);
}

[data-theme-name="new"] .product-card > div:first-child {
  background: #f4f3f1;
}

[data-theme-name="new"] .product-card > div:first-child img {
  padding: 1rem;
}

[data-theme-name="new"] .product-card h3 {
  color: #252525;
  font-weight: 650;
}

[data-theme-name="new"] .product-card > div:last-child > div:nth-last-child(2) > span:first-child {
  color: #222;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: -0.025em;
}

[data-theme-name="new"] .product-card > div:last-child > div:last-child button:last-child {
  border-radius: 0.55rem;
  background: #1d273e;
}

[data-theme-name="new"] .black-template-home-categories,
[data-theme-name="new"] .black-template-brand-strip {
  border-radius: 0.5rem;
  background: #fff;
  padding: clamp(1.25rem, 3vw, 2.25rem);
}

[data-theme-name="new"] .black-template-home-categories h2,
[data-theme-name="new"] .black-template-brand-strip h2 {
  font-size: 1.35rem;
  font-weight: 700;
}

[data-theme-name="new"] .black-template-category {
  border-color: #ece9e6;
  border-radius: 0.8rem;
  background: #f6f5f3;
}

[data-theme-name="new"] .black-template-category > div:first-child {
  background: #f0eeeb;
}

[data-theme-name="new"] .black-template-brand-strip {
  color: #242424;
}

[data-theme-name="new"] .black-template-brand-strip h2,
[data-theme-name="new"] .black-template-brand-strip a {
  color: #242424;
}

[data-theme-name="new"] footer {
  --foreground: #2b2927;
  --muted-foreground: #77736f;
  --border: #e9e7e4;
  --card: #fff;
  --muted: #f1f0ee;
  background: #f1f0ee;
  color: #2b2927;
}

[data-theme-name="new"] .black-template-footer {
  border-color: #e4e1dd;
}

.new-template-mobile-menu {
  --background: #1b1c1d;
  --foreground: #fff;
  --card: #252627;
  --card-foreground: #fff;
  --popover: #252627;
  --popover-foreground: #fff;
  --primary: #d98742;
  --primary-foreground: #fff;
  --secondary: #343536;
  --secondary-foreground: #fff;
  --muted: #2b2c2d;
  --muted-foreground: #c4c0bc;
  --accent: #493426;
  --accent-foreground: #f2a76b;
  --border: #414243;
  --input: #414243;
  --ring: #d98742;
  color-scheme: dark;
  border-color: #343536;
  background: #1b1c1d;
  color: #fff;
}

.new-template-mobile-menu .black-template-mobile-menu-header {
  border-color: rgb(255 255 255 / 12%);
  background: #191a1b;
}

.new-template-mobile-menu .black-template-mobile-menu-wordmark {
  color: #fff;
  font-weight: 750;
}

.new-template-mobile-menu nav a[aria-current="page"] {
  background: rgb(217 135 66 / 18%);
  color: #f2a76b;
}

.new-template-mobile-menu nav a:not([aria-current="page"]):hover {
  background: rgb(255 255 255 / 8%);
}

.new-template-mobile-menu > div:last-child {
  border-color: rgb(255 255 255 / 12%);
}

@media (min-width: 640px) {
  [data-theme-name="new"] .black-template-product-feed .storefront-stagger {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.25rem;
  }

  [data-theme-name="new"] .black-template-catalog-results > .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  [data-theme-name="new"] .black-template-header-inner {
    display: grid;
    grid-template-columns: minmax(10rem, 1fr) auto minmax(10rem, 1fr);
    height: 4.5rem;
    gap: 1.5rem;
  }

  [data-theme-name="new"] .black-template-header-inner > div:first-child {
    display: contents;
  }

  [data-theme-name="new"] .black-template-header-inner > div:first-child > a {
    grid-column: 1;
    justify-self: start;
  }

  [data-theme-name="new"] .black-template-header-inner nav[aria-label="Main"] {
    grid-column: 2;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  [data-theme-name="new"] .black-template-header-inner > div:last-child {
    grid-column: 3;
    justify-self: end;
  }

  [data-theme-name="new"] .black-template-catalog-results > .grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  [data-theme-name="new"] .black-template-catalog {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="new"] .black-template-catalog > * {
    grid-column: 1;
    grid-row: auto;
  }

  [data-theme-name="new"] .black-template-catalog-sidebar {
    position: static;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem 1rem;
  }

  [data-theme-name="new"] .black-template-filter-heading {
    grid-column: 1 / -1;
  }

  [data-theme-name="new"] .black-template-catalog-sidebar > div:nth-child(2),
  [data-theme-name="new"] .new-template-price-filter {
    align-self: start;
    margin-top: 0;
  }

  [data-theme-name="new"] .black-template-catalog-results > .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  [data-theme-name="new"] .black-template-category-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  [data-theme-name="new"] .black-template-products-toolbar {
    position: static;
    top: auto;
  }

  [data-theme-name="new"] .black-template-category-nav {
    display: flex;
    flex-direction: row;
    overflow-x: auto;
  }

  [data-theme-name="new"] .black-template-category-nav button {
    flex: 0 0 auto;
  }

  [data-theme-name="new"] .black-template-catalog {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme-name="new"] .black-template-catalog > * {
    grid-column: 1;
    grid-row: auto;
  }

  [data-theme-name="new"] .black-template-catalog-sidebar {
    position: static;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }

  [data-theme-name="new"] .black-template-filter-heading {
    grid-column: 1;
  }

  [data-theme-name="new"] .new-template-price-filter {
    margin-top: 0;
  }

  [data-theme-name="new"] .black-template-catalog-results > .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.7rem;
  }

  [data-theme-name="new"] .black-template-main {
    padding-top: 1.25rem;
  }

  [data-theme-name="new"] .black-template-hero-slide {
    min-height: 34rem;
    justify-content: flex-end;
    padding: 4rem 1.25rem 2rem;
  }

  [data-theme-name="new"] .black-template-hero .black-template-hero-copy h1 {
    font-size: clamp(2.25rem, 11vw, 3.2rem);
  }

  [data-theme-name="new"] .black-template-product-feed {
    margin-inline: -1rem;
    padding: 1.25rem 1rem;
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

function BlueTemplate({ children }) {
  return (
    <TemplateFrame name="blue">
      <style>{BLUE_TEMPLATE_STYLES}</style>
      {children}
    </TemplateFrame>
  )
}

function NewTemplate({ children }) {
  return (
    <TemplateFrame name="new">
      <style>{NEW_TEMPLATE_STYLES}</style>
      {children}
    </TemplateFrame>
  )
}

const STOREFRONT_TEMPLATES = Object.freeze({
  default: DefaultTemplate,
  black: BlackTemplate,
  blue: BlueTemplate,
  new: NewTemplate,
})

export function StorefrontTemplate({ name, children }) {
  const templateName = typeof name === 'string' ? name.trim().toLowerCase() : ''
  const Template = STOREFRONT_TEMPLATES[templateName] || DefaultTemplate

  return <Template>{children}</Template>
}
