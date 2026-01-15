"use client";

import { RealViewportProvider } from "next-real-viewport";
import { type ReactNode, useEffect, useState } from "react";

import { QueryClientProvider } from "~/storefront/hooks";

// ─────────────────────────────────────────────────────────────────────────────
// Cart Provider
// ─────────────────────────────────────────────────────────────────────────────
// Wraps the app with cart context and real viewport provider

interface CartProviderProps {
	children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<QueryClientProvider>
			{/* Only render RealViewportProvider after mount to avoid hydration mismatch */}
			{mounted ? (
				<RealViewportProvider>{children}</RealViewportProvider>
			) : (
				children
			)}
		</QueryClientProvider>
	);
}
