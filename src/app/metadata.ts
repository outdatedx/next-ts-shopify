import type { Metadata } from 'next'

import { siteDesc, siteName, siteOrigin } from '~/lib/constants'

// ─────────────────────────────────────────────────────────────────────────────
// Base Metadata
// ─────────────────────────────────────────────────────────────────────────────
// Default metadata for the site. Override in individual pages as needed.

export const metadata: Metadata = {
	// Basic SEO
	title: {
		default: siteName,
		template: `%s | ${siteName}`,
	},
	description: siteDesc,
	keywords: ['shopify', 'ecommerce', 'store', 'nextjs', 'sarga'],

	// Canonical URL
	alternates: {
		canonical: siteOrigin,
	},

	// Authors
	authors: [{ name: 'SAR.GA', url: 'https://sar.ga' }],
	creator: 'SAR.GA',
	publisher: 'SAR.GA',

	// App
	applicationName: siteName,
	appleWebApp: {
		capable: true,
		statusBarStyle: 'default',
		title: siteName,
	},
	formatDetection: {
		telephone: false,
	},

	// Other
	category: 'ecommerce',

	// Icons
	icons: {
		icon: '/favicon.ico',
		shortcut: '/favicon-16x16.png',
		apple: '/apple-touch-icon.png',
	},

	// Open Graph
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: siteOrigin,
		siteName: siteName,
		title: siteName,
		description: siteDesc,
		images: [
			{
				url: `${siteOrigin}/opengraph-image.png`,
				width: 1200,
				height: 630,
				alt: siteName,
			},
		],
	},

	// Twitter
	twitter: {
		card: 'summary_large_image',
		title: siteName,
		description: siteDesc,
		creator: '@sarga',
		images: [
			{
				url: `${siteOrigin}/opengraph-image.png`,
				width: 1200,
				height: 675,
				alt: siteName,
			},
		],
	},

	// Robots
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},

	// Verification (add your IDs)
	verification: {
		google: '',
		yandex: '',
		yahoo: '',
	},
}

// ─────────────────────────────────────────────────────────────────────────────
// Metadata Helpers
// ─────────────────────────────────────────────────────────────────────────────

interface GenerateMetadataOptions {
	title: string
	description?: string
	image?: string
	noIndex?: boolean
}

export function generatePageMetadata({
	title,
	description = siteDesc,
	image,
	noIndex = false,
}: GenerateMetadataOptions): Metadata {
	const imageUrl = image || `${siteOrigin}/opengraph-image.png`

	return {
		title,
		description,
		openGraph: {
			title,
			description,
			images: [{ url: imageUrl }],
		},
		twitter: {
			title,
			description,
			images: [{ url: imageUrl }],
		},
		...(noIndex && {
			robots: {
				index: false,
				follow: false,
			},
		}),
	}
}
