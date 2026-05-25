'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useI18n } from '@/lib/i18n-context';
import { getSection } from '@/lib/translations';
import { getHotels, getHotelOptions } from '@/lib/api-client';
import { FALLBACK_IMAGES } from '@/lib/constants';
import { CityEnum, Hotel, HotelOptions } from '@/lib/types';
import { Search, MapPin, Star, ArrowRight } from 'lucide-react';
import { FavoriteButton } from '@/components/favorite-button';
import { Stagger, StaggerItem, HoverCard } from '@/components/motion';
import { TiltCard } from '@/components/tilt-card';
import { NearestPlaces, NearestItem } from '@/components/nearest-places';
import { CompareButton } from '@/components/compare-button';
import { AddToTripButton } from '@/components/add-to-trip-button';
import { PriceDisplay } from '@/components/price-display';
import { useCurrency } from '@/hooks/use-currency';
import dynamic from 'next/dynamic';

const SplitMapView = dynamic(() => import('@/components/split-map-view').then((m) => m.SplitMapView), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted animate-pulse rounded-2xl" />,
});

export default function AccommodationPage() {
  const { language } = useI18n();
  const { formatPrice } = useCurrency();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [options, setOptions] = useState<HotelOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState<CityEnum | 'all'>('all');
  const [stars, setStars] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price_low' | 'price_high' | 'rating' | 'name_az'>('default');

  const t = getSection('accommodation', language);
  const tc = getSection('common', language);
  const ts = getSection('sort', language);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [data, opts] = await Promise.all([
        getHotels({ page_size: 50 }, language),
        getHotelOptions(language),
      ]);
      setHotels(data);
      setOptions(opts);
      setLoading(false);
    })();
  }, [language]);

  const filtered = hotels.filter((h) => {
    if (search && !h.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (city !== 'all' && h.city !== city) return false;
    if (stars !== 'all' && h.stars !== stars) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'price_low': return a.price_per_night - b.price_per_night;
      case 'price_high': return b.price_per_night - a.price_per_night;
      case 'rating': return (b.rating || 0) - (a.rating || 0);
      case 'name_az': return a.name.localeCompare(b.name);
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[400px] overflow-hidden">
        <Image
          src="/images/hotel-traditional.jpg"
          alt={t.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">{t.title}</h1>
          <p className="text-gray-200 text-lg max-w-2xl">{t.subtitle}</p>
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto px-4 py-8">
        {/* Filters */}
        <div className="glass rounded-2xl p-6 mb-8 -mt-24 relative z-10">
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
            <p className="text-sm text-muted-foreground">
              {sorted.length} {t.found_count}
            </p>
            <NearestPlaces
              label={t.nearest}
              items={hotels.map((h) => ({
                id: h.id,
                name: h.name,
                latitude: h.latitude,
                longitude: h.longitude,
                image: h.cover_image,
                href: `/accommodation/${h.id}`,
                subtitle: `${h.city_label} · ${h.stars}★ · ⭐ ${h.rating}`,
              }))}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tc.search}
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-border focus:border-primary outline-none text-sm"
              />
            </div>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value as CityEnum | 'all')}
              className="h-12 px-4 rounded-xl bg-white border border-border focus:border-primary outline-none text-sm"
            >
              <option value="all">{t.all_cities}</option>
              {options?.cities.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <select
              value={String(stars)}
              onChange={(e) => setStars(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="h-12 px-4 rounded-xl bg-white border border-border focus:border-primary outline-none text-sm"
            >
              <option value="all">{t.filter_stars}</option>
              {options?.stars.map((s) => (
                <option key={s} value={s}>{s} ★</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-12 px-4 rounded-xl bg-white border border-border focus:border-primary outline-none text-sm"
            >
              <option value="default">{ts.label}: {ts.default}</option>
              <option value="price_low">{ts.price_low}</option>
              <option value="price_high">{ts.price_high}</option>
              <option value="rating">{ts.rating}</option>
              <option value="name_az">{ts.name_az}</option>
            </select>
          </div>
        </div>

        {/* Results with split map */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6">
          <div className="order-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1,2,3,4].map(i => <div key={i} className="h-96 glass-card rounded-2xl animate-pulse" />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 glass rounded-2xl">
                <p className="text-muted-foreground">{t.no_hotels}</p>
              </div>
            ) : (
              <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sorted.map((h) => (
                  <StaggerItem key={h.id}>
                    <div className="glass-card rounded-2xl overflow-hidden group relative">
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
                    <AddToTripButton
                      type="hotel"
                      id={h.id}
                      name={h.name}
                      image={h.cover_image}
                      latitude={h.latitude}
                      longitude={h.longitude}
                    />
                    <CompareButton id={h.id} />
                    <FavoriteButton
                      type="hotel"
                      id={h.id}
                      name={h.name}
                      image={h.cover_image || undefined}
                      href={`/accommodation/${h.id}`}
                    />
                  </div>
                  <Link href={`/accommodation/${h.id}`} className="block">
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={h.cover_image || FALLBACK_IMAGES.hotel}
                        alt={h.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 400px"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute top-3 left-3 glass-strong px-3 py-1 rounded-full text-xs font-semibold">
                        ★ {h.stars}
                      </div>
                      <div className="absolute bottom-3 left-3 glass-strong px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Star size={10} className="fill-amber-500 text-amber-500" />
                        {h.rating}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-base mb-2 line-clamp-1">{h.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                        <MapPin size={12} /> {h.city_label}
                      </p>
                      <div className="flex items-end justify-between border-t border-border/50 pt-3">
                        <div>
                          <div className="text-lg font-bold text-primary">{formatPrice(h.price_per_night)}</div>
                          <div className="text-[10px] text-muted-foreground">/ {tc.per_night}</div>
                        </div>
                        <span className="text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          {tc.details} <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </div>

          {/* MAP */}
          <div className="order-2 lg:sticky lg:top-20 lg:self-start h-[500px] lg:h-[calc(100vh-120px)]">
            {!loading && sorted.length > 0 && (
              <SplitMapView
                items={sorted.map((h) => ({
                  id: h.id,
                  name: h.name,
                  latitude: h.latitude,
                  longitude: h.longitude,
                  href: `/accommodation/${h.id}`,
                  image: h.cover_image,
                  icon: '🏨',
                  subtitle: `${h.stars}★ · ⭐ ${h.rating} · ${formatPrice(h.price_per_night)}`,
                  color: h.is_featured ? '#d5a642' : '#3b82f6',
                }))}
                markerColor="#3b82f6"
              />
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
