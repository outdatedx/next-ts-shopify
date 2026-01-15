import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from "~/lib/constants";
import type { Money } from "~/lib/shopify/types";

import styles from "./Price.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Price Component
// ─────────────────────────────────────────────────────────────────────────────

interface PriceProps {
	amount: string;
	currencyCode?: string;
	className?: string;
}

export function Price({
	amount,
	currencyCode = DEFAULT_CURRENCY,
	className,
}: PriceProps) {
	const formatted = new Intl.NumberFormat(DEFAULT_LOCALE, {
		style: "currency",
		currency: currencyCode,
		currencyDisplay: "symbol",
	}).format(Number.parseFloat(amount));

	return (
		<span className={`${styles.price} ${className || ""}`}>{formatted}</span>
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// Price Range Component
// ─────────────────────────────────────────────────────────────────────────────

interface PriceRangeProps {
	minPrice: Money;
	maxPrice: Money;
	compareAtPrice?: Money | null;
	className?: string;
}

export function PriceRange({
	minPrice,
	maxPrice,
	compareAtPrice,
	className,
}: PriceRangeProps) {
	const hasRange = minPrice.amount !== maxPrice.amount;
	const hasDiscount =
		compareAtPrice && Number.parseFloat(compareAtPrice.amount) > 0;

	return (
		<div className={`${styles.priceRange} ${className || ""}`}>
			{hasDiscount && (
				<span className={styles.compareAt}>
					<Price
						amount={compareAtPrice.amount}
						currencyCode={compareAtPrice.currencyCode}
					/>
				</span>
			)}
			<span className={hasDiscount ? styles.sale : ""}>
				{hasRange ? (
					<>
						<Price
							amount={minPrice.amount}
							currencyCode={minPrice.currencyCode}
						/>
						{" – "}
						<Price
							amount={maxPrice.amount}
							currencyCode={maxPrice.currencyCode}
						/>
					</>
				) : (
					<Price
						amount={minPrice.amount}
						currencyCode={minPrice.currencyCode}
					/>
				)}
			</span>
		</div>
	);
}
