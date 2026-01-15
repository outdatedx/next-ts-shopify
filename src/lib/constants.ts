// ─────────────────────────────────────────────────────────────────────────────
// Environment Detection
// ─────────────────────────────────────────────────────────────────────────────

export const isDev = process.env.NODE_ENV === 'development'
export const isProd = process.env.NODE_ENV === 'production'
export const isClient = typeof document !== 'undefined'
export const isServer = !isClient

// ─────────────────────────────────────────────────────────────────────────────
// Site Configuration (Edit these for your store)
// ─────────────────────────────────────────────────────────────────────────────

export const siteName = 'SARGA'
export const siteDesc = 'Built with SARGA — A Next.js Shopify Template'
export const siteKeywords = ['shopify', 'ecommerce', 'store', 'nextjs']

/** Products with this tag will be hidden from the storefront */
export const HIDDEN_PRODUCT_TAG = 'hidden'

/** Collections with these handles will be hidden from navigation */
export const HIDDEN_COLLECTION_HANDLES = ['hidden', 'draft', 'archive']

/** Default currency code for price formatting */
export const DEFAULT_CURRENCY = 'USD'

/** Default locale for formatting */
export const DEFAULT_LOCALE = 'en-US'

/** Number of products per page in collection views */
export const PRODUCTS_PER_PAGE = 12

/** Cart cookie key for persistence */
export const CART_COOKIE_KEY = 'sarga-cart-id'

// ─────────────────────────────────────────────────────────────────────────────
// Environment Validation
// ─────────────────────────────────────────────────────────────────────────────

// Fallback to localhost for build time when env is not set
const rawSiteURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const siteURL = new URL(rawSiteURL)
export const siteOrigin = siteURL.origin

// Shopify config
export const shopifyDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || ''
export const shopifyStorefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || ''

// ─────────────────────────────────────────────────────────────────────────────
// Analytics
// ─────────────────────────────────────────────────────────────────────────────

export const gaTrackingId = process.env.NEXT_PUBLIC_GA_TRACKING_ID

// ─────────────────────────────────────────────────────────────────────────────
// Console Watermark
// ─────────────────────────────────────────────────────────────────────────────

export const sargaLog = `
%c
   ██████╗  █████╗ ██████╗  ██████╗  █████╗ 
  ██╔════╝ ██╔══██╗██╔══██╗██╔════╝ ██╔══██╗
  ╚█████╗  ███████║██████╔╝██║  ██╗ ███████║
   ╚═══██╗ ██╔══██║██╔══██╗██║  ╚██╗██╔══██║
  ██████╔╝ ██║  ██║██║  ██║╚██████╔╝██║  ██║
  ╚═════╝  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝

  Built with SARGA · https://sar.ga
`

export const sargaLogStyles = 'color: #ff6b35; font-family: monospace; font-size: 10px;'
