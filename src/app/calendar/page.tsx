'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import { getAssameseDate } from '@/lib/assamese-calendar';
import { getTithi } from '@/lib/tithi-calculator';
import festivalsData from '@/data/festivals-2026.json';
import ekadashiData from '@/data/ekadashi-2026.json';
import assameseMonthsData from '@/data/assamese-months.json';
import { ChevronLeft, ChevronRight, Moon } from 'lucide-react';

const WEEK_DAYS_AS = ['দেও', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্ৰ', 'শনি'];
const WEEK_DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// We map solar boundaries in 2026/2027 to traditional month selector indices.
// Each month selection maps to an entry from our calendar boundaries.
const MONTH_ENTRIES = [
  { index: 0, id: 10, nameAs: 'মাঘ', nameEn: 'Maagh', start: new Date('2026-01-14'), end: new Date('2026-02-12'), saka: 1947 },
  { index: 1, id: 11, nameAs: 'ফাগুন', nameEn: 'Phagun', start: new Date('2026-02-13'), end: new Date('2026-03-14'), saka: 1947 },
  { index: 2, id: 12, nameAs: 'চ\'ত', nameEn: 'Choit', start: new Date('2026-03-15'), end: new Date('2026-04-13'), saka: 1947 },
  { index: 3, id: 1, nameAs: 'বহাগ', nameEn: 'Bohaag', start: new Date('2026-04-14'), end: new Date('2026-05-14'), saka: 1948 },
  { index: 4, id: 2, nameAs: 'জেঠ', nameEn: 'Jeth', start: new Date('2026-05-15'), end: new Date('2026-06-14'), saka: 1948 },
  { index: 5, id: 3, nameAs: 'আহাৰ', nameEn: 'Aahar', start: new Date('2026-06-15'), end: new Date('2026-07-15'), saka: 1948 },
  { index: 6, id: 4, nameAs: 'শাওণ', nameEn: 'Saon', start: new Date('2026-07-16'), end: new Date('2026-08-15'), saka: 1948 },
  { index: 7, id: 5, nameAs: 'ভাদ', nameEn: 'Bhaad', start: new Date('2026-08-16'), end: new Date('2026-09-15'), saka: 1948 },
  { index: 8, id: 6, nameAs: 'আহিন', nameEn: 'Aahin', start: new Date('2026-09-16'), end: new Date('2026-10-15'), saka: 1948 },
  { index: 9, id: 7, nameAs: 'কাতি', nameEn: 'Kaati', start: new Date('2026-10-16'), end: new Date('2026-11-14'), saka: 1948 },
  { index: 10, id: 8, nameAs: 'আঘোণ', nameEn: 'Aaghon', start: new Date('2026-11-15'), end: new Date('2026-12-14'), saka: 1948 },
  { index: 11, id: 9, nameAs: 'পুহ', nameEn: 'Pooh', start: new Date('2026-12-15'), end: new Date('2027-01-13'), saka: 1948 },
];

export default function CalendarPage() {
  const { useAssameseNumerals, language } = useSettings();
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(3); // Default to Bohaag (Index 3)
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Find current active Assamese month to set default dynamically
    const today = new Date();
    const match = MONTH_ENTRIES.find(m => today >= m.start && today <= m.end);
    if (match) {
      setSelectedMonthIdx(match.index);
    }
  }, []);

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Calendar...</div>;
  }

  const activeMonth = MONTH_ENTRIES[selectedMonthIdx];
  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  // Navigation helpers
  const handlePrevMonth = () => {
    setSelectedMonthIdx(prev => (prev > 0 ? prev - 1 : MONTH_ENTRIES.length - 1));
  };

  const handleNextMonth = () => {
    setSelectedMonthIdx(prev => (prev < MONTH_ENTRIES.length - 1 ? prev + 1 : 0));
  };

  // Find start day index (0 = Sun, etc.) of the Assamese month's solar start date
  const startDayOfWeek = activeMonth.start.getDay();
  
  // Total days in this Assamese Month
  const totalDays = Math.floor(
    (activeMonth.end.getTime() - activeMonth.start.getTime()) / (1000 * 60 * 60 * 24)
  ) + 1;

  // Build days grid
  const days = [];
  
  // Empty slots before first day
  for (let i = 0; i < startDayOfWeek; i++) {
    days.push(null);
  }

  // Days of the Assamese month
  for (let d = 1; d <= totalDays; d++) {
    const dayDate = new Date(activeMonth.start.getTime() + (d - 1) * (1000 * 60 * 60 * 24));
    const tithiDetails = getTithi(dayDate);

    // Festival check
    const dateStr = dayDate.toISOString().split('T')[0];
    const festival = festivalsData.find(f => f.date === dateStr || (f.endDate && dateStr >= f.date && dateStr <= f.endDate));
    
    // Ekadashi check
    const ekadashi = ekadashiData.find(e => e.date === dateStr);

    days.push({
      assameseDay: d,
      date: dayDate,
      tithi: tithiDetails.tithi,
      isPurnima: tithiDetails.isPurnima,
      isAmavasya: tithiDetails.isAmavasya,
      festival: festival?.name,
      ekadashi: ekadashi,
      isToday: new Date().toDateString() === dayDate.toDateString(),
    });
  }

  // Gregorian range formatting for subtitle
  const startMonthName = activeMonth.start.toLocaleDateString(language === 'as' ? 'as-IN' : 'en-US', { month: 'long' });
  const endMonthName = activeMonth.end.toLocaleDateString(language === 'as' ? 'as-IN' : 'en-US', { month: 'long' });
  
  const gregorianSubtitle = language === 'as'
    ? `${startMonthName} ${fmtNum(activeMonth.start.getDate())} - ${endMonthName} ${fmtNum(activeMonth.end.getDate())}, ${fmtNum(activeMonth.start.getFullYear())}`
    : `${startMonthName} ${activeMonth.start.getDate()} - ${endMonthName} ${activeMonth.end.getDate()}, ${activeMonth.start.getFullYear()}`;

  const dayHeaders = language === 'as' ? WEEK_DAYS_AS : WEEK_DAYS_EN;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Month Selector Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-parchment/60 p-4 rounded-2xl border border-terracotta/10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-ink">
            {language === 'as' ? activeMonth.nameAs : activeMonth.nameEn} {fmtNum(activeMonth.saka ? activeMonth.saka : 1948)}
          </h1>
          <p className="text-sm font-semibold text-terracotta mt-0.5">
            {language === 'as' ? 'গ্ৰেগৰিয়ান তাৰিখ: ' : 'Gregorian: '} {gregorianSubtitle}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-2 rounded-lg border border-terracotta/20 hover:bg-terracotta/10 text-terracotta transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <select
            value={selectedMonthIdx}
            onChange={(e) => setSelectedMonthIdx(Number(e.target.value))}
            className="bg-parchment border border-terracotta/20 rounded-xl px-4 py-2 font-bold text-sm text-ink focus:outline-none cursor-pointer hover:bg-terracotta/5"
          >
            {MONTH_ENTRIES.map((m) => (
              <option key={m.index} value={m.index}>
                {language === 'as' ? m.nameAs : m.nameEn}
              </option>
            ))}
          </select>

          <button
            onClick={handleNextMonth}
            className="p-2 rounded-lg border border-terracotta/20 hover:bg-terracotta/10 text-terracotta transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="bg-parchment border border-terracotta/15 rounded-3xl p-4 shadow-sm overflow-hidden">
        
        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-terracotta/10 pb-2 mb-2">
          {dayHeaders.map(d => (
            <div key={d} className="text-center text-sm font-extrabold text-terracotta py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1.5 md:gap-3">
          {days.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="min-h-[90px] bg-parchment/10 rounded-xl" />;
            }

            const isHoliday = day.date.getDay() === 0 || day.festival; // Sundays or festivals
            const gregorianDay = day.date.getDate();
            const gregorianMonth = day.date.toLocaleDateString(language === 'as' ? 'as-IN' : 'en-US', { month: 'short' });
            
            return (
              <div
                key={`day-${day.assameseDay}`}
                className={`
                  relative rounded-2xl p-2.5 min-h-[95px] md:min-h-[105px] border flex flex-col justify-between transition-all duration-200 cursor-pointer hover:bg-amber/5
                  ${day.isToday ? 'border-terracotta bg-terracotta/5 ring-1 ring-terracotta/50 shadow-md' : 'border-terracotta/10 bg-parchment'}
                  ${day.isPurnima ? 'border-moon bg-moon/5' : ''}
                  ${day.isAmavasya ? 'border-gray-300 bg-gray-50' : ''}
                `}
              >
                {/* Top Row: Assamese Day (large) & Gregorian Day (small) */}
                <div className="flex justify-between items-start">
                  <span className={`text-2xl font-extrabold ${isHoliday ? 'text-sindoor' : 'text-terracotta'}`}>
                    {fmtNum(day.assameseDay)}
                  </span>
                  <span className="text-[9px] font-bold text-ink/40 bg-ink/5 px-1 rounded">
                    {gregorianDay} {gregorianMonth}
                  </span>
                </div>

                {/* Center Content: Tithi / Festivals */}
                <div className="space-y-1 mt-1 flex-grow">
                  {/* Tithi name */}
                  <p className={`text-[10px] leading-tight font-semibold ${
                    day.isPurnima ? 'text-moon font-extrabold' :
                    day.isAmavasya ? 'text-gray-500 font-extrabold' :
                    day.ekadashi ? 'text-forest font-extrabold' :
                    'text-ink/65'
                  }`}>
                    {language === 'as' ? day.tithi : (day.isPurnima ? 'Purnima' : day.isAmavasya ? 'Amavasya' : day.tithi)}
                  </p>

                  {/* Festival tag */}
                  {day.festival && (
                    <div className="text-[8px] md:text-[9px] text-sindoor font-bold leading-tight bg-sindoor/10 px-1 rounded inline-block truncate max-w-full">
                      🎉 {day.festival}
                    </div>
                  )}

                  {/* Ekadashi tag */}
                  {day.ekadashi && (
                    <div className="text-[8px] md:text-[9px] text-forest font-bold leading-tight bg-forest/10 px-1 rounded inline-block">
                      {language === 'as' ? '🌿 একাদশী' : '🌿 Ekadashi'}
                    </div>
                  )}
                </div>

                {/* Bottom Row Icons */}
                <div className="flex justify-end items-center gap-1 mt-1">
                  {day.isPurnima && <Moon className="h-3 w-3 text-moon fill-moon" />}
                  {day.isAmavasya && <Moon className="h-3 w-3 text-gray-400 fill-gray-400" />}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Map Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 bg-parchment/40 p-4 rounded-xl border border-terracotta/10 text-xs font-semibold text-ink/75">
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-terracotta/5 border border-terracotta" />
          {language === 'as' ? 'আজিৰ দিন' : 'Today'}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-moon/5 border border-moon" />
          {language === 'as' ? 'পূৰ্ণিমা' : 'Purnima'}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-gray-50 border border-gray-300" />
          {language === 'as' ? 'অমাবস্যা' : 'Amavasya'}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-forest/10 border border-forest/20 text-forest" />
          {language === 'as' ? 'একাদশী' : 'Ekadashi'}
        </span>
      </div>
    </div>
  );
}
