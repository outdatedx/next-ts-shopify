import { siteOrigin } from "~/lib/constants";

// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD Types
// ─────────────────────────────────────────────────────────────────────────────

interface OrganizationJsonLd {
	name: string;
	url: string;
	logo?: string;
	sameAs?: string[];
}

interface ProductJsonLdInput {
	title: string;
	description: string;
	url: string;
	image: string;
	availableForSale: boolean;
	priceRange: {
		minVariantPrice: { amount: string; currencyCode: string };
		maxVariantPrice: { amount: string; currencyCode: string };
	};
	sku?: string;
	brand?: string;
}

interface BreadcrumbItem {
	name: string;
	url: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Organization JSON-LD
// ─────────────────────────────────────────────────────────────────────────────

export function generateOrganizationJsonLd(org: OrganizationJsonLd) {
	return {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: org.name,
		url: org.url,
		logo: org.logo,
		sameAs: org.sameAs,
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Product JSON-LD
// ─────────────────────────────────────────────────────────────────────────────

export function generateProductJsonLd(product: ProductJsonLdInput) {
	return {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.title,
		description: product.description,
		url: product.url,
		image: product.image,
		sku: product.sku,
		brand: product.brand
			? {
					"@type": "Brand",
					name: product.brand,
				}
			: undefined,
		offers: {
			"@type": "AggregateOffer",
			availability: product.availableForSale
				? "https://schema.org/InStock"
				: "https://schema.org/OutOfStock",
			priceCurrency: product.priceRange.minVariantPrice.currencyCode,
			lowPrice: product.priceRange.minVariantPrice.amount,
			highPrice: product.priceRange.maxVariantPrice.amount,
		},
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Collection JSON-LD
// ─────────────────────────────────────────────────────────────────────────────

interface CollectionJsonLdInput {
	title: string;
	description: string;
	url: string;
	image?: string;
}

export function generateCollectionJsonLd(collection: CollectionJsonLdInput) {
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: collection.title,
		description: collection.description,
		url: collection.url,
		image: collection.image,
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Breadcrumb JSON-LD
// ─────────────────────────────────────────────────────────────────────────────

export function generateBreadcrumbJsonLd(items: BreadcrumbItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Website JSON-LD
// ─────────────────────────────────────────────────────────────────────────────

export function generateWebsiteJsonLd(siteName: string) {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: siteName,
		url: siteOrigin,
		potentialAction: {
			"@type": "SearchAction",
			target: {
				"@type": "EntryPoint",
				urlTemplate: `${siteOrigin}/search?q={search_term_string}`,
			},
			"query-input": "required name=search_term_string",
		},
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD Script Component Helper
// ─────────────────────────────────────────────────────────────────────────────

export function JsonLd({ data }: { data: Record<string, unknown> }) {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
		/>
	);
}
