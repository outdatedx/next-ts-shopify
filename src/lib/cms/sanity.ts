import { HIDDEN_COLLECTION_HANDLES, HIDDEN_PRODUCT_TAG, siteDesc, siteName } from '~/lib/constants'

import type { CMSPage, CMSProvider, CMSSettings } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// Sanity CMS Adapter (Skeleton)
// ─────────────────────────────────────────────────────────────────────────────
// To use Sanity:
// 1. Install: bun add @sanity/client
// 2. Set SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_TOKEN in .env.local
// 3. Implement the methods below with your GROQ queries

// Uncomment when ready:
// import { createClient } from '@sanity/client'
//
// const client = createClient({
//   projectId: process.env.SANITY_PROJECT_ID!,
//   dataset: process.env.SANITY_DATASET || 'production',
//   apiVersion: '2024-01-01',
//   useCdn: process.env.NODE_ENV === 'production',
//   token: process.env.SANITY_API_TOKEN,
// })

export const sanityProvider: CMSProvider = {
	async getPage(slug: string): Promise<CMSPage | null> {
		// TODO: Implement Sanity page fetching with GROQ
		// Example:
		// const page = await client.fetch(
		//   `*[_type == "page" && slug.current == $slug][0]{
		//     _id,
		//     title,
		//     "slug": slug.current,
		//     content[] {
		//       _key,
		//       _type,
		//       ...
		//     }
		//   }`,
		//   { slug }
		// )
		// return transformSanityPage(page)
		console.log(`[Sanity] getPage called with slug: ${slug}`)
		return null
	},

	async getSettings(): Promise<CMSSettings> {
		// TODO: Implement Sanity settings fetching
		// Example:
		// const settings = await client.fetch(`*[_type == "settings"][0]`)
		// return transformSanitySettings(settings)
		return {
			siteName,
			siteDescription: siteDesc,
			hiddenCollectionHandles: HIDDEN_COLLECTION_HANDLES,
			hiddenProductTags: [HIDDEN_PRODUCT_TAG],
		}
	},

	async getAllPages() {
		// TODO: Implement for sitemap
		// const pages = await client.fetch(`*[_type == "page"]{ "slug": slug.current, _updatedAt }`)
		// return pages.map(p => ({ slug: p.slug, updatedAt: p._updatedAt }))
		return []
	},
}

// ─────────────────────────────────────────────────────────────────────────────
// GROQ Helpers (Example)
// ─────────────────────────────────────────────────────────────────────────────
// Common GROQ fragments you might use:
//
// const imageProjection = `{
//   "url": asset->url,
//   "alt": alt,
//   "width": asset->metadata.dimensions.width,
//   "height": asset->metadata.dimensions.height
// }`
//
// const linkProjection = `{
//   text,
//   "url": coalesce(externalUrl, internalLink->slug.current),
//   openInNewTab
// }`
