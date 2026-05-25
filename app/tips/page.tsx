'use client';

import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ScrollReveal } from '@/components/scroll-reveal';
import { useI18n } from '@/lib/i18n-context';
import { getSection } from '@/lib/translations';
import {
  Phone, AlertTriangle, Heart, Shield, Flame, Car,
  Banknote, Wifi, Zap, Clock, Languages, Globe,
} from 'lucide-react';

export default function TipsPage() {
  const { language } = useI18n();
  const t = getSection('tips', language);

  const EMERGENCY = [
    { icon: AlertTriangle, label: t.emergency_single, number: '112', color: 'bg-red-500', desc: t.emergency_all },
    { icon: Heart, label: t.ambulance, number: '103', color: 'bg-pink-500', desc: t.emergency_ambulance },
    { icon: Shield, label: t.police, number: '102', color: 'bg-blue-500', desc: t.emergency_police },
    { icon: Flame, label: t.fire, number: '101', color: 'bg-orange-500', desc: t.emergency_fire },
    { icon: Car, label: t.traffic_police, number: '104', color: 'bg-slate-500', desc: t.emergency_traffic },
  ];

  const USEFUL = [
    { icon: Phone, label: t.tourism_center, number: '+998 61 226 56 56', desc: t.tourism_desc },
    { icon: Phone, label: t.airport, number: '+998 62 223 45 67', desc: t.airport_desc },
    { icon: Phone, label: t.museums, number: '+998 62 375 77 79', desc: t.museums_desc },
  ];

  const PRACTICAL = [
    { icon: Banknote, title: t.currency_title, items: t.currency_items },
    { icon: Wifi, title: t.telecom_title, items: t.telecom_items },
    { icon: Zap, title: t.electricity_title, items: t.electricity_items },
    { icon: Clock, title: t.timezone_title, items: t.timezone_items },
    { icon: Languages, title: t.languages_title, items: t.languages_items },
    { icon: Globe, title: t.visa_title, items: t.visa_items },
  ];

  const TIPS = [
    { icon: '💧', title: t.tip_water, text: t.tip_water_text },
    { icon: '🕌', title: t.tip_dress, text: t.tip_dress_text },
    { icon: '🧴', title: t.tip_sun, text: t.tip_sun_text },
    { icon: '📸', title: t.tip_photo, text: t.tip_photo_text },
    { icon: '🛍️', title: t.tip_bargain, text: t.tip_bargain_text },
    { icon: '🍽️', title: t.tip_food, text: t.tip_food_text },
    { icon: '🚕', title: t.tip_taxi, text: t.tip_taxi_text },
    { icon: '💵', title: t.tip_tipping, text: t.tip_tipping_text },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[350px] overflow-hidden">
        <Image src="/images/ichan-kala.jpg" alt={t.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-3">{t.title}</h1>
          <p className="text-gray-200 text-lg max-w-2xl">{t.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        <ScrollReveal>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
            <AlertTriangle className="text-red-500" size={32} strokeWidth={2.5} />
            {t.emergency_title}
          </h2>
          <p className="text-muted-foreground mb-6">{t.emergency_subtitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EMERGENCY.map((e) => (
              <a
                key={e.number}
                href={`tel:${e.number}`}
                className="glass-card rounded-2xl p-5 text-center group hover:scale-105 transition-all"
              >
                <div className={`inline-flex w-14 h-14 rounded-xl ${e.color} items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                  <e.icon className="text-white" size={24} strokeWidth={2.5} />
                </div>
                <div className="text-3xl font-bold font-serif mb-1">{e.number}</div>
                <div className="text-sm font-semibold">{e.label}</div>
                <div className="text-[10px] text-muted-foreground mt-1">{e.desc}</div>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
            <Phone className="text-primary" size={32} strokeWidth={2.5} />
            {t.useful_title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {USEFUL.map((u) => (
              <a key={u.number} href={`tel:${u.number.replace(/\s/g, '')}`} className="glass-card rounded-2xl p-5 group">
                <u.icon className="text-primary mb-3" size={24} strokeWidth={2.5} />
                <div className="font-semibold text-lg mb-1">{u.label}</div>
                <div className="text-primary font-bold mb-1">{u.number}</div>
                <div className="text-xs text-muted-foreground">{u.desc}</div>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">{t.practical_title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRACTICAL.map((p) => (
              <div key={p.title} className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <p.icon size={20} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-serif font-bold text-lg">{p.title}</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {(p.items as unknown as string[]).map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">{t.tips_title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TIPS.map((tip) => (
              <div key={tip.icon} className="glass-card rounded-2xl p-5 text-center group">
                <div className="text-5xl mb-3 group-hover:scale-125 transition-transform">{tip.icon}</div>
                <h3 className="font-semibold mb-2">{tip.title}</h3>
                <p className="text-xs text-muted-foreground">{tip.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <Footer />
    </div>
  );
}
