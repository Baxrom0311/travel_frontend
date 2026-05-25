import { Language } from './types';

/**
 * Berilgan ob'ektdan tilga mos field qaytaradi.
 * Masalan: getLocalized(hotel, 'name', 'en') -> hotel.name_en yoki hotel.name
 */
export function getLocalized<T extends Record<string, any>>(
  obj: T | null | undefined,
  field: string,
  lang: Language = 'uz'
): string {
  if (!obj) return '';
  const langField = `${field}_${lang}`;
  return obj[langField] || obj[field] || obj[`${field}_uz`] || '';
}

/**
 * Narxni chiroyli formatlash (UZS yoki USD).
 * Legacy helper — yangi kodda <PriceDisplay> yoki useCurrency().formatPrice ishlatish tavsiya etiladi.
 */
export function formatPrice(price: number, currency = 'UZS'): string {
  if (price == null) return '—';
  if (currency === 'UZS') {
    return `${Math.round(price).toLocaleString('uz-UZ')} so'm`;
  }
  if (currency === 'RUB') {
    return `${Math.round(price).toLocaleString('ru-RU')} ₽`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
