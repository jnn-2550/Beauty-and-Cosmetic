/**
 * Data shapes used across the prototype (documentation only, no runtime code).
 *
 * @typedef {{ sku: string, label: string, priceKes: number, stock: number, sizeMl?: number }} Variant
 * @typedef {{ id: string, slug: string, name: string, brand: string, category: string, description: string,
 *   source: "verified"|"supplier"|"unknown", reviewed?: string, variants: Variant[],
 *   ingredients: string[], tags: string[] }} Product
 * @typedef {{ id: string, inci: string, common: string, explanation: string, source: string, reviewed: string }} Ingredient
 * @typedef {{ sku: string, qty: number }} CartLine
 * @typedef {{ sku: string, title: string, qty: number, unitKes: number }} OrderLine  Immutable snapshot (FR-048)
 * @typedef {{ id: string, number: string, lines: OrderLine[], subtotal: number, delivery: number, discount: number,
 *   total: number, fulfilment: "delivery"|"pickup", status: "PENDING_PAYMENT"|"PAID"|"PROCESSING"|"PAYMENT_FAILED"|"CANCELLED",
 *   timeline: {at: string, text: string}[] }} Order
 * @typedef {{ id: string, productSlug?: string, customName?: string, cadence: string }} RoutineStep
 * @typedef {{ id: string, name: string, paused: boolean, steps: RoutineStep[] }} Routine
 */
export {};
