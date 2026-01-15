"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { useAppStore } from "~/context/use-app-store";
import { trackAddToCart } from "~/lib/ga";
import type { ProductVariant } from "~/lib/shopify/types";
import {
    useAddLineItemsToCartMutation,
    useCartQuery,
} from "~/storefront/hooks";

import styles from "./AddToCartButton.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Add to Cart Button
// ─────────────────────────────────────────────────────────────────────────────

interface AddToCartButtonProps {
	variant: ProductVariant | undefined;
	productTitle: string;
	quantity?: number;
	disabled?: boolean;
	className?: string;
}

export function AddToCartButton({
	variant,
	productTitle,
	quantity = 1,
	disabled = false,
	className,
}: AddToCartButtonProps) {
	const [addedToCart, setAddedToCart] = useState(false);
	const queryClient = useQueryClient();
	const setCartOpen = useAppStore((s) => s.setCartOpen);
	const { data: cart } = useCartQuery();
	const addToCart = useAddLineItemsToCartMutation();

	// React Query v4 uses 'isLoading', v5 uses 'isPending'
	const isMutating = addToCart.isLoading;

	const isDisabled =
		disabled || !variant || !variant.availableForSale || isMutating;

	const handleClick = async () => {
		if (!variant) return;

		try {
			await addToCart.mutateAsync([
				{
					merchandiseId: variant.id,
					quantity,
				},
			]);

			// Manually invalidate cart query to force UI update
			await queryClient.invalidateQueries(['cart']);

			// Open cart drawer
			setCartOpen(true);

			// Track GA event
			trackAddToCart({
				id: variant.id,
				name: productTitle,
				price: Number.parseFloat(variant.price.amount),
				currency: variant.price.currencyCode,
				variant: variant.title,
				quantity,
			});

			// Show success state briefly
			setAddedToCart(true);
			setTimeout(() => {
				setAddedToCart(false);
			}, 2000);
		} catch (error) {
			console.error("Failed to add to cart:", error);
		}
	};

	const getButtonText = () => {
		if (isMutating) return "Adding...";
		if (addedToCart) return "Added ✓";
		if (!variant) return "Select Options";
		if (!variant.availableForSale) return "Sold Out";
		return "Add to Cart";
	};

	return (
		<button
			type="button"
			onClick={handleClick}
			disabled={isDisabled}
			className={`${styles.button} ${addedToCart ? styles.success : ""} ${className || ""}`}
			aria-busy={isMutating}
		>
			{getButtonText()}
		</button>
	);
}
