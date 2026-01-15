// ─────────────────────────────────────────────────────────────────────────────
// Money Types
// ─────────────────────────────────────────────────────────────────────────────

export interface Money {
	amount: string
	currencyCode: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Image Types
// ─────────────────────────────────────────────────────────────────────────────

export interface Image {
	url: string
	altText: string | null
	width: number
	height: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Product Types
// ─────────────────────────────────────────────────────────────────────────────

export interface SelectedOption {
	name: string
	value: string
}

export interface ProductOption {
	id: string
	name: string
	values: string[]
}

export interface ProductVariant {
	id: string
	title: string
	availableForSale: boolean
	quantityAvailable: number | null
	sku: string | null
	price: Money
	compareAtPrice: Money | null
	selectedOptions: SelectedOption[]
	image: Image | null
}

export interface Product {
	id: string
	handle: string
	title: string
	description: string
	descriptionHtml: string
	availableForSale: boolean
	tags: string[]
	vendor: string
	productType: string
	createdAt: string
	updatedAt: string
	featuredImage: Image | null
	images: { edges: Array<{ node: Image }> }
	options: ProductOption[]
	priceRange: {
		minVariantPrice: Money
		maxVariantPrice: Money
	}
	compareAtPriceRange: {
		minVariantPrice: Money
		maxVariantPrice: Money
	}
	variants: { edges: Array<{ node: ProductVariant }> }
	seo: {
		title: string | null
		description: string | null
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Collection Types
// ─────────────────────────────────────────────────────────────────────────────

export interface Collection {
	id: string
	handle: string
	title: string
	description: string
	descriptionHtml: string
	image: Image | null
	seo: {
		title: string | null
		description: string | null
	}
	products?: {
		edges: Array<{ node: Product }>
		pageInfo: PageInfo
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Cart Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ShopPolicy {
	id: string
	title: string
	body: string
	handle: string
}

export interface Page {
	id: string
	title: string
	body: string
	seo?: {
		title: string | null
		description: string | null
	}
}

export interface CartLineItem {
	id: string
	quantity: number
	cost: {
		totalAmount: Money
	}
	merchandise: {
		id: string
		title: string
		selectedOptions: SelectedOption[]
		image: Image | null
		price: Money
		product: {
			id: string
			handle: string
			title: string
			vendor: string
		}
	}
}

export interface Cart {
	id: string
	checkoutUrl: string
	totalQuantity: number
	createdAt: string
	updatedAt: string
	cost: {
		subtotalAmount: Money
		totalAmount: Money
		totalTaxAmount: Money | null
	}
	lines: { edges: Array<{ node: CartLineItem }> }
}

// ─────────────────────────────────────────────────────────────────────────────
// Pagination Types
// ─────────────────────────────────────────────────────────────────────────────

export interface PageInfo {
	hasNextPage: boolean
	hasPreviousPage?: boolean
	endCursor: string | null
	startCursor?: string | null
}

export interface ShopifyConnection<T> {
	edges: Array<{ node: T }>
	pageInfo: PageInfo
}

// ─────────────────────────────────────────────────────────────────────────────
// Query Response Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ProductsQueryResponse {
	products: {
		edges: Array<{ node: Product }>
		pageInfo: PageInfo
	}
}

export interface ProductQueryResponse {
	product: Product | null
}

export interface CollectionsQueryResponse {
	collections: {
		edges: Array<{ node: Collection }>
	}
}

export interface CollectionQueryResponse {
	collection: Collection | null
}

export interface CartQueryResponse {
	cart: Cart | null
}

// ─────────────────────────────────────────────────────────────────────────────
// Mutation Response Types
// ─────────────────────────────────────────────────────────────────────────────

export interface UserError {
	field: string[]
	message: string
	code: string
}

export interface CartMutationResponse {
	cart: Cart | null
	userErrors: UserError[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Sort Keys
// ─────────────────────────────────────────────────────────────────────────────

export type ProductSortKey =
	| 'BEST_SELLING'
	| 'CREATED_AT'
	| 'ID'
	| 'PRICE'
	| 'PRODUCT_TYPE'
	| 'RELEVANCE'
	| 'TITLE'
	| 'UPDATED_AT'
	| 'VENDOR'

export type CollectionSortKey =
	| 'BEST_SELLING'
	| 'COLLECTION_DEFAULT'
	| 'CREATED'
	| 'ID'
	| 'MANUAL'
	| 'PRICE'
	| 'RELEVANCE'
	| 'TITLE'
