// ─────────────────────────────────────────────────────────────────────────────
// CMS Types
// ─────────────────────────────────────────────────────────────────────────────
// Common types for CMS integration. All CMS adapters should implement CMSProvider.

export interface CMSProvider {
	/** Get a page by slug */
	getPage: (slug: string) => Promise<CMSPage | null>

	/** Get all pages (for sitemap generation) */
	getAllPages?: () => Promise<CMSPageReference[]>

	/** Get global settings */
	getSettings: () => Promise<CMSSettings>

	/** Get navigation menus */
	getNavigation?: (menuId: string) => Promise<CMSNavItem[]>
}

// ─────────────────────────────────────────────────────────────────────────────
// Page Types
// ─────────────────────────────────────────────────────────────────────────────

export interface CMSPage {
	id: string
	slug: string
	title: string
	description?: string
	content: CMSBlock[]
	seo?: CMSPageSeo
	publishedAt?: string
	updatedAt?: string
}

export interface CMSPageReference {
	slug: string
	updatedAt?: string
}

export interface CMSPageSeo {
	title?: string
	description?: string
	image?: CMSImage
	noIndex?: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Block Types
// ─────────────────────────────────────────────────────────────────────────────

export type CMSBlock =
	| CMSHeroBlock
	| CMSTextBlock
	| CMSImageBlock
	| CMSProductGridBlock
	| CMSCollectionGridBlock
	| CMSCustomBlock

export interface CMSBlockBase {
	id: string
	type: string
}

export interface CMSHeroBlock extends CMSBlockBase {
	type: 'hero'
	title: string
	subtitle?: string
	image?: CMSImage
	cta?: CMSLink
}

export interface CMSTextBlock extends CMSBlockBase {
	type: 'text'
	content: string // HTML or rich text
}

export interface CMSImageBlock extends CMSBlockBase {
	type: 'image'
	image: CMSImage
	caption?: string
}

export interface CMSProductGridBlock extends CMSBlockBase {
	type: 'product_grid'
	title?: string
	collectionHandle?: string
	productHandles?: string[]
	limit?: number
}

export interface CMSCollectionGridBlock extends CMSBlockBase {
	type: 'collection_grid'
	title?: string
	collectionHandles?: string[]
}

export interface CMSCustomBlock extends CMSBlockBase {
	type: 'custom'
	component: string
	props: Record<string, unknown>
}

// ─────────────────────────────────────────────────────────────────────────────
// Media Types
// ─────────────────────────────────────────────────────────────────────────────

export interface CMSImage {
	url: string
	alt?: string
	width?: number
	height?: number
}

export interface CMSLink {
	text: string
	url: string
	openInNewTab?: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Settings Types
// ─────────────────────────────────────────────────────────────────────────────

export interface CMSSettings {
	siteName: string
	siteDescription: string
	logo?: CMSImage
	favicon?: CMSImage
	socialLinks?: CMSSocialLink[]
	announcement?: CMSAnnouncement
	hiddenCollectionHandles?: string[]
	hiddenProductTags?: string[]
}

export interface CMSSocialLink {
	platform: 'twitter' | 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'linkedin'
	url: string
}

export interface CMSAnnouncement {
	enabled: boolean
	text: string
	link?: CMSLink
}

// ─────────────────────────────────────────────────────────────────────────────
// Navigation Types
// ─────────────────────────────────────────────────────────────────────────────

export interface CMSNavItem {
	id: string
	label: string
	url: string
	children?: CMSNavItem[]
}
