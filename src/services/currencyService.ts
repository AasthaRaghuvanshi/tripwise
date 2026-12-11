import { CurrencyCode, CurrencyRate } from '../types/travel';

export const CURRENCY_RATES: Record<CurrencyCode, CurrencyRate> = {
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rateToEUR: 1.0 },
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', rateToEUR: 89.3913 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rateToEUR: 1.0852 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rateToEUR: 0.855 },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', rateToEUR: 165.2 },
  CAD: { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', flag: '🇨🇦', rateToEUR: 1.48 },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', rateToEUR: 1.66 },
  AED: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪', rateToEUR: 3.98 },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬', rateToEUR: 1.45 }
};

export function convertAmount(amountEUR: number, toCurrency: CurrencyCode): number {
  const rate = CURRENCY_RATES[toCurrency]?.rateToEUR ?? 1;
  return Math.round(amountEUR * rate);
}

export function convertToEUR(amount: number, fromCurrency: CurrencyCode): number {
  const rate = CURRENCY_RATES[fromCurrency]?.rateToEUR ?? 1;
  return Number((amount / rate).toFixed(2));
}

export function formatCurrency(amountEUR: number, currency: CurrencyCode, includeDecimals = false): string {
  const rate = CURRENCY_RATES[currency] || CURRENCY_RATES.EUR;
  const converted = amountEUR * rate.rateToEUR;

  if (currency === 'INR') {
    const rounded = Math.round(converted);
    return `${rate.symbol}${rounded.toLocaleString('en-IN')}`;
  }

  if (currency === 'JPY') {
    return `${rate.symbol}${Math.round(converted).toLocaleString('ja-JP')}`;
  }

  return `${rate.symbol}${converted.toLocaleString(undefined, {
    minimumFractionDigits: includeDecimals ? 2 : 0,
    maximumFractionDigits: includeDecimals ? 2 : 0
  })}`;
}

export function convertBetweenCurrencies(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  const fromRate = CURRENCY_RATES[from]?.rateToEUR || 1;
  const toRate = CURRENCY_RATES[to]?.rateToEUR || 1;
  const inEUR = amount / fromRate;
  return Math.round(inEUR * toRate);
}
