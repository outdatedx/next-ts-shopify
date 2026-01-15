import path from 'node:path'

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactCompiler: true,

	// SASS configuration with path aliases
	sassOptions: {
		includePaths: [path.join(process.cwd(), 'src/styles')],
	},

	// Image optimization
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.shopify.com',
			},
		],
	},
}

export default nextConfig
