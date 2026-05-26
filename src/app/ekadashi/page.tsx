'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import ekadashiData from '@/data/ekadashi-2026.json';
import { Clock, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

export default function EkadashiPage() {
  const { useAssameseNumerals } = useSettings();
  const [isClient, setIsClient] = useState(false);
  const [today, setToday] = useState<Date>(new Date());

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Ekadashi...</div>;
  }

  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  // Sort and filter
  const sortedEkadashi = ekadashiData.map(e => {
    const itemDate = new Date(e.date);
    const isCompleted = itemDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    // Days difference
    const diffTime = itemDate.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return {
      ...e,
      isCompleted,
      diffDays,
    };
  });

  const nextEkadashi = sortedEkadashi.find(e => !e.isCompleted);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div className="bg-parchment/60 p-6 rounded-2xl border border-terracotta/10">
        <h1 className="text-2xl font-bold text-ink">একাদশী সূচী ২০২৬</h1>
        <p className="text-sm text-ink/65 mt-1">সম্পূৰ্ণ ২৪ টা একাদশীৰ সময়সূচী, পাৰণ আৰু মাহাত্ম্য</p>
      </div>

      {/* Next Ekadashi Spotlight Banner */}
      {nextEkadashi && (
        <div className="bg-gradient-to-r from-forest to-emerald-800 text-parchment p-8 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 opacity-10 w-48 h-48 rounded-full bg-parchment" />
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-parchment/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              <Clock className="h-3.5 w-3.5" />
              আগন্তুক একাদশী
            </span>
            <div className="space-y-1">
              <h2 className="text-3xl font-extrabold">{nextEkadashi.name}</h2>
              <p className="text-lg opacity-95">
                তাৰিখ: <span className="font-bold">{nextEkadashi.date}</span> ({nextEkadashi.day}) — {nextEkadashi.assameseMonth} মাহ
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-parchment/20 pt-4 text-sm">
              <div>
                <p className="opacity-80">একাদশী আৰম্ভ:</p>
                <p className="font-extrabold text-base">{nextEkadashi.start}</p>
              </div>
              <div>
                <p className="opacity-80">একাদশী সমাপ্ত:</p>
                <p className="font-extrabold text-base">{nextEkadashi.end}</p>
              </div>
            </div>

            {nextEkadashi.special && (
              <div className="inline-block rounded-lg bg-amber-500/20 border border-amber-400/30 px-3 py-1.5 text-xs font-bold text-amber-300">
                ✨ বিশেষত্ব: {nextEkadashi.special}
              </div>
            )}

            <div className="pt-2">
              <div className="inline-block bg-parchment text-forest font-extrabold px-6 py-2.5 rounded-xl shadow-md text-sm">
                {nextEkadashi.diffDays === 0 ? 'আজি একাদশী!' : nextEkadashi.diffDays === 1 ? 'কাইলৈ একাদশী' : `${fmtNum(nextEkadashi.diffDays)} দিন বাকী`}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ekadashi List Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-ink">বছৰটোৰ সকলো একাদশীৰ তালিকা</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedEkadashi.map((e, idx) => (
            <div
              key={idx}
              className={`
                bg-parchment border rounded-2xl p-5 flex flex-col justify-between transition-all duration-200
                ${e.isCompleted ? 'border-gray-200 opacity-60 bg-gray-50' : 'border-terracotta/15 hover:shadow-md hover:border-terracotta/35'}
              `}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className={`text-lg font-bold ${e.isCompleted ? 'text-ink/70' : 'text-ink'}`}>
                      {e.name}
                    </h4>
                    <p className="text-xs text-ink/50">{e.assameseMonth} মাহ ({e.paksha} পক্ষ)</p>
                  </div>
                  {e.isCompleted ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-200/50 px-2 py-1 rounded-md">
                      <CheckCircle2 className="h-3.5 w-3.5" /> অতীত
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-forest bg-forest/10 px-2 py-1 rounded-md">
                      <AlertCircle className="h-3.5 w-3.5 animate-pulse" /> {e.diffDays === 0 ? 'আজি!' : e.diffDays === 1 ? 'কাইলৈ!' : `${fmtNum(e.diffDays)} দিন বাকী`}
                    </span>
                  )}
                </div>

                <div className="border-t border-terracotta/5 pt-3 space-y-1.5 text-xs text-ink/75">
                  <p className="flex justify-between">
                    <span>তাৰিখ ও বাৰ:</span>
                    <span className="font-bold text-ink">{e.date} ({e.day})</span>
                  </p>
                  <p className="flex justify-between">
                    <span>পাৰণৰ সময় (Muhurta):</span>
                    <span className="font-bold text-terracotta">{e.muhurta}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
