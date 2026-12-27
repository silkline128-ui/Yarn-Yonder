import { Currency } from '../types';

export const PKR_PER_USD = 278;

export function formatMoney(amount: number, currency: Currency): string {
  if (currency === Currency.USD) {
    return `$${amount.toLocaleString('en-US', {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `PKR ${Math.round(amount).toLocaleString('en-US')}`;
}

export function getPrimaryAndSecondaryPrice(
  priceUsd: number,
  pricePkr: number,
  activeCurrency: Currency,
): { primary: string; secondary: string } {
  if (activeCurrency === Currency.PKR) {
    return {
      primary: formatMoney(pricePkr, Currency.PKR),
      secondary: formatMoney(priceUsd, Currency.USD),
    };
  }
  return {
    primary: formatMoney(priceUsd, Currency.USD),
    secondary: formatMoney(pricePkr, Currency.PKR),
  };
}
