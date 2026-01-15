"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Price } from "~/components/product/Price";
import { useAppStore } from "~/context/use-app-store";
import {
    useCartQuery,
    useRemoveLineItemsFromCartMutation,
    useUpdateLineItemsInCartMutation,
} from "~/storefront/hooks";

import styles from "./CartDrawer.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Cart Drawer
// ─────────────────────────────────────────────────────────────────────────────

export function CartDrawer() {
	const cartOpen = useAppStore((s) => s.cartOpen);
	const setCartOpen = useAppStore((s) => s.setCartOpen);
	const [mounted, setMounted] = useState(false);

	const { data: cart } = useCartQuery();
	const updateLineItem = useUpdateLineItemsInCartMutation();
	const removeLineItem = useRemoveLineItemsFromCartMutation();

	useEffect(() => {
		setMounted(true);
	}, []);

	// Don't render until mounted to avoid SSR mismatch
	if (!mounted) return null;

	const handleClose = () => setCartOpen(false);

	const handleUpdateQuantity = async (lineId: string, quantity: number) => {
		if (quantity < 1) return;

		updateLineItem.mutate([
			{ merchandiseId: lineId, quantity },
		]);
	};

	const handleRemoveItem = async (lineId: string) => {
		removeLineItem.mutate([lineId]);
	};

	const lines = cart?.lines?.edges.map((e) => e.node) || [];
	const isEmpty = lines.length === 0;

	return (
		<>
			{/* Backdrop */}
			{cartOpen && (
				<div
					className={styles.backdrop}
					onClick={handleClose}
					aria-hidden="true"
				/>
			)}

			{/* Drawer */}
			<aside
				className={`${styles.drawer} ${cartOpen ? styles.open : ""}`}
				aria-label="Shopping cart"
				aria-hidden={!cartOpen}
			>
				<header className={styles.header}>
					<h2 className={styles.title}>Cart ({cart?.totalQuantity || 0})</h2>
					<button
						type="button"
						onClick={handleClose}
						className={styles.closeButton}
						aria-label="Close cart"
					>
						×
					</button>
				</header>

				<div className={styles.content}>
					{isEmpty ? (
						<div className={styles.empty}>
							<p>Your cart is empty</p>
							<button
								type="button"
								onClick={handleClose}
								className={styles.continueButton}
							>
								Continue Shopping
							</button>
						</div>
					) : (
						<div className={styles.lineItems}>
							{lines.map((item) => (
								<div key={item.id} className={styles.lineItem}>
									<div className={styles.lineItemImage}>
										{item.merchandise.image && (
											<Image
												src={item.merchandise.image.url}
												alt={item.merchandise.image.altText || item.merchandise.product.title}
												fill
												sizes="80px"
											/>
										)}
									</div>
									<div className={styles.lineItemContent}>
										<Link
											href={`/products/${item.merchandise.product.handle}`}
											className={styles.lineItemTitle}
											onClick={handleClose}
										>
											{item.merchandise.product.title}
										</Link>
										<div className={styles.lineItemOptions}>
											{item.merchandise.title !== "Default Title" &&
												item.merchandise.title}
										</div>
										<div className={styles.lineItemActions}>
											<div className={styles.quantitySelector}>
												<button
													type="button"
													onClick={() =>
														handleUpdateQuantity(item.id, item.quantity - 1)
													}
													disabled={item.quantity <= 1 || updateLineItem.isLoading}
												>
													−
												</button>
												<span>{item.quantity}</span>
												<button
													type="button"
													onClick={() =>
														handleUpdateQuantity(item.id, item.quantity + 1)
													}
													disabled={updateLineItem.isLoading}
												>
													+
												</button>
											</div>
											<Price
												amount={item.cost.totalAmount.amount}
												currencyCode={item.cost.totalAmount.currencyCode}
											/>
										</div>
									</div>
									<button
										type="button"
										onClick={() => handleRemoveItem(item.id)}
										className={styles.removeButton}
										aria-label="Remove item"
									>
										×
									</button>
								</div>
							))}
						</div>
					)}
				</div>

				{!isEmpty && cart && (
					<footer className={styles.footer}>
						<div className={styles.subtotal}>
							<span>Subtotal</span>
							<Price
								amount={cart.cost.subtotalAmount.amount}
								currencyCode={cart.cost.subtotalAmount.currencyCode}
							/>
						</div>
						<p className={styles.taxNote}>
							Taxes and shipping calculated at checkout
						</p>
						<a href={cart.checkoutUrl} className={styles.checkoutButton}>
							Checkout
						</a>
					</footer>
				)}
			</aside>
		</>
	);
}
