'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import { getAssameseDate } from '@/lib/assamese-calendar';
import { getTithi, getNakshatra, getYoga, getKarana } from '@/lib/tithi-calculator';
import { getSunTimes } from '@/lib/sunrise-sunset';
import { formatPanjikaForWhatsApp, openWhatsApp } from '@/lib/whatsapp-message';
import DistrictSelector from '@/components/DistrictSelector';
import festivalsData from '@/data/festivals-2026.json';
import ekadashiData from '@/data/ekadashi-2026.json';
import { Sunrise, Sunset, Moon, Share2, Calendar as CalendarIcon, Clock } from 'lucide-react';

export default function TodayPanchang() {
  const { district, useAssameseNumerals } = useSettings();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Tithika...</div>;
  }

  // Perform computations for selectedDate
  const assameseDateObj = getAssameseDate(selectedDate);
  const tithiDetails = getTithi(selectedDate);
  const nakshatra = getNakshatra(selectedDate);
  const yoga = getYoga(selectedDate);
  const karana = getKarana(selectedDate);
  const sunTimes = getSunTimes(selectedDate, district.lat, district.lng);

  // Formatting helper
  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  // Gregorian formatted date
  const gregorianDateStr = selectedDate.toLocaleDateString('as-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const weekdayStr = selectedDate.toLocaleDateString('as-IN', { weekday: 'long' });

  // Today's festival lookup
  const yyyymmdd = selectedDate.toISOString().split('T')[0];
  const todayFestival = festivalsData.find((f) => f.date === yyyymmdd);

  // Next Ekadashi countdown
  const nextEkadashi = ekadashiData
    .map((e) => ({ ...e, parsedDate: new Date(e.date) }))
    .filter((e) => e.parsedDate >= new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()))
    .sort((a, b) => a.parsedDate.getTime() - b.parsedDate.getTime())[0];

  let ekadashiCountdown = '';
  if (nextEkadashi) {
    const diffTime = nextEkadashi.parsedDate.getTime() - new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()).getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) {
      ekadashiCountdown = 'আজি একাদশী!';
    } else if (diffDays === 1) {
      ekadashiCountdown = 'কাইলৈ একাদশী';
    } else {
      ekadashiCountdown = `${fmtNum(diffDays)} দিন বাকী`;
    }
  }

  const handleShare = () => {
    const shareText = formatPanjikaForWhatsApp({
      gregorianDate: selectedDate.toLocaleDateString('en-GB'),
      assameseDate: fmtNum(assameseDateObj.day),
      assameseMonth: assameseDateObj.month,
      tithi: tithiDetails.tithi,
      paksha: tithiDetails.paksha,
      nakshatra,
      sunrise: sunTimes.sunrise,
      sunset: sunTimes.sunset,
      festival: todayFestival?.name,
    });
    openWhatsApp(shareText);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-parchment/60 p-4 rounded-xl border border-terracotta/10">
        <div>
          <h1 className="text-2xl font-bold text-ink">আজিৰ পঞ্জিকা</h1>
          <p className="text-xs text-ink/60">নিখুঁত দৈনিক তিথি, নক্ষত্ৰ আৰু জ্যোতিষ গণনা</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <DistrictSelector />
          <div className="flex items-center gap-2 rounded-lg border border-terracotta/20 bg-parchment/60 px-3 py-1.5 shadow-sm">
            <CalendarIcon className="h-4 w-4 text-terracotta" />
            <input
              type="date"
              value={yyyymmdd}
              onChange={(e) => e.target.value && setSelectedDate(new Date(e.target.value))}
              className="bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Center Column: Hero Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-terracotta to-saffron p-8 text-parchment shadow-xl transition-all duration-300 hover:shadow-2xl">
            {/* Background design elements */}
            <div className="absolute -right-16 -bottom-16 opacity-10 w-64 h-64 rounded-full bg-parchment" />
            <div className="absolute right-8 top-8 opacity-20">
              <Moon className="h-16 w-16" />
            </div>

            <div className="space-y-4">
              <span className="inline-block rounded-full bg-parchment/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                {weekdayStr}
              </span>
              
              <div className="space-y-1">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                  {fmtNum(assameseDateObj.day)} {assameseDateObj.month}
                </h2>
                <p className="text-lg font-medium opacity-90">
                  শকাব্দ {fmtNum(assameseDateObj.sakaYear)} — ঋতু: {assameseDateObj.monthIndex <= 2 ? 'গ্ৰীষ্ম' : assameseDateObj.monthIndex <= 4 ? 'বৰ্ষা' : assameseDateObj.monthIndex <= 6 ? 'শৰৎ' : assameseDateObj.monthIndex <= 8 ? 'হেমন্ত' : assameseDateObj.monthIndex <= 10 ? 'শীত' : 'বসন্ত'}
                </p>
              </div>

              <div className="border-t border-parchment/20 pt-4 mt-2">
                <p className="text-sm opacity-80">গ্ৰেগৰিয়ান কেলেণ্ডাৰ মতে:</p>
                <p className="text-xl font-bold">{gregorianDateStr}</p>
              </div>

              {todayFestival && (
                <div className="inline-flex items-center gap-2 rounded-lg bg-sindoor/40 px-4 py-2 text-sm font-semibold border border-parchment/20 animate-pulse">
                  🎉 {todayFestival.name}
                </div>
              )}
            </div>
          </div>

          {/* Sunrise/Sunset Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 bg-parchment border border-terracotta/10 p-4 rounded-2xl shadow-sm hover:scale-[1.02] transition-transform">
              <div className="rounded-xl bg-amber/10 p-2 text-amber">
                <Sunrise className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] text-ink/50 uppercase font-bold tracking-wider">সূৰ্য উদয়</p>
                <p className="text-sm font-extrabold text-ink">{fmtNum(sunTimes.sunrise)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-parchment border border-terracotta/10 p-4 rounded-2xl shadow-sm hover:scale-[1.02] transition-transform">
              <div className="rounded-xl bg-terracotta/10 p-2 text-terracotta">
                <Sunset className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] text-ink/50 uppercase font-bold tracking-wider">সূৰ্য অস্ত</p>
                <p className="text-sm font-extrabold text-ink">{fmtNum(sunTimes.sunset)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-parchment border border-terracotta/10 p-4 rounded-2xl shadow-sm hover:scale-[1.02] transition-transform">
              <div className="rounded-xl bg-moon/10 p-2 text-moon">
                <Moon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] text-ink/50 uppercase font-bold tracking-wider">চন্দ্ৰ উদয়</p>
                <p className="text-sm font-extrabold text-ink">{fmtNum(sunTimes.moonrise)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-parchment border border-terracotta/10 p-4 rounded-2xl shadow-sm hover:scale-[1.02] transition-transform">
              <div className="rounded-xl bg-ink/10 p-2 text-ink/80">
                <Moon className="h-6 w-6 rotate-180" />
              </div>
              <div>
                <p className="text-[10px] text-ink/50 uppercase font-bold tracking-wider">চন্দ্ৰ অস্ত</p>
                <p className="text-sm font-extrabold text-ink">{fmtNum(sunTimes.moonset)}</p>
              </div>
            </div>
          </div>

          {/* Panchang Details */}
          <div className="bg-parchment border border-terracotta/15 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-ink border-b border-terracotta/10 pb-3 mb-4">বিশেষ জ্যোতিষীয় বিবরণ</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="flex justify-between items-center py-2.5 border-b border-terracotta/5">
                <span className="text-sm text-ink/75 font-semibold">তিথি (Tithi)</span>
                <span className="text-sm font-extrabold text-terracotta">{tithiDetails.tithi} ({tithiDetails.paksha} পক্ষ)</span>
              </div>

              <div className="flex justify-between items-center py-2.5 border-b border-terracotta/5">
                <span className="text-sm text-ink/75 font-semibold">নক্ষত্ৰ (Nakshatra)</span>
                <span className="text-sm font-extrabold text-ink">{nakshatra}</span>
              </div>

              <div className="flex justify-between items-center py-2.5 border-b border-terracotta/5 md:border-0">
                <span className="text-sm text-ink/75 font-semibold">যোগ (Yoga)</span>
                <span className="text-sm font-extrabold text-ink">{yoga}</span>
              </div>

              <div className="flex justify-between items-center py-2.5">
                <span className="text-sm text-ink/75 font-semibold">কৰণ (Karana)</span>
                <span className="text-sm font-extrabold text-ink">{karana}</span>
              </div>

            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Cards */}
        <div className="space-y-6">
          {/* WhatsApp share card */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-parchment shadow-md">
                <Share2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-extrabold text-emerald-950">হোৱাটছএপত শ্বেয়াৰ কৰক</h3>
              <p className="text-sm text-emerald-800 leading-relaxed">
                আজিৰ পঞ্জিকাৰ সুন্দৰ বিবরণ বন্ধুবৰ্গ আৰু পৰিয়ালৰ সৈতে এতিয়াই শ্বেয়াৰ কৰক।
              </p>
            </div>
            <button
              onClick={handleShare}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-parchment hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg"
            >
              হোৱাটছএপত শ্বেয়াৰ কৰক
            </button>
          </div>

          {/* Countdown Card */}
          {nextEkadashi && (
            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-amber-800">
                  <Clock className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">আগন্তুক একাদশী</span>
                </div>
                
                <h3 className="text-xl font-extrabold text-amber-950">{nextEkadashi.name}</h3>
                
                <div className="space-y-1">
                  <p className="text-sm text-amber-900/80">
                    তাৰিখ: <span className="font-bold">{nextEkadashi.date}</span> ({nextEkadashi.day})
                  </p>
                  <p className="text-sm text-amber-900/80">
                    পক্ষ: <span className="font-bold">{nextEkadashi.paksha}</span> পক্ষ
                  </p>
                </div>

                <div className="border-t border-amber-200/60 pt-3 mt-2 flex justify-between items-center">
                  <span className="text-xs text-amber-700 font-bold">একাদশী সময়</span>
                  <span className="text-xs font-bold text-amber-950 bg-amber-200/50 px-2.5 py-1 rounded-md">
                    {nextEkadashi.muhurta}
                  </span>
                </div>

                <div className="mt-4 rounded-2xl bg-amber-600/90 text-parchment text-center py-2.5 text-sm font-extrabold shadow-sm">
                  {ekadashiCountdown}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
