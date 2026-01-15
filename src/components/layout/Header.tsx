"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useAppStore } from "~/context/use-app-store";
import { siteName } from "~/lib/constants";

import styles from "./Header.module.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Header Component
// ─────────────────────────────────────────────────────────────────────────────

export function Header() {
	const toggleCart = useAppStore((s) => s.toggleCart);
	const toggleMobileMenu = useAppStore((s) => s.toggleMobileMenu);
	const mobileMenuOpen = useAppStore((s) => s.mobileMenuOpen);

	return (
		<header className={styles.header}>
			<div className={styles.container}>
				{/* Mobile Menu Toggle */}
				<button
					type="button"
					onClick={toggleMobileMenu}
					className={styles.menuToggle}
					aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
					aria-expanded={mobileMenuOpen}
				>
					<span
						className={`${styles.menuIcon} ${mobileMenuOpen ? styles.open : ""}`}
					/>
				</button>

				{/* Logo */}
				<Link href="/" className={styles.logo}>
					{siteName}
				</Link>

				{/* Desktop Navigation */}
				<nav className={styles.nav} aria-label="Main navigation">
					<Link href="/collections/all" className={styles.navLink}>
						Shop
					</Link>
					<Link href="/collections" className={styles.navLink}>
						Collections
					</Link>
					<Link href="/about" className={styles.navLink}>
						About
					</Link>
				</nav>

				{/* Actions */}
				<div className={styles.actions}>
					<Link
						href="/search"
						className={styles.iconButton}
						aria-label="Search"
					>
						<SearchIcon />
					</Link>
					<CartButton />
				</div>
			</div>

			{/* Mobile Navigation */}
			<MobileMenu isOpen={mobileMenuOpen} />
		</header>
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// Cart Button - Lazy loads cart query after mount
// ─────────────────────────────────────────────────────────────────────────────

function CartButton() {
	const [mounted, setMounted] = useState(false);
	const toggleCart = useAppStore((s) => s.toggleCart);

	// Only run cart query after mount to avoid SSR issues
	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<button
			type="button"
			onClick={toggleCart}
			className={styles.cartButton}
			aria-label="Open cart"
		>
			<CartIcon />
			{mounted && <CartCount />}
		</button>
	);
}

// Separate component that uses the cart hook - only rendered after mount
function CartCount() {
	// Import dynamically to avoid SSR issues with React Query
	const [count, setCount] = useState(0);

	useEffect(() => {
		// Cart count will be fetched client-side after the component mounts
		// For now, show 0 - the actual cart integration happens when Shopify is connected
		setCount(0);
	}, []);

	if (count === 0) return null;

	return <span className={styles.cartCount}>{count}</span>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Mobile Menu
// ─────────────────────────────────────────────────────────────────────────────

function MobileMenu({ isOpen }: { isOpen: boolean }) {
	const setMobileMenuOpen = useAppStore((s) => s.setMobileMenuOpen);

	return (
		<nav
			className={`${styles.mobileMenu} ${isOpen ? styles.open : ""}`}
			aria-label="Mobile navigation"
			aria-hidden={!isOpen}
		>
			<Link
				href="/collections/all"
				className={styles.mobileLink}
				onClick={() => setMobileMenuOpen(false)}
			>
				Shop
			</Link>
			<Link
				href="/collections"
				className={styles.mobileLink}
				onClick={() => setMobileMenuOpen(false)}
			>
				Collections
			</Link>
			<Link
				href="/about"
				className={styles.mobileLink}
				onClick={() => setMobileMenuOpen(false)}
			>
				About
			</Link>
		</nav>
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// Icons
// ─────────────────────────────────────────────────────────────────────────────

function CartIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="9" cy="21" r="1" />
			<circle cx="20" cy="21" r="1" />
			<path d="m1 1 4 4h16l-1.5 9H7L5 5" />
		</svg>
	);
}

function SearchIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="11" cy="11" r="8" />
			<path d="m21 21-4.35-4.35" />
		</svg>
	);
}
