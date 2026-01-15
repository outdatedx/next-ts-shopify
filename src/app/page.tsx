import Link from "next/link";

import { SiteShell } from "~/components/layout/SiteShell";
import { ProductCard } from "~/components/product/ProductCard";
import { siteName } from "~/lib/constants";
import { generateWebsiteJsonLd, JsonLd } from "~/lib/json-ld";
import { getAllProducts } from "~/lib/shopify/api";

import styles from "./page.module.scss";

export const metadata = {
	description: "High-performance ecommerce built with Next.js 15 and Shopify.",
};

export default async function HomePage() {
	const { products } = await getAllProducts(8);

	return (
		<SiteShell>
			<JsonLd data={generateWebsiteJsonLd(siteName)} />

			<main className={styles.main}>
				<section className={styles.hero}>
					<div className={styles.heroContent}>
						<h1 className={styles.heroTitle}>{siteName}</h1>
						<p className={styles.heroSubtitle}>
							Refined goods for the modern era.
						</p>
						<Link href="/collections/all" className={styles.heroButton}>
							Shop Latest
						</Link>
					</div>
				</section>

				{products.length > 0 ? (
					<section className={styles.products}>
						<div className={styles.container}>
							<h2 className={styles.sectionTitle}>Featured</h2>
							<div className={styles.productGrid}>
								{products.map((product) => (
									<ProductCard key={product.id} product={product} />
								))}
							</div>
						</div>
					</section>
				) : (
					<section className={styles.empty}>
						<p>Connect your Shopify store to see products.</p>
						<code className={styles.emptyCode}>.env.local</code>
					</section>
				)}
			</main>
		</SiteShell>
	);
}
