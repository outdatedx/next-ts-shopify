import { notFound } from "next/navigation";

import { SiteShell } from "~/components/layout/SiteShell";
import { ProductCard } from "~/components/product/ProductCard";
import { siteName } from "~/lib/constants";
import { getCollection, getCollectionProducts } from "~/lib/shopify/api";

import styles from "./page.module.scss";

interface CollectionPageProps {
	params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps) {
	const { handle } = await params;
	const collection = await getCollection(handle);

	if (!collection) {
		return {
			title: `Collection Not Found | ${siteName}`,
		};
	}

	return {
		title: `${collection.title} | ${siteName}`,
		description: collection.description,
	};
}

export default async function CollectionPage({ params }: CollectionPageProps) {
	const { handle } = await params;
	const collection = await getCollection(handle);
	const { products } = await getCollectionProducts(handle);

	if (!collection) {
		return notFound();
	}

	return (
		<SiteShell>
			<main className={styles.main}>
				<div className={styles.container}>
					<header className={styles.header}>
						<h1 className={styles.title}>{collection.title}</h1>
						{collection.description && (
							<p className={styles.description}>{collection.description}</p>
						)}
					</header>

					{products.length > 0 ? (
						<div className={styles.grid}>
							{products.map((product) => (
								<ProductCard key={product.id} product={product} />
							))}
						</div>
					) : (
						<div className={styles.empty}>
							<p>No products found in this collection.</p>
						</div>
					)}
				</div>
			</main>
		</SiteShell>
	);
}
