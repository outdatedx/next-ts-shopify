import Image from "next/image";
import Link from "next/link";

import type { Product } from "~/lib/shopify/types";

import { PriceRange } from "./Price";
import styles from "./ProductCard.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Product Card Component
// ─────────────────────────────────────────────────────────────────────────────

interface ProductCardProps {
	product: Product;
	priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
	const {
		handle,
		title,
		featuredImage,
		priceRange,
		compareAtPriceRange,
		availableForSale,
	} = product;

	const hasDiscount =
		compareAtPriceRange &&
		Number.parseFloat(compareAtPriceRange.minVariantPrice.amount) >
			Number.parseFloat(priceRange.minVariantPrice.amount);

	return (
		<Link href={`/products/${handle}`} className={styles.card}>
			<div className={styles.imageWrapper}>
				{featuredImage ? (
					<Image
						src={featuredImage.url}
						alt={featuredImage.altText || title}
						fill
						sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
						priority={priority}
						className={styles.image}
					/>
				) : (
					<div className={styles.placeholder} />
				)}
				{!availableForSale && <span className={styles.soldOut}>Sold Out</span>}
				{hasDiscount && availableForSale && (
					<span className={styles.saleBadge}>Sale</span>
				)}
			</div>

			<div className={styles.content}>
				<h3 className={styles.title}>{title}</h3>
				<PriceRange
					minPrice={priceRange.minVariantPrice}
					maxPrice={priceRange.maxVariantPrice}
					compareAtPrice={
						hasDiscount ? compareAtPriceRange.minVariantPrice : null
					}
				/>
			</div>
		</Link>
	);
}
