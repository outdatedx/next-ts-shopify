"use client";

import type { ReactNode } from "react";

import { CartDrawer } from "~/components/cart";
import { Footer, Header } from "~/components/layout";

// ─────────────────────────────────────────────────────────────────────────────
// Site Shell
// ─────────────────────────────────────────────────────────────────────────────
// Client component wrapper for layout elements that use cart hooks

interface SiteShellProps {
	children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
	return (
		<>
			<Header />
			{children}
			<Footer />
			<CartDrawer />
		</>
	);
}
