"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState, useTransition } from "react";

import { SiteShell } from "~/components/layout/SiteShell";

import styles from "./page.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Search Page
// ─────────────────────────────────────────────────────────────────────────────

export default function SearchPage() {
	return (
		<SiteShell>
			<main className={styles.main}>
				<div className={styles.container}>
					<h1 className={styles.title}>Search</h1>
					<Suspense fallback={<SearchFormSkeleton />}>
						<SearchForm />
					</Suspense>
					<Suspense fallback={<SearchResultsSkeleton />}>
						<SearchResults />
					</Suspense>
				</div>
			</main>
		</SiteShell>
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// Search Form
// ─────────────────────────────────────────────────────────────────────────────

function SearchForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [query, setQuery] = useState(searchParams.get("q") || "");
	const [isPending, startTransition] = useTransition();

	const handleSubmit = useCallback(
		(e: React.FormEvent) => {
			e.preventDefault();
			if (!query.trim()) return;

			startTransition(() => {
				router.push(`/search?q=${encodeURIComponent(query.trim())}`);
			});
		},
		[query, router],
	);

	return (
		<form onSubmit={handleSubmit} className={styles.form}>
			<input
				type="search"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder="Search products..."
				className={styles.input}
				autoFocus
			/>
			<button type="submit" className={styles.button} disabled={isPending}>
				{isPending ? "Searching..." : "Search"}
			</button>
		</form>
	);
}

function SearchFormSkeleton() {
	return (
		<div className={styles.form}>
			<div className={styles.inputSkeleton} />
			<div className={styles.buttonSkeleton} />
		</div>
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// Search Results
// ─────────────────────────────────────────────────────────────────────────────

function SearchResults() {
	const searchParams = useSearchParams();
	const query = searchParams.get("q");

	if (!query) {
		return (
			<div className={styles.empty}>
				<p>Enter a search term to find products.</p>
			</div>
		);
	}

	// Placeholder results - replace with actual Shopify search
	const placeholderResults = [
		{ handle: "product-1", title: "Product One", price: "$49.00" },
		{ handle: "product-2", title: "Product Two", price: "$79.00" },
		{ handle: "product-3", title: "Product Three", price: "$99.00" },
	];

	return (
		<div className={styles.results}>
			<p className={styles.resultsCount}>
				{placeholderResults.length} results for "{query}"
			</p>
			<div className={styles.grid}>
				{placeholderResults.map((product) => (
					<a
						key={product.handle}
						href={`/products/${product.handle}`}
						className={styles.card}
					>
						<div className={styles.cardImage} />
						<div className={styles.cardContent}>
							<h3 className={styles.cardTitle}>{product.title}</h3>
							<p className={styles.cardPrice}>{product.price}</p>
						</div>
					</a>
				))}
			</div>
		</div>
	);
}

function SearchResultsSkeleton() {
	return (
		<div className={styles.results}>
			<div className={styles.resultsCountSkeleton} />
			<div className={styles.grid}>
				{[1, 2, 3, 4].map((i) => (
					<div key={i} className={styles.cardSkeleton}>
						<div className={styles.cardImageSkeleton} />
						<div className={styles.cardContentSkeleton} />
					</div>
				))}
			</div>
		</div>
	);
}
