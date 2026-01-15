import { create } from 'zustand'

// ─────────────────────────────────────────────────────────────────────────────
// App Store
// ─────────────────────────────────────────────────────────────────────────────
// Global client-side state for the application.
// Extend this store as needed for your project.

export interface AppStore {
	// UI State
	fontsLoaded: boolean
	cartOpen: boolean
	mobileMenuOpen: boolean
	searchOpen: boolean

	// Actions
	setFontsLoaded: (loaded: boolean) => void
	setCartOpen: (open: boolean) => void
	toggleCart: () => void
	setMobileMenuOpen: (open: boolean) => void
	toggleMobileMenu: () => void
	setSearchOpen: (open: boolean) => void
	toggleSearch: () => void
}

export const useAppStore = create<AppStore>((set) => ({
	// Initial state
	fontsLoaded: false,
	cartOpen: false,
	mobileMenuOpen: false,
	searchOpen: false,

	// Actions
	setFontsLoaded: (fontsLoaded) => set({ fontsLoaded }),
	setCartOpen: (cartOpen) => set({ cartOpen, mobileMenuOpen: false }),
	toggleCart: () => set((s) => ({ cartOpen: !s.cartOpen, mobileMenuOpen: false })),
	setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen, cartOpen: false }),
	toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen, cartOpen: false })),
	setSearchOpen: (searchOpen) => set({ searchOpen }),
	toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
}))
