import { createStorefrontHooks } from '@bsmnt/storefront-hooks'

import { CART_COOKIE_KEY } from '~/lib/constants'
import { shopifyFetch } from '~/lib/shopify/client'
import {
    ADD_TO_CART_MUTATION,
    CREATE_CART_MUTATION,
    CREATE_CART_WITH_LINES_MUTATION,
    REMOVE_FROM_CART_MUTATION,
    UPDATE_CART_LINES_MUTATION,
} from '~/lib/shopify/mutations'
import { GET_CART_QUERY } from '~/lib/shopify/queries'
import type { Cart, CartMutationResponse, CartQueryResponse } from '~/lib/shopify/types'

// ─────────────────────────────────────────────────────────────────────────────
// Storefront Hooks
// ─────────────────────────────────────────────────────────────────────────────
// Using @bsmnt/storefront-hooks for cart state management with TanStack Query

export const {
	QueryClientProvider,
	useCartQuery,
	useAddLineItemsToCartMutation,
	useOptimisticCartUpdate,
	useRemoveLineItemsFromCartMutation,
	useUpdateLineItemsInCartMutation,
} = createStorefrontHooks<Cart>({
	cartCookieKey: CART_COOKIE_KEY,
	createCartIfNotFound: true,

	fetchers: {
		fetchCart: async (cartId: string) => {
			const data = await shopifyFetch<CartQueryResponse>({
				query: GET_CART_QUERY,
				variables: { cartId },
				cache: 'no-store',
			})

			if (!data.cart) {
				throw new Error('Cart not found')
			}

			return data.cart
		},
	},

	mutators: {
		createCart: async () => {
			const data = await shopifyFetch<{ cartCreate: CartMutationResponse }>({
				query: CREATE_CART_MUTATION,
				cache: 'no-store',
			})

			if (data.cartCreate.userErrors.length > 0) {
				throw new Error(data.cartCreate.userErrors[0]?.message)
			}

			return { data: data.cartCreate.cart }
		},

		createCartWithLines: async (lines) => {
			const data = await shopifyFetch<{ cartCreate: CartMutationResponse }>({
				query: CREATE_CART_WITH_LINES_MUTATION,
				variables: {
					lines: lines.map((line) => ({
						merchandiseId: line.merchandiseId,
						quantity: line.quantity,
					})),
				},
				cache: 'no-store',
			})

			if (data.cartCreate.userErrors.length > 0) {
				throw new Error(data.cartCreate.userErrors[0]?.message)
			}

			return { data: data.cartCreate.cart }
		},

		addLineItemsToCart: async (cartId, lines) => {
			const data = await shopifyFetch<{ cartLinesAdd: CartMutationResponse }>({
				query: ADD_TO_CART_MUTATION,
				variables: {
					cartId,
					lines: lines.map((line) => ({
						merchandiseId: line.merchandiseId,
						quantity: line.quantity,
					})),
				},
				cache: 'no-store',
			})

			if (data.cartLinesAdd.userErrors.length > 0) {
				throw new Error(data.cartLinesAdd.userErrors[0]?.message)
			}

			return { data: data.cartLinesAdd.cart, userErrors: data.cartLinesAdd.userErrors }
		},

		updateLineItemsInCart: async (cartId, lines) => {
			const data = await shopifyFetch<{ cartLinesUpdate: CartMutationResponse }>({
				query: UPDATE_CART_LINES_MUTATION,
				variables: {
					cartId,
					lines: lines.map((line) => ({
						id: line.merchandiseId,
						quantity: line.quantity,
					})),
				},
				cache: 'no-store',
			})

			if (data.cartLinesUpdate.userErrors.length > 0) {
				throw new Error(data.cartLinesUpdate.userErrors[0]?.message)
			}

			return { data: data.cartLinesUpdate.cart, userErrors: data.cartLinesUpdate.userErrors }
		},

		removeLineItemsFromCart: async (cartId, lineIds) => {
			const data = await shopifyFetch<{ cartLinesRemove: CartMutationResponse }>({
				query: REMOVE_FROM_CART_MUTATION,
				variables: {
					cartId,
					lineIds,
				},
				cache: 'no-store',
			})

			if (data.cartLinesRemove.userErrors.length > 0) {
				throw new Error(data.cartLinesRemove.userErrors[0]?.message)
			}

			return { data: data.cartLinesRemove.cart, userErrors: data.cartLinesRemove.userErrors }
		},
	},

	logging: {
		onError(type, error) {
			console.error(`[Cart Error] ${type}:`, error)
		},
		onSuccess(type, data) {
			if (process.env.NODE_ENV === 'development') {
				console.log(`[Cart] ${type}:`, data)
			}
		},
	},
})
