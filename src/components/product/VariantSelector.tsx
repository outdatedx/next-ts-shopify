"use client";

import { useState } from "react";

import type {
	ProductOption,
	ProductVariant,
	SelectedOption,
} from "~/lib/shopify/types";

import styles from "./VariantSelector.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Variant Selector Component
// ─────────────────────────────────────────────────────────────────────────────

interface VariantSelectorProps {
	options: ProductOption[];
	variants: ProductVariant[];
	selectedOptions: SelectedOption[];
	onOptionChange: (name: string, value: string) => void;
}

export function VariantSelector({
	options,
	variants,
	selectedOptions,
	onOptionChange,
}: VariantSelectorProps) {
	// Check if an option value is available (has at least one variant in stock)
	const isOptionAvailable = (optionName: string, optionValue: string) => {
		return variants.some((variant) => {
			const hasOption = variant.selectedOptions.some(
				(opt) => opt.name === optionName && opt.value === optionValue,
			);
			const matchesOtherOptions = selectedOptions
				.filter((opt) => opt.name !== optionName)
				.every((selected) =>
					variant.selectedOptions.some(
						(opt) => opt.name === selected.name && opt.value === selected.value,
					),
				);
			return hasOption && matchesOtherOptions && variant.availableForSale;
		});
	};

	const isOptionSelected = (optionName: string, optionValue: string) => {
		return selectedOptions.some(
			(opt) => opt.name === optionName && opt.value === optionValue,
		);
	};

	return (
		<div className={styles.selector}>
			{options.map((option) => (
				<div key={option.id} className={styles.optionGroup}>
					<label className={styles.label}>{option.name}</label>
					<div className={styles.options}>
						{option.values.map((value) => {
							const isAvailable = isOptionAvailable(option.name, value);
							const isSelected = isOptionSelected(option.name, value);

							return (
								<button
									key={value}
									type="button"
									onClick={() => onOptionChange(option.name, value)}
									disabled={!isAvailable}
									className={`${styles.option} ${isSelected ? styles.selected : ""} ${!isAvailable ? styles.unavailable : ""}`}
									aria-pressed={isSelected}
								>
									{value}
								</button>
							);
						})}
					</div>
				</div>
			))}
		</div>
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// useVariantSelector Hook
// ─────────────────────────────────────────────────────────────────────────────
// Helper hook to manage variant selection state

export function useVariantSelector(
	options: ProductOption[],
	variants: ProductVariant[],
	initialVariant?: ProductVariant,
) {
	const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>(
		() => {
			if (initialVariant) {
				return initialVariant.selectedOptions;
			}
			// Default to first available variant
			const availableVariant =
				variants.find((v) => v.availableForSale) || variants[0];
			return availableVariant?.selectedOptions || [];
		},
	);

	const selectedVariant = variants.find((variant) =>
		variant.selectedOptions.every((opt) =>
			selectedOptions.some(
				(selected) =>
					selected.name === opt.name && selected.value === opt.value,
			),
		),
	);

	const handleOptionChange = (name: string, value: string) => {
		setSelectedOptions((prev) =>
			prev.map((opt) => (opt.name === name ? { ...opt, value } : opt)),
		);
	};

	return {
		selectedOptions,
		selectedVariant,
		handleOptionChange,
	};
}
