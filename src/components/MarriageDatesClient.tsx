'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import { Heart, Sparkles, Star } from 'lucide-react';

interface MarriageDate {
  date: string;
  day: string;
  assameseMonth: string;
  assameseDate: string;
  tithi: string;
  nakshatra: string;
  lagna: string;
  special?: string;
}

const MARRIAGE_DATES_2026: MarriageDate[] = [
  { date: '2026-01-22', day: 'বৃহস্পতিবাৰ', assameseMonth: 'মাঘ', assameseDate: '৮', tithi: 'পঞ্চমী', nakshatra: 'উত্তৰাষাঢ়া', lagna: 'কুম্ভ', special: 'শ্ৰী পঞ্চমী শুভ যোগ' },
  { date: '2026-01-28', day: 'বুধবাৰ', assameseMonth: 'মাঘ', assameseDate: '১৪', tithi: 'দশমী', nakshatra: 'ৰোহিণী', lagna: 'মেষ' },
  { date: '2026-02-04', day: 'বুধবাৰ', assameseMonth: 'মাঘ', assameseDate: '২১', tithi: 'দ্বিতীয়া', nakshatra: 'মৃগশিৰা', lagna: 'বৃষ' },
  { date: '2026-02-11', day: 'সোমবাৰ', assameseMonth: 'মাঘ', assameseDate: '২৮', tithi: 'নৱমী', nakshatra: 'অনুৰাধা', lagna: 'মিথুন' },
  { date: '2026-04-18', day: 'শনিবাৰ', assameseMonth: 'বহাগ', assameseDate: '৫', tithi: 'তৃতীয়া', nakshatra: 'কৃত্তিকা', lagna: 'সিংহ', special: 'অক্ষয় তৃতীয়া শুভ যোগ' },
  { date: '2026-04-26', day: 'দেওবাৰ', assameseMonth: 'বহাগ', assameseDate: '১৩', tithi: 'দশমী', nakshatra: 'মঘা', lagna: 'কন্যা' },
  { date: '2026-05-02', day: 'শনিবাৰ', assameseMonth: 'বহাগ', assameseDate: '১৯', tithi: 'দ্বিতীয়া', nakshatra: 'স্বাতী', lagna: 'তুলা' },
  { date: '2026-05-18', day: 'সোমবাৰ', assameseMonth: 'জেঠ', assameseDate: '৪', tithi: 'তৃতীয়া', nakshatra: 'ৰোহিণী', lagna: 'ধনু' },
  { date: '2026-06-22', day: 'সোমবাৰ', assameseMonth: 'আহাৰ', assameseDate: '৮', tithi: 'সপ্তমী', nakshatra: 'হস্তা', lagna: 'বৃশ্চিক' },
  { date: '2026-11-23', day: 'সোমবাৰ', assameseMonth: 'আঘোণ', assameseDate: '৯', tithi: 'চতুৰ্দশী', nakshatra: 'ৰেৱতী', lagna: 'মকৰ' },
  { date: '2026-12-02', day: 'বুধবাৰ', assameseMonth: 'আঘোণ', assameseDate: '১৮', tithi: 'অষ্টমী', nakshatra: 'উত্তৰভাদ্ৰপদ', lagna: 'মীন' },
  { date: '2026-12-11', day: 'শুক্ৰবাৰ', assameseMonth: 'আঘোণ', assameseDate: '২৭', tithi: 'ত্ৰয়োদশী', nakshatra: 'চিত্ৰা', lagna: 'ধনু' },
];

export default function MarriageDatesClient() {
  const { useAssameseNumerals } = useSettings();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Marriage Dates...</div>;
  }

  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div className="bg-parchment/60 p-6 rounded-2xl border border-terracotta/10 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink flex items-center gap-2">
            <Heart className="h-6 w-6 text-sindoor fill-sindoor" />
            শুভ বিবাহৰ লগ্ন ও মুহূৰ্ত ২০২৬
          </h1>
          <p className="text-sm text-ink/65 mt-1">শাস্ত্ৰসন্মত গ্ৰহ-নক্ষত্ৰ আৰু তিথি অনুযায়ী শুভ বিবাহৰ দিনসমূহ</p>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-amber-50/50 border border-amber-200 rounded-3xl p-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="bg-amber-500/10 p-3 rounded-2xl text-amber-600">
          <Sparkles className="h-8 w-8" />
        </div>
        <p className="text-sm text-amber-950 font-medium leading-relaxed">
          বিবাহৰ শুভ মুহূৰ্তসমূহ সূৰ্য্য সিদ্ধান্ত আৰু সনাতন জ্যোতিষ শাস্ত্ৰৰ বিধি অনুসৰি গণনা কৰা হৈছে। প্ৰতিটো লগ্নৰ লগত অনুকূল নক্ষত্ৰ আৰু তিথি সংযোগ কৰা হৈছে যাতে দাম্পত্য জীৱন সুখময় হয়।
        </p>
      </div>

      {/* Marriage Dates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MARRIAGE_DATES_2026.map((m, idx) => (
          <div
            key={idx}
            className="bg-parchment border border-terracotta/15 hover:border-terracotta/35 rounded-3xl p-6 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold text-sindoor bg-sindoor/10 px-2.5 py-1 rounded-full">
                    {m.assameseMonth} মাহ — {fmtNum(m.assameseDate)} বহাগ
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-ink/50 block">{m.day}</span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-ink">{fmtNum(m.date.split('-')[2])} {m.date.split('-')[1] === '01' ? 'জানুৱাৰী' : m.date.split('-')[1] === '02' ? 'ফেব্ৰুৱাৰী' : m.date.split('-')[1] === '04' ? 'এপ্ৰিল' : m.date.split('-')[1] === '05' ? 'মে' : m.date.split('-')[1] === '06' ? 'জুন' : m.date.split('-')[1] === '11' ? 'নৱেম্বৰ' : 'ডিচেম্বৰ'}</h3>
                <p className="text-xs font-extrabold text-terracotta">{fmtNum(m.date.split('-')[0])} বৰ্ষ</p>
              </div>

              <div className="border-t border-terracotta/5 pt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-parchment/50 p-2 rounded-xl border border-terracotta/5">
                  <p className="text-[10px] text-ink/40 font-bold">তিথি</p>
                  <p className="font-bold text-ink mt-0.5">{m.tithi}</p>
                </div>
                <div className="bg-parchment/50 p-2 rounded-xl border border-terracotta/5">
                  <p className="text-[10px] text-ink/40 font-bold">নক্ষত্ৰ</p>
                  <p className="font-bold text-ink mt-0.5">{m.nakshatra}</p>
                </div>
                <div className="bg-parchment/50 p-2 rounded-xl border border-terracotta/5">
                  <p className="text-[10px] text-ink/40 font-bold">লগ্ন</p>
                  <p className="font-bold text-ink mt-0.5">{m.lagna}</p>
                </div>
              </div>

              {m.special && (
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-500/10 px-3 py-2 rounded-2xl border border-amber-500/10">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500 flex-shrink-0" />
                  <span>{m.special}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
