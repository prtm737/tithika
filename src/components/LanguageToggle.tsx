'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useSettings();

  return (
    <button
      onClick={() => setLanguage(language === 'as' ? 'en' : 'as')}
      className="flex items-center gap-1.5 rounded-full border border-terracotta/25 bg-parchment/50 px-3 py-1 text-xs font-bold text-terracotta hover:bg-terracotta/10 transition-colors shadow-sm"
      aria-label="Toggle Language"
    >
      <span className={language === 'as' ? 'text-terracotta font-extrabold' : 'text-ink/50'}>অসমীয়া</span>
      <span className="text-terracotta/30">|</span>
      <span className={language === 'en' ? 'text-terracotta font-extrabold' : 'text-ink/50'}>EN</span>
    </button>
  );
}
