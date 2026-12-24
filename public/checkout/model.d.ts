import type { Product } from './catalog.js';
export interface Cart { product: Product; quantity: number; delivery: string; paid: boolean }
export const SAMPLE_PACK_PRICE: number;
export function readCart(search: string): Cart;
export function totals(cart: Cart): { subtotal: number; shipping: number; total: number };
export function nextQuery(cart: Cart, paid?: boolean): string;
