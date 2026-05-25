'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'recently_viewed';
const MAX_ITEMS = 10;

export interface RecentItem {
  id: number | string;
  type: 'hotel' | 'tour' | 'restaurant' | 'attraction';
  name: string;
  image?: string;
  href: string;
  viewedAt: number;
}

function getStored(): RecentItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function useRecentlyViewed() {
  const [items, setItems] = useState<RecentItem[]>([]);

  useEffect(() => {
    setItems(getStored());
  }, []);

  const add = (item: Omit<RecentItem, 'viewedAt'>) => {
    const stored = getStored().filter((i) => !(i.id === item.id && i.type === item.type));
    const updated = [{ ...item, viewedAt: Date.now() }, ...stored].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setItems(updated);
  };

  return { items, add };
}
