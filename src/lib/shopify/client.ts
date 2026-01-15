import { shopifyDomain, shopifyStorefrontToken } from '~/lib/constants'

// ─────────────────────────────────────────────────────────────────────────────
// Shopify Storefront API Client
// ─────────────────────────────────────────────────────────────────────────────

const SHOPIFY_API_VERSION = '2024-10'

interface ShopifyFetchOptions {
	query: string
	variables?: Record<string, unknown>
	cache?: RequestCache
	tags?: string[]
}

interface ShopifyResponse<T> {
	data: T
	errors?: Array<{ message: string; locations?: Array<{ line: number; column: number }> }>
}

/**
 * Fetch data from the Shopify Storefront API
 */
export async function shopifyFetch<T>({
	query,
	variables,
	cache = 'force-cache',
	tags,
}: ShopifyFetchOptions): Promise<T> {
	if (!shopifyDomain) {
		throw new Error('NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN is not set')
	}

	if (!shopifyStorefrontToken) {
		throw new Error('SHOPIFY_STOREFRONT_ACCESS_TOKEN is not set')
	}

	const endpoint = `https://${shopifyDomain}/api/${SHOPIFY_API_VERSION}/graphql.json`

	try {
		const response = await fetch(endpoint, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'X-Shopify-Storefront-Access-Token': shopifyStorefrontToken,
			},
			body: JSON.stringify({ query, variables }),
			cache,
			...(tags && { next: { tags } }),
		})

		if (!response.ok) {
			throw new Error(`Shopify API error: ${response.status} ${response.statusText}`)
		}

		const result: ShopifyResponse<T> = await response.json()

		if (result.errors) {
			console.error('Shopify GraphQL Errors:', result.errors)
			throw new Error(result.errors[0]?.message || 'Unknown Shopify GraphQL error')
		}

		return result.data
	} catch (error) {
		console.error('Shopify fetch error:', error)
		throw error
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Cache Revalidation
// ─────────────────────────────────────────────────────────────────────────────

export const CACHE_TAGS = {
	products: 'products',
	collections: 'collections',
	cart: 'cart',
	pages: 'pages',
} as const

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS]
