// ─────────────────────────────────────────────────────────────────────────────
// Shopify API Functions
// ─────────────────────────────────────────────────────────────────────────────
// High-level functions for fetching data from Shopify Storefront API

import { HIDDEN_COLLECTION_HANDLES, HIDDEN_PRODUCT_TAG, PRODUCTS_PER_PAGE } from '../constants'
import { shopifyFetch } from './client'
import {
    GET_COLLECTION_BY_HANDLE_QUERY,
    GET_COLLECTIONS_QUERY,
    GET_PAGE_QUERY,
    GET_PRODUCT_BY_HANDLE_QUERY,
    GET_PRODUCTS_QUERY,
    GET_SHOP_POLICIES_QUERY,
} from './queries'
import type { Collection, Page, PageInfo, Product, ShopifyConnection, ShopPolicy } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// Products
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fetch a single product by handle
 */
export async function getProduct(handle: string): Promise<Product | null> {
    try {
        const response = await shopifyFetch<{ product: Product | null }>({
            query: GET_PRODUCT_BY_HANDLE_QUERY,
            variables: { handle },
            tags: ['products', `product-${handle}`],
        })
        return response.product
    } catch (error) {
        console.error('[Shopify] getProduct error:', error)
        return null
    }
}

/**
 * Fetch a list of products
 */
export async function getAllProducts(
	first = PRODUCTS_PER_PAGE,
	cursor?: string
): Promise<{ products: Product[]; pageInfo: PageInfo }> {
    try {
        const response = await shopifyFetch<{
            products: ShopifyConnection<Product>
        }>({
            query: GET_PRODUCTS_QUERY,
            variables: { first, after: cursor },
            tags: ['products'],
        })

        const products =
            response.products.edges
                .map((edge) => edge.node)
                .filter((product) => !product.tags.includes(HIDDEN_PRODUCT_TAG)) ?? []

        return {
            products,
            pageInfo: response.products.pageInfo,
        }
    } catch (error) {
         console.error('[Shopify] getAllProducts error:', error)
         return { products: [], pageInfo: { hasNextPage: false, hasPreviousPage: false, endCursor: '' } }
    }
}

/**
 * Search products
 */
export async function searchProducts(
	query: string,
	first = PRODUCTS_PER_PAGE
): Promise<Product[]> {
	if (!query.trim()) return []

    try {
        const response = await shopifyFetch<{
            products: ShopifyConnection<Product>
        }>({
            query: GET_PRODUCTS_QUERY,
            variables: { query, first },
            tags: ['products', 'search'],
        })

        return (
            response.products.edges
                .map((edge) => edge.node)
                .filter((product) => !product.tags.includes(HIDDEN_PRODUCT_TAG)) ?? []
        )
    } catch (error) {
        console.error('[Shopify] searchProducts error:', error)
        return []
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Collections
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fetch a single collection by handle
 */
export async function getCollection(handle: string): Promise<Collection | null> {
    try {
        const response = await shopifyFetch<{ collection: Collection | null }>({
            query: GET_COLLECTION_BY_HANDLE_QUERY,
            variables: { handle, first: PRODUCTS_PER_PAGE },
            tags: ['collections', `collection-${handle}`],
        })
        return response.collection
    } catch (error) {
        console.error('[Shopify] getCollection error:', error)
        return null
    }
}

/**
 * Fetch products from a collection
 */
export async function getCollectionProducts(
	handle: string,
	first = PRODUCTS_PER_PAGE,
	cursor?: string
): Promise<{ products: Product[]; pageInfo: PageInfo }> {
    try {
        const response = await shopifyFetch<{
            collection: { products: ShopifyConnection<Product> } | null
        }>({
            query: GET_COLLECTION_BY_HANDLE_QUERY,
            variables: { handle, first, after: cursor },
            tags: ['collections', `collection-${handle}`],
        })

        if (!response.collection) return { products: [], pageInfo: { hasNextPage: false, hasPreviousPage: false, endCursor: '' } }

        const products =
            response.collection.products?.edges
                .map((edge) => edge.node)
                .filter((product) => !product.tags.includes(HIDDEN_PRODUCT_TAG)) ?? []

        return {
            products,
            pageInfo: response.collection.products?.pageInfo ?? {
                hasNextPage: false,
                hasPreviousPage: false,
                endCursor: ''
            },
        }
    } catch (error) {
        console.error('[Shopify] getCollectionProducts error:', error)
        return { products: [], pageInfo: { hasNextPage: false, hasPreviousPage: false, endCursor: '' } }
    }
}

/**
 * Fetch all collections
 */
export async function getAllCollections(): Promise<Collection[]> {
    try {
        const response = await shopifyFetch<{
            collections: ShopifyConnection<Collection>
        }>({
            query: GET_COLLECTIONS_QUERY,
            variables: { first: 100 },
            tags: ['collections'],
        })

        return (
            response.collections.edges
                .map((edge) => edge.node)
                .filter((collection) => !HIDDEN_COLLECTION_HANDLES.includes(collection.handle)) ?? []
        )
    } catch (error) {
        console.error('[Shopify] getAllCollections error:', error)
        return []
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Pages & Policies
// ─────────────────────────────────────────────────────────────────────────────

export async function getPage(handle: string): Promise<Page | null> {
    try {
        const response = await shopifyFetch<{ pageByHandle: Page }>({
            query: GET_PAGE_QUERY,
            variables: { handle },
            tags: [`page-${handle}`]
        })
        return response.pageByHandle
    } catch (error) {
        console.error('[Shopify] getPage error:', error)
        return null
    }
}

export async function getShopPolicies(): Promise<ShopPolicy[]> {
    try {
        const response = await shopifyFetch<{
            shop: {
                privacyPolicy: ShopPolicy | null
                termsOfService: ShopPolicy | null
                shippingPolicy: ShopPolicy | null
                refundPolicy: ShopPolicy | null
            }
        }>({
            query: GET_SHOP_POLICIES_QUERY,
            tags: ['policies']
        })
        
        const { privacyPolicy, termsOfService, shippingPolicy, refundPolicy } = response.shop
        return [privacyPolicy, termsOfService, shippingPolicy, refundPolicy].filter((p): p is ShopPolicy => p !== null)
    } catch (error) {
         console.error('[Shopify] getShopPolicies error:', error)
         return []
    }
}
