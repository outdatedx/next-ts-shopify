"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useMemo } from "react";

import { gaTrackingId, siteOrigin } from "./constants";

declare global {
	interface Window {
		gtag: undefined | ((...args: unknown[]) => void);
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Page View Tracking
// ─────────────────────────────────────────────────────────────────────────────

export const pageview = (url: string) => {
	if (!window.gtag) {
		console.warn("window.gtag is not defined");
		return;
	}
	window.gtag("config", gaTrackingId, {
		page_path: url,
	});
};

// ─────────────────────────────────────────────────────────────────────────────
// Event Tracking
// ─────────────────────────────────────────────────────────────────────────────

interface GAEvent {
	action: string;
	category: string;
	label: string;
	value?: string | number;
}

export const event = ({ action, category, label, value }: GAEvent) => {
	if (!window.gtag) {
		console.warn("window.gtag is not defined");
		return;
	}
	window.gtag("event", action, {
		event_category: category,
		event_label: label,
		value,
	});
};

// ─────────────────────────────────────────────────────────────────────────────
// E-commerce Events
// ─────────────────────────────────────────────────────────────────────────────

interface ProductData {
	id: string;
	name: string;
	price: number;
	currency: string;
	variant?: string;
	quantity?: number;
}

export const trackViewItem = (product: ProductData) => {
	if (!window.gtag) return;
	window.gtag("event", "view_item", {
		currency: product.currency,
		value: product.price,
		items: [
			{
				item_id: product.id,
				item_name: product.name,
				price: product.price,
				quantity: product.quantity || 1,
				item_variant: product.variant,
			},
		],
	});
};

export const trackAddToCart = (product: ProductData) => {
	if (!window.gtag) return;
	window.gtag("event", "add_to_cart", {
		currency: product.currency,
		value: product.price * (product.quantity || 1),
		items: [
			{
				item_id: product.id,
				item_name: product.name,
				price: product.price,
				quantity: product.quantity || 1,
				item_variant: product.variant,
			},
		],
	});
};

// ─────────────────────────────────────────────────────────────────────────────
// GA Scripts Component
// ─────────────────────────────────────────────────────────────────────────────

export const GAScripts = () => {
	if (!gaTrackingId) return null;

	return (
		<>
			<Script
				strategy="afterInteractive"
				async
				src={`https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}`}
			/>
			<Script
				id="gtag-init"
				strategy="afterInteractive"
				dangerouslySetInnerHTML={{
					__html: `
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', '${gaTrackingId}', {
							page_path: window.location.pathname,
						});
					`,
				}}
			/>
		</>
	);
};

// ─────────────────────────────────────────────────────────────────────────────
// GA Hook for App
// ─────────────────────────────────────────────────────────────────────────────

export const useAppGA = () => {
	const pathname = usePathname();

	const url = useMemo(() => siteOrigin + (pathname ?? ""), [pathname]);

	useEffect(() => {
		if (gaTrackingId) {
			pageview(url);
		}
	}, [pathname, url]);
};
