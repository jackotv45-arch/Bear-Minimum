import { products } from './catalog.js';
// Montants en centimes. Aucun prestataire de paiement n’est encore branché.
export const SAMPLE_PACK_PRICE = 1800;
export function readCart(search) {
  const params = new URLSearchParams(search);
  const product = products.find(item => item.id === params.get('product')) || products[0];
  const raw = Number(params.get('qty') ?? 1);
  const quantity = Number.isInteger(raw) ? Math.min(12, Math.max(0, raw)) : 1;
  const delivery = params.get('delivery') === 'express' ? 'express' : 'standard';
  return { product, quantity, delivery, paid: params.get('result') === 'success' && quantity > 0 };
}
export function totals(cart) {
  const subtotal = cart.quantity * SAMPLE_PACK_PRICE;
  const shipping = cart.quantity === 0 ? 0 : cart.delivery === 'express' ? 790 : 490;
  return { subtotal, shipping, total: subtotal + shipping };
}
export function nextQuery(cart, paid = false) {
  const params = new URLSearchParams({ product: cart.product.id, qty: String(cart.quantity), delivery: cart.delivery });
  if (paid) params.set('result', 'success');
  return '?' + params.toString();
}
