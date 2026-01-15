"use client";

import { AddToCartButton } from "~/components/cart/AddToCartButton";
import type { Product } from "~/lib/shopify/types";
import styles from "./ProductInterface.module.scss";
import { useVariantSelector, VariantSelector } from "./VariantSelector";

interface ProductInterfaceProps {
	product: Product;
}

export function ProductInterface({ product }: ProductInterfaceProps) {
	const variants = product.variants.edges.map((e) => e.node);
	const { selectedOptions, selectedVariant, handleOptionChange } =
		useVariantSelector(product.options, variants);

	return (
		<div className={styles.interface}>
			<VariantSelector
				options={product.options}
				variants={variants}
				selectedOptions={selectedOptions}
				onOptionChange={handleOptionChange}
			/>

			<div className={styles.addToCart}>
				<AddToCartButton
					variant={selectedVariant}
					productTitle={product.title}
					quantity={1}
					disabled={!product.availableForSale && !selectedVariant}
				/>
			</div>
		</div>
	);
}
