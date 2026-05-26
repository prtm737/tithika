'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';
import districtsData from '@/data/assam-districts.json';

export default function DistrictSelector() {
  const { district, setDistrict } = useSettings();

  return (
    <div className="flex items-center gap-2 rounded-lg border border-terracotta/20 bg-parchment/60 px-3 py-1.5 shadow-sm hover:border-terracotta/40 transition-colors">
      <MapPin className="h-4 w-4 text-terracotta flex-shrink-0" />
      <select
        value={district.name}
        onChange={(e) => setDistrict(e.target.value)}
        className="bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
      >
        {districtsData.map((d) => (
          <option key={d.name} value={d.name} className="text-ink bg-parchment">
            {d.name} ({d.english})
          </option>
        ))}
      </select>
    </div>
  );
}
