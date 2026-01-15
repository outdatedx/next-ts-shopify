import { CART_FRAGMENT, IMAGE_FRAGMENT, MONEY_FRAGMENT } from './queries'

// ─────────────────────────────────────────────────────────────────────────────
// Cart Mutations
// ─────────────────────────────────────────────────────────────────────────────

export const CREATE_CART_MUTATION = /* GraphQL */ `
	mutation CreateCart {
		cartCreate {
			cart {
				...CartFragment
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const CREATE_CART_WITH_LINES_MUTATION = /* GraphQL */ `
	mutation CreateCartWithLines($lines: [CartLineInput!]!) {
		cartCreate(input: { lines: $lines }) {
			cart {
				...CartFragment
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const ADD_TO_CART_MUTATION = /* GraphQL */ `
	mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
		cartLinesAdd(cartId: $cartId, lines: $lines) {
			cart {
				...CartFragment
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const UPDATE_CART_LINES_MUTATION = /* GraphQL */ `
	mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
		cartLinesUpdate(cartId: $cartId, lines: $lines) {
			cart {
				...CartFragment
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const REMOVE_FROM_CART_MUTATION = /* GraphQL */ `
	mutation RemoveFromCart($cartId: ID!, $lineIds: [ID!]!) {
		cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
			cart {
				...CartFragment
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const UPDATE_CART_BUYER_IDENTITY_MUTATION = /* GraphQL */ `
	mutation UpdateCartBuyerIdentity($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) {
		cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) {
			cart {
				...CartFragment
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`

export const APPLY_DISCOUNT_CODE_MUTATION = /* GraphQL */ `
	mutation ApplyDiscountCode($cartId: ID!, $discountCodes: [String!]!) {
		cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
			cart {
				...CartFragment
				discountCodes {
					code
					applicable
				}
			}
			userErrors {
				field
				message
				code
			}
		}
	}
	${CART_FRAGMENT}
	${IMAGE_FRAGMENT}
	${MONEY_FRAGMENT}
`
