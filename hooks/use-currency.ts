'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n-context';
import {
  CurrencyCode,
  LANGUAGE_CURRENCY_MAP,
  fetchRates,
  convertFromUZS,
  formatCurrencyValue,
} from '@/lib/currency';

export function useCurrency() {
  const { language } = useI18n();
  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [loading, setLoading] = useState(true);

  const currency: CurrencyCode = LANGUAGE_CURRENCY_MAP[language];

  useEffect(() => {
    fetchRates().then((r) => {
      setRates(r);
      setLoading(false);
    });
  }, []);

  const convert = (priceUZS: number): number => {
    if (!rates) return priceUZS;
    return convertFromUZS(priceUZS, currency, rates);
  };

  const formatPrice = (priceUZS: number): string => {
    if (priceUZS == null) return '—';
    if (!rates) return formatCurrencyValue(priceUZS, 'UZS', language);
    const converted = convertFromUZS(priceUZS, currency, rates);
    return formatCurrencyValue(converted, currency, language);
  };

  return { convert, formatPrice, loading, currency };
}
