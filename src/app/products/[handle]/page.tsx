import Image from "next/image";
import { notFound } from "next/navigation";

import { SiteShell } from "~/components/layout/SiteShell";
import { PriceRange } from "~/components/product/Price";
import { ProductInterface } from "~/components/product/ProductInterface";
import { siteName, siteOrigin } from "~/lib/constants";
import { generateProductJsonLd, JsonLd } from "~/lib/json-ld";
import { getProduct } from "~/lib/shopify/api";

import styles from "./page.module.scss";

interface ProductPageProps {
	params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
	const { handle } = await params;
	const product = await getProduct(handle);

	if (!product) {
		return {
			title: `Product Not Found | ${siteName}`,
		};
	}

	const { url, width, height, altText: alt } = product.featuredImage || {};

	return {
		title: `${product.title} | ${siteName}`,
		description: product.description,
		openGraph: url
			? {
					images: [
						{
							url,
							width,
							height,
							alt,
						},
					],
				}
			: null,
	};
}

export default async function ProductPage({ params }: ProductPageProps) {
	const { handle } = await params;
	const product = await getProduct(handle);

	if (!product) {
		return notFound();
	}

	const productJsonLd = generateProductJsonLd({
		title: product.title,
		description: product.description,
		url: `${siteOrigin}/products/${product.handle}`,
		image: product.featuredImage?.url || "",
		availableForSale: product.availableForSale,
		priceRange: product.priceRange,
		sku: product.variants.edges[0]?.node.sku || undefined,
		brand: product.vendor,
	});

	return (
		<SiteShell>
			<JsonLd data={productJsonLd} />

			<main className={styles.main}>
				<div className={styles.container}>
					<div className={styles.grid}>
						{/* Product Images */}
						<div className={styles.gallery}>
							<div className={styles.mainImageWrapper}>
								{product.featuredImage ? (
									<Image
										src={product.featuredImage.url}
										alt={product.featuredImage.altText || product.title}
										fill
										priority
										className={styles.mainImage}
										sizes="(min-width: 1024px) 50vw, 100vw"
									/>
								) : (
									<div className={styles.imagePlaceholder} />
								)}
							</div>
						</div>

						{/* Product Info */}
						<div className={styles.info}>
							<h1 className={styles.title}>{product.title}</h1>

							<div className={styles.price}>
								<PriceRange
									minPrice={product.priceRange.minVariantPrice}
									maxPrice={product.priceRange.maxVariantPrice}
								/>
							</div>

							<ProductInterface product={product} />

							<div
								className={styles.description}
								dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
							/>
						</div>
					</div>
				</div>
			</main>
		</SiteShell>
	);
}
