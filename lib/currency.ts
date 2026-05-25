import { Language } from './types';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

const CACHE_KEY = 'exchange_rates_cache';
const CACHE_TTL = 3600_000; // 1 hour

// Fallback: 1 USD = 12500 UZS, 1 RUB = 137 UZS
const FALLBACK_RATES: Record<string, number> = {
  USD: 1 / 12500,
  RUB: 1 / 137,
};

export type CurrencyCode = 'UZS' | 'USD' | 'RUB';

export const LANGUAGE_CURRENCY_MAP: Record<Language, CurrencyCode> = {
  uz: 'UZS',
  en: 'USD',
  ru: 'RUB',
};

interface CachedRates {
  rates: Record<string, number>;
  timestamp: number;
}

function getCached(): CachedRates | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data: CachedRates = JSON.parse(raw);
    if (Date.now() - data.timestamp < CACHE_TTL) return data;
  } catch {}
  return null;
}

function setCache(rates: Record<string, number>) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ rates, timestamp: Date.now() }));
  } catch {}
}

export async function fetchRates(): Promise<Record<string, number>> {
  const cached = getCached();
  if (cached) return cached.rates;

  try {
    const res = await fetch(`${API_BASE_URL}/exchange-rates/`);
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    const rates: Record<string, number> = data.rates || FALLBACK_RATES;
    setCache(rates);
    return rates;
  } catch {
    return FALLBACK_RATES;
  }
}

/**
 * Convert price from UZS to target currency.
 * rates = { USD: 0.00008, RUB: 0.0073 } (how many X per 1 UZS)
 */
export function convertFromUZS(
  priceUZS: number,
  toCurrency: CurrencyCode,
  rates: Record<string, number>
): number {
  if (toCurrency === 'UZS') return priceUZS;
  const rate = rates[toCurrency];
  if (!rate) return priceUZS;
  return priceUZS * rate;
}

export function formatCurrencyValue(
  amount: number,
  currency: CurrencyCode,
  language: Language
): string {
  if (amount == null) return '—';

  switch (currency) {
    case 'UZS':
      return `${Math.round(amount).toLocaleString('uz-UZ')} so'm`;
    case 'USD':
      return `$${Math.round(amount).toLocaleString('en-US')}`;
    case 'RUB':
      return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
    default:
      return `${amount}`;
  }
}
