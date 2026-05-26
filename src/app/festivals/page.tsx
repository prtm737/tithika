'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import festivalsData from '@/data/festivals-2026.json';
import { Sparkles, Calendar, Search } from 'lucide-react';

export default function FestivalsPage() {
  const { useAssameseNumerals } = useSettings();
  const [filter, setFilter] = useState<'all' | 'major' | 'national'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Festivals...</div>;
  }

  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  // Today calculation
  const today = new Date();
  
  // Filter and compute remaining days
  const processedFestivals = festivalsData
    .map(f => {
      const fDate = new Date(f.date);
      const isCompleted = fDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      const diffTime = fDate.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      return {
        ...f,
        isCompleted,
        diffDays,
      };
    })
    .filter(f => {
      // Filter by type
      if (filter === 'major' && f.type !== 'major') return false;
      if (filter === 'national' && f.type !== 'national') return false;

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return f.name.toLowerCase().includes(query) || f.english.toLowerCase().includes(query);
      }
      return true;
    });

  const nextFestival = processedFestivals.filter(f => !f.isCompleted).sort((a, b) => a.diffDays - b.diffDays)[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div className="bg-parchment/60 p-6 rounded-2xl border border-terracotta/10">
        <h1 className="text-2xl font-bold text-ink">উৎসৱ আৰু ছুটীৰ দিন ২০২৬</h1>
        <p className="text-sm text-ink/65 mt-1">অসমীয়া কৃষ্টি-সংস্কৃতিৰ বিহু, ধৰ্মীয় উৎসৱ আৰু চৰকাৰী ছুটীৰ দিনপঞ্জী</p>
      </div>

      {/* Spotlight Card */}
      {nextFestival && (
        <div className="bg-gradient-to-br from-terracotta to-saffron text-parchment p-8 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 w-64 h-64 rounded-full bg-parchment" />
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-parchment/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              আটাইতকৈ ওচৰৰ উৎসৱ
            </span>
            <div className="space-y-1">
              <h2 className="text-3xl font-extrabold">{nextFestival.name}</h2>
              <p className="text-lg opacity-95">
                তাৰিখ: <span className="font-bold">{nextFestival.date}</span> ({nextFestival.english})
              </p>
            </div>
            
            <div className="pt-2">
              <div className="inline-block bg-parchment text-terracotta font-extrabold px-6 py-2.5 rounded-xl shadow-md text-sm">
                {nextFestival.diffDays === 0 ? 'আজি উৎসৱ!' : nextFestival.diffDays === 1 ? 'কাইলৈ উৎসৱ' : `${fmtNum(nextFestival.diffDays)} দিন বাকী`}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-parchment/60 p-4 rounded-xl border border-terracotta/10">
        <div className="flex flex-wrap gap-2">
          {(['all', 'major', 'national'] as const).map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`
                px-4 py-2 rounded-xl text-xs font-bold transition-all
                ${filter === t
                  ? 'bg-terracotta text-parchment shadow-md'
                  : 'bg-parchment text-ink/75 border border-terracotta/10 hover:bg-terracotta/5'}
              `}
            >
              {t === 'all' ? 'সকলো' : t === 'major' ? 'ধৰ্মীয় ও লোক উৎসৱ' : 'চৰকাৰী ছুটী'}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 rounded-xl border border-terracotta/20 bg-parchment/60 px-3 py-2 shadow-sm max-w-xs w-full">
          <Search className="h-4 w-4 text-terracotta/60" />
          <input
            type="text"
            placeholder="উৎসৱৰ নাম সন্ধান কৰক..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs font-semibold text-ink focus:outline-none w-full"
          />
        </div>
      </div>

      {/* Festivals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {processedFestivals.map((f, idx) => (
          <div
            key={idx}
            className={`
              bg-parchment border rounded-2xl p-5 flex flex-col justify-between transition-all duration-200
              ${f.isCompleted ? 'border-gray-200 opacity-60 bg-gray-50' : 'border-terracotta/15 hover:shadow-md hover:border-terracotta/35'}
            `}
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-base font-extrabold text-ink">{f.name}</h4>
                  <p className="text-[10px] text-ink/40 font-bold uppercase tracking-wider">{f.english}</p>
                </div>
                <span className={`
                  text-[10px] font-extrabold px-2 py-0.5 rounded-full
                  ${f.type === 'major' ? 'bg-sindoor/10 text-sindoor' : 'bg-amber/10 text-amber'}
                `}>
                  {f.type === 'major' ? 'উৎসৱ' : 'ছুটী'}
                </span>
              </div>

              <div className="border-t border-terracotta/5 pt-3 flex justify-between items-center text-xs">
                <span className="text-ink/60 font-semibold flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-terracotta" />
                  {f.date}
                </span>
                
                {!f.isCompleted && (
                  <span className="font-extrabold text-terracotta">
                    {f.diffDays === 0 ? 'আজি!' : f.diffDays === 1 ? 'কাইলৈ!' : `${fmtNum(f.diffDays)} দিন বাকী`}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
