import { JetBrains_Mono, Syne } from "next/font/google";

import { CartProvider } from "~/context/cart-provider";

import { AppHooks } from "./app-hooks";
import { metadata } from "./metadata";

import "~/styles/globals.scss";

// Re-export metadata
export { metadata };

// ─────────────────────────────────────────────────────────────────────────────
// Fonts
// ─────────────────────────────────────────────────────────────────────────────

const syne = Syne({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-primary",
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-mono",
});

// ─────────────────────────────────────────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────────────────────────────────────────

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${syne.variable} ${jetbrainsMono.variable}`}>
			<body>
				<CartProvider>
					<AppHooks />
					{children}
				</CartProvider>
			</body>
		</html>
	);
}
