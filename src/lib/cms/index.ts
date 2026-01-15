import { HIDDEN_COLLECTION_HANDLES, HIDDEN_PRODUCT_TAG, siteDesc, siteName } from '~/lib/constants'

import { prismicProvider } from './prismic'
import { sanityProvider } from './sanity'
import type { CMSProvider, CMSSettings } from './types'

export * from './types'

// ─────────────────────────────────────────────────────────────────────────────
// CMS Provider Selection
// ─────────────────────────────────────────────────────────────────────────────
// Set CMS_PROVIDER in .env.local to 'prismic', 'sanity', or 'none'

const cmsProviderName = process.env.CMS_PROVIDER || 'none'

// Fallback provider when no CMS is configured
const noopProvider: CMSProvider = {
	async getPage() {
		return null
	},
	async getSettings(): Promise<CMSSettings> {
		return {
			siteName,
			siteDescription: siteDesc,
			hiddenCollectionHandles: HIDDEN_COLLECTION_HANDLES,
			hiddenProductTags: [HIDDEN_PRODUCT_TAG],
		}
	},
	async getAllPages() {
		return []
	},
}

// Select provider based on environment
function selectProvider(): CMSProvider {
	switch (cmsProviderName) {
		case 'prismic':
			return prismicProvider
		case 'sanity':
			return sanityProvider
		default:
			return noopProvider
	}
}

export const cms = selectProvider()

// ─────────────────────────────────────────────────────────────────────────────
// Helper Functions
// ─────────────────────────────────────────────────────────────────────────────

export async function getCMSSettings() {
	return cms.getSettings()
}

export async function getCMSPage(slug: string) {
	return cms.getPage(slug)
}

export async function getAllCMSPages() {
	return cms.getAllPages?.() || []
}
