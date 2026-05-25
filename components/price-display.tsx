'use client';

import { useCurrency } from '@/hooks/use-currency';

interface Props {
  price: number;
  suffix?: string;
  className?: string;
}

/**
 * Universal price display — auto-converts based on current language.
 * price is always in UZS (base currency from backend).
 */
export function PriceDisplay({ price, suffix, className = '' }: Props) {
  const { formatPrice } = useCurrency();

  if (price == null) return <span className={className}>—</span>;

  return (
    <span className={className}>
      {formatPrice(price)}
      {suffix && <span className="text-muted-foreground text-sm font-normal"> /{suffix}</span>}
    </span>
  );
}
