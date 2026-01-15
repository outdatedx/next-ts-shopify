"use client";

import { useEffect } from "react";

import { useAppStore } from "~/context/use-app-store";
import {
	gaTrackingId,
	isClient,
	isDev,
	isProd,
	sargaLog,
	sargaLogStyles,
} from "~/lib/constants";
import { GAScripts, useAppGA } from "~/lib/ga";

// ─────────────────────────────────────────────────────────────────────────────
// App Hooks Component
// ─────────────────────────────────────────────────────────────────────────────
// This component runs client-side hooks that should be active across the app.
// Include this in your root layout.

export const AppHooks = () => {
	// Console watermark in production
	useEffect(() => {
		if (isProd && isClient) {
			console.log(sargaLog, sargaLogStyles);
		}
	}, []);

	// Google Analytics
	if (gaTrackingId) {
		useAppGA();
	}

	// DX & A11y hooks
	useOverflowDebuggerInDev();
	useUserIsTabbing();
	useFontsLoaded();
	useEscapeKeyHandler();

	return gaTrackingId ? <GAScripts /> : null;
};

// ─────────────────────────────────────────────────────────────────────────────
// Overflow Debugger (Dev Only)
// ─────────────────────────────────────────────────────────────────────────────
// Press Cmd+I / Ctrl+I to toggle outline on all elements for debugging overflow

const useOverflowDebuggerInDev = () => {
	useEffect(() => {
		if (!isDev) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key === "i" && !e.shiftKey) {
				e.preventDefault();
				document.body.classList.toggle("debug-overflow");
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);
};

// ─────────────────────────────────────────────────────────────────────────────
// User Is Tabbing (A11y)
// ─────────────────────────────────────────────────────────────────────────────
// Adds 'user-is-tabbing' class to body when user navigates with keyboard

const useUserIsTabbing = () => {
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Tab") {
				document.body.classList.add("user-is-tabbing");
			}
		};

		const handleMouseDown = () => {
			document.body.classList.remove("user-is-tabbing");
		};

		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("mousedown", handleMouseDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("mousedown", handleMouseDown);
		};
	}, []);
};

// ─────────────────────────────────────────────────────────────────────────────
// Fonts Loaded
// ─────────────────────────────────────────────────────────────────────────────
// Waits for fonts to load, with a max timeout. Adds 'fonts-loaded' class.

const useFontsLoaded = () => {
	useEffect(() => {
		const maxWaitTime = 1500;

		const timeout = window.setTimeout(() => {
			onReady();
		}, maxWaitTime);

		function onReady() {
			window.clearTimeout(timeout);
			useAppStore.setState({ fontsLoaded: true });
			document.documentElement.classList.add("fonts-loaded");
		}

		try {
			document.fonts.ready
				.then(() => onReady())
				.catch((error: unknown) => {
					console.error("Font loading error:", error);
					onReady();
				});
		} catch (error) {
			console.error("Font loading error:", error);
			onReady();
		}
	}, []);
};

// ─────────────────────────────────────────────────────────────────────────────
// Escape Key Handler
// ─────────────────────────────────────────────────────────────────────────────
// Close modals/drawers on Escape key

const useEscapeKeyHandler = () => {
	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				const { cartOpen, mobileMenuOpen, searchOpen } = useAppStore.getState();
				if (cartOpen) useAppStore.setState({ cartOpen: false });
				if (mobileMenuOpen) useAppStore.setState({ mobileMenuOpen: false });
				if (searchOpen) useAppStore.setState({ searchOpen: false });
			}
		};

		window.addEventListener("keydown", handleEscape);
		return () => window.removeEventListener("keydown", handleEscape);
	}, []);
};
