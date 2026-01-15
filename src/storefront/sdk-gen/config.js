/**
 * @bsmnt/sdk-gen configuration for Shopify Storefront API
 * @see https://github.com/basementstudio/commerce-toolkit
 *
 * Run `bun run sdk-gen` to generate the SDK
 */

/** @type {import("@bsmnt/sdk-gen").Config} */
module.exports = {
	endpoint: `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/api/2024-10/graphql.json`,
	headers: {
		'X-Shopify-Storefront-Access-Token': process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
		'Content-Type': 'application/json',
	},
}
