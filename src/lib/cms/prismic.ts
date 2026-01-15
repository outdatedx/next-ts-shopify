import { HIDDEN_COLLECTION_HANDLES, HIDDEN_PRODUCT_TAG, siteDesc, siteName } from '~/lib/constants'

import type { CMSPage, CMSProvider, CMSSettings } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// Prismic CMS Adapter (Skeleton)
// ─────────────────────────────────────────────────────────────────────────────
// To use Prismic:
// 1. Install: bun add @prismicio/client @prismicio/react
// 2. Set PRISMIC_REPOSITORY_NAME and PRISMIC_ACCESS_TOKEN in .env.local
// 3. Implement the methods below with your Prismic queries

// Uncomment when ready:
// import * as prismic from '@prismicio/client'

// const client = prismic.createClient(process.env.PRISMIC_REPOSITORY_NAME!, {
//   accessToken: process.env.PRISMIC_ACCESS_TOKEN,
// })

export const prismicProvider: CMSProvider = {
	async getPage(slug: string): Promise<CMSPage | null> {
		// TODO: Implement Prismic page fetching
		// Example:
		// const page = await client.getByUID('page', slug)
		// return transformPrismicPage(page)
		console.log(`[Prismic] getPage called with slug: ${slug}`)
		return null
	},

	async getSettings(): Promise<CMSSettings> {
		// TODO: Implement Prismic settings fetching
		// Example:
		// const settings = await client.getSingle('settings')
		// return transformPrismicSettings(settings)
		return {
			siteName,
			siteDescription: siteDesc,
			hiddenCollectionHandles: HIDDEN_COLLECTION_HANDLES,
			hiddenProductTags: [HIDDEN_PRODUCT_TAG],
		}
	},

	async getAllPages() {
		// TODO: Implement for sitemap
		// const pages = await client.getAllByType('page')
		// return pages.map(p => ({ slug: p.uid!, updatedAt: p.last_publication_date }))
		return []
	},
}

// ─────────────────────────────────────────────────────────────────────────────
// Prismic Slice Mapping (Example)
// ─────────────────────────────────────────────────────────────────────────────
// When implementing, map Prismic slices to CMSBlock types:
//
// function transformPrismicPage(doc: prismic.PrismicDocument): CMSPage {
//   return {
//     id: doc.id,
//     slug: doc.uid!,
//     title: doc.data.title || '',
//     content: doc.data.slices.map(transformSlice),
//   }
// }
//
// function transformSlice(slice: prismic.Slice): CMSBlock {
//   switch (slice.slice_type) {
//     case 'hero':
//       return { id: slice.id, type: 'hero', title: slice.primary.title, ... }
//     default:
//       return { id: slice.id, type: 'custom', component: slice.slice_type, props: slice.primary }
//   }
// }
