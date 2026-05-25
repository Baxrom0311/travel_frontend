'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRecentlyViewed } from '@/hooks/use-recently-viewed';
import { useI18n } from '@/lib/i18n-context';
import { getSection } from '@/lib/translations';
import { Clock } from 'lucide-react';

export function RecentlyViewed() {
  const { items } = useRecentlyViewed();
  const { language } = useI18n();
  const t = getSection('recently_viewed', language);

  if (items.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
        <Clock size={20} className="text-primary" /> {t.title}
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {items.map((item) => (
          <Link
            key={`${item.type}-${item.id}`}
            href={item.href}
            className="flex-shrink-0 w-48 glass-card rounded-xl overflow-hidden group hover:shadow-lg transition-shadow"
          >
            <div className="relative h-28 overflow-hidden">
              <Image
                src={item.image || '/images/ichan-kala.jpg'}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
                sizes="192px"
                unoptimized
              />
            </div>
            <div className="p-3">
              <p className="text-sm font-medium line-clamp-1">{item.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{item.type}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
