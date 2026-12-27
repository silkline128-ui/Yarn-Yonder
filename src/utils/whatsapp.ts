import { CartItem, CheckoutFormState, Currency } from '../types';
import { formatMoney } from './currency';

export const WHATSAPP_BASE_URL = 'https://wa.me/447861856344';

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function generateOrderRef(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `YY-${randomDigits}`;
}

export function buildOrderMessage(params: {
  orderRef: string;
  items: CartItem[];
  currency: Currency;
  customer: CheckoutFormState;
}): string {
  const { orderRef, items, currency, customer } = params;
  const totalUsd = items.reduce((sum, item) => sum + item.unitUsd * item.quantity, 0);
  const totalPkr = items.reduce((sum, item) => sum + item.unitPkr * item.quantity, 0);
  const primaryTotal =
    currency === Currency.PKR
      ? formatMoney(totalPkr, Currency.PKR)
      : formatMoney(totalUsd, Currency.USD);
  const secondaryTotal =
    currency === Currency.PKR
      ? formatMoney(totalUsd, Currency.USD)
      : formatMoney(totalPkr, Currency.PKR);

  const itemLines = items.map((item, idx) => {
    const lineTotal =
      currency === Currency.PKR
        ? formatMoney(item.unitPkr * item.quantity, Currency.PKR)
        : formatMoney(item.unitUsd * item.quantity, Currency.USD);
    return `${idx + 1}. ${item.title} (${item.category})\n   Shade: ${item.selectedColorway.name} | Option: ${item.selectedOption} | Qty: ${item.quantity} — ${lineTotal}`;
  });

  const sections = [
    `Hello Yarn & Yonder! I would like to place order #${orderRef}.`,
    '',
    'Order Items:',
    ...itemLines,
    '',
    `Estimated Subtotal: ${primaryTotal} (approx. ${secondaryTotal})`,
    `Preferred Currency: ${currency}`,
    `Payment Method: ${customer.paymentMethod}`,
    '',
    'Delivery Details:',
    `Name: ${customer.fullName.trim()}`,
    `City & Country: ${customer.cityAndCountry.trim()}`,
  ];

  if (customer.notes.trim()) {
    sections.push(`Notes: ${customer.notes.trim()}`);
  }

  sections.push('', 'Please confirm final shipping and availability. Thank you!');
  return sections.join('\n');
}

export function buildQuickProductMessage(params: {
  title: string;
  category: string;
  colorwayName: string;
  option: string;
  priceUsd: number;
  pricePkr: number;
  currency: Currency;
}): string {
  const primaryPrice =
    params.currency === Currency.PKR
      ? formatMoney(params.pricePkr, Currency.PKR)
      : formatMoney(params.priceUsd, Currency.USD);
  const secondaryPrice =
    params.currency === Currency.PKR
      ? formatMoney(params.priceUsd, Currency.USD)
      : formatMoney(params.pricePkr, Currency.PKR);

  return [
    `Hello Yarn & Yonder! I would like to order:`,
    '',
    `${params.title} (${params.category})`,
    `Shade: ${params.colorwayName}`,
    `Option: ${params.option}`,
    `Price: ${primaryPrice} (approx. ${secondaryPrice})`,
    '',
    'Could you share shipping and payment instructions?',
  ].join('\n');
}

export function buildCustomInquiryMessage(params: {
  subject: string;
  paletteName?: string;
  note?: string;
}): string {
  const lines = [
    'Hello Yarn & Yonder! I would like to inquire about a custom creation.',
    '',
    `Reference: ${params.subject}`,
  ];
  if (params.paletteName) {
    lines.push(`Palette: ${params.paletteName}`);
  }
  if (params.note) {
    lines.push(`Idea: ${params.note}`);
  }
  lines.push('', 'Please let me know your current turnaround time and quote.');
  return lines.join('\n');
}
