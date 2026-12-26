/**
 * Checkout stays closed (/checkout goes to the shop) until it takes real payments.
 * CheckoutForm is still a mock: it makes up an order number and stores nothing. Replace
 * that with a real payment step before setting this to true; listing products isn't enough.
 */
export const CHECKOUT_OPEN: boolean = false;
