// ─────────────────────────────────────────────────────────────────────────────
// GraphQL Fragments
// ─────────────────────────────────────────────────────────────────────────────

export const IMAGE_FRAGMENT = /* GraphQL */ `
	fragment ImageFragment on Image {
		url
		altText
		width
		height
	}
`

export const MONEY_FRAGMENT = /* GraphQL */ `
	fragment MoneyFragment on MoneyV2 {
		amount
		currencyCode
	}
`

export const PRODUCT_VARIANT_FRAGMENT = /* GraphQL */ `
	fragment ProductVariantFragment on ProductVariant {
		id
		title
		availableForSale
		quantityAvailable
		sku
		price {
			...MoneyFragment
		}
		compareAtPrice {
			...MoneyFragment
		}
		selectedOptions {
			name
			value
		}
		image {
			...ImageFragment
		}
	}
`

export const PRODUCT_FRAGMENT = /* GraphQL */ `
	fragment ProductFragment on Product {
		id
		handle
		title
		description
		descriptionHtml
		availableForSale
		tags
		vendor
		productType
		createdAt
		updatedAt
		featuredImage {
			...ImageFragment
		}
		images(first: 10) {
			edges {
				node {
					...ImageFragment
				}
			}
		}
		options {
			id
			name
			values
		}
		priceRange {
			minVariantPrice {
				...MoneyFragment
			}
			maxVariantPrice {
				...MoneyFragment
			}
		}
		compareAtPriceRange {
			minVariantPrice {
				...MoneyFragment
			}
			maxVariantPrice {
				...MoneyFragment
			}
		}
		variants(first: 100) {
			edges {
				node {
					...ProductVariantFragment
				}
			}
		}
		seo {
			title
			description
		}
	}
`

export const COLLECTION_FRAGMENT = /* GraphQL */ `
	fragment CollectionFragment on Collection {
		id
		handle
		title
		description
		descriptionHtml
		image {
			...ImageFragment
		}
		seo {
			title
			description
		}
	}
`

export const CART_FRAGMENT = /* GraphQL */ `
	fragment CartFragment on Cart {
		id
		checkoutUrl
		totalQuantity
		createdAt
		updatedAt
		cost {
			subtotalAmount {
				...MoneyFragment
			}
			totalAmount {
				...MoneyFragment
			}
			totalTaxAmount {
				...MoneyFragment
			}
		}
		lines(first: 100) {
			edges {
				node {
					id
					quantity
					cost {
						totalAmount {
							...MoneyFragment
						}
					}
					merchandise {
						... on ProductVariant {
							id
							title
							selectedOptions {
								name
								value
							}
							image {
								...ImageFragment
							}
							price {
								...MoneyFragment
							}
							product {
								id
								handle
								title
								vendor
							}
						}
					}
				}
			}
		}
	}
`

// ─────────────────────────────────────────────────────────────────────────────
// Product Queries
// ─────────────────────────────────────────────────────────────────────────────

export const GET_PRODUCTS_QUERY = /* GraphQL */ `
	query GetProducts($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean, $query: String) {
		products(first: $first, sortKey: $sortKey, reverse: $reverse, query: $query) {
			edges {
				node {
					...ProductFragment
				}
			}
			pageInfo {
				hasNextPage
				endCursor
			}
		}
	}
	${PRODUCT_FRAGMENT}
	${PRODUCT_VARIANT_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const GET_PRODUCT_BY_HANDLE_QUERY = /* GraphQL */ `
	query GetProductByHandle($handle: String!) {
		product(handle: $handle) {
			...ProductFragment
		}
	}
	${PRODUCT_FRAGMENT}
	${PRODUCT_VARIANT_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const GET_PRODUCT_RECOMMENDATIONS_QUERY = /* GraphQL */ `
	query GetProductRecommendations($productId: ID!) {
		productRecommendations(productId: $productId) {
			...ProductFragment
		}
	}
	${PRODUCT_FRAGMENT}
	${PRODUCT_VARIANT_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

// ─────────────────────────────────────────────────────────────────────────────
// Collection Queries
// ─────────────────────────────────────────────────────────────────────────────

export const GET_COLLECTIONS_QUERY = /* GraphQL */ `
	query GetCollections($first: Int!) {
		collections(first: $first) {
			edges {
				node {
					...CollectionFragment
				}
			}
		}
	}
	${COLLECTION_FRAGMENT}
	${IMAGE_FRAGMENT}
`

export const GET_COLLECTION_BY_HANDLE_QUERY = /* GraphQL */ `
	query GetCollectionByHandle(
		$handle: String!
		$first: Int!
		$sortKey: ProductCollectionSortKeys
		$reverse: Boolean
	) {
		collection(handle: $handle) {
			...CollectionFragment
			products(first: $first, sortKey: $sortKey, reverse: $reverse) {
				edges {
					node {
						...ProductFragment
					}
				}
				pageInfo {
					hasNextPage
					endCursor
				}
			}
		}
	}
	${COLLECTION_FRAGMENT}
	${PRODUCT_FRAGMENT}
	${PRODUCT_VARIANT_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

// ─────────────────────────────────────────────────────────────────────────────
// Cart Queries
// ─────────────────────────────────────────────────────────────────────────────

export const GET_CART_QUERY = /* GraphQL */ `
	query GetCart($cartId: ID!) {
		cart(id: $cartId) {
			...CartFragment
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

// ─────────────────────────────────────────────────────────────────────────────
// Shop Queries
// ─────────────────────────────────────────────────────────────────────────────

export const GET_SHOP_POLICIES_QUERY = /* GraphQL */ `
	query GetShopPolicies {
		shop {
			privacyPolicy {
				id
				title
				body
				handle
			}
			termsOfService {
				id
				title
				body
				handle
			}
			shippingPolicy {
				id
				title
				body
				handle
			}
			refundPolicy {
				id
				title
				body
				handle
			}
		}
	}
`

export const GET_PAGE_QUERY = /* GraphQL */ `
	query GetPage($handle: String!) {
		pageByHandle(handle: $handle) {
			id
			title
			body
			seo {
				title
				description
			}
		}
	}
`
