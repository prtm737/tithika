'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import districtsData from '@/data/assam-districts.json';

export interface District {
  name: string;
  english: string;
  lat: number;
  lng: number;
}

interface SettingsContextType {
  district: District;
  setDistrict: (districtName: string) => void;
  useAssameseNumerals: boolean;
  setUseAssameseNumerals: (val: boolean) => void;
  language: 'as' | 'en';
  setLanguage: (lang: 'as' | 'en') => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [district, setDistrictState] = useState<District>(() => {
    return districtsData.find(d => d.english === 'Kamrup Metropolitan') || districtsData[0];
  });
  
  const [useAssameseNumerals, setUseAssameseNumeralsState] = useState(true);
  const [language, setLanguageState] = useState<'as' | 'en'>('as');

  // Sync with localStorage on client mount
  useEffect(() => {
    const savedDistrict = localStorage.getItem('tithika_district');
    if (savedDistrict) {
      const match = districtsData.find(d => d.name === savedDistrict || d.english === savedDistrict);
      if (match) setDistrictState(match);
    }

    const savedNumerals = localStorage.getItem('tithika_numerals');
    if (savedNumerals !== null) {
      setUseAssameseNumeralsState(savedNumerals === 'true');
    }

    const savedLang = localStorage.getItem('tithika_language') as 'as' | 'en';
    if (savedLang === 'as' || savedLang === 'en') {
      setLanguageState(savedLang);
    }
  }, []);

  const setDistrict = (name: string) => {
    const match = districtsData.find(d => d.name === name || d.english === name);
    if (match) {
      setDistrictState(match);
      localStorage.setItem('tithika_district', match.name);
    }
  };

  const setUseAssameseNumerals = (val: boolean) => {
    setUseAssameseNumeralsState(val);
    localStorage.setItem('tithika_numerals', String(val));
  };

  const setLanguage = (lang: 'as' | 'en') => {
    setLanguageState(lang);
    setUseAssameseNumeralsState(lang === 'as'); // Auto-align numerals with UI language for perfect UX
    localStorage.setItem('tithika_language', lang);
  };

  return (
    <SettingsContext.Provider value={{
      district,
      setDistrict,
      useAssameseNumerals,
      setUseAssameseNumerals,
      language,
      setLanguage,
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
