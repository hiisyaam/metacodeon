/*
 * How the shop names the payment methods. The labels are interface copy, so
 * they live here rather than in a demo JSON file, and every page that shows a
 * method reads them from one place.
 */
import { type Order } from './types';

export type PaymentMethod = Order['payment'];

export const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  card: 'Card',
  paypal: 'PayPal',
  applepay: 'Apple Pay',
};

export const PAYMENT_METHODS = Object.keys(PAYMENT_LABEL) as PaymentMethod[];

export function paymentLabel(id: string): string {
  return PAYMENT_LABEL[id as PaymentMethod] ?? id;
}
