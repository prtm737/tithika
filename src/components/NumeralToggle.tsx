'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';

export default function NumeralToggle() {
  const { useAssameseNumerals, setUseAssameseNumerals } = useSettings();

  return (
    <button
      onClick={() => setUseAssameseNumerals(!useAssameseNumerals)}
      className="flex items-center gap-1.5 rounded-full border border-terracotta/25 bg-parchment/50 px-3 py-1 text-xs font-bold text-terracotta hover:bg-terracotta/10 transition-colors shadow-sm"
      aria-label="Toggle Numeral System"
    >
      <span className={useAssameseNumerals ? 'text-terracotta font-extrabold' : 'text-ink/50'}>১৪</span>
      <span className="text-terracotta/30">|</span>
      <span className={!useAssameseNumerals ? 'text-terracotta font-extrabold' : 'text-ink/50'}>14</span>
    </button>
  );
}
