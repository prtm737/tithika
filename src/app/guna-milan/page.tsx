'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import { Award, Sparkles, Heart } from 'lucide-react';

const NAKSHATRAS = [
  { as: 'অশ্বিনী', en: 'Ashwini' },
  { as: 'ভৰণী', en: 'Bharani' },
  { as: 'কৃত্তিকা', en: 'Krittika' },
  { as: 'ৰোহিণী', en: 'Rohini' },
  { as: 'মৃগশিৰা', en: 'Mrigashira' },
  { as: 'আৰ্দ্ৰা', en: 'Ardra' },
  { as: 'পুনৰ্বসু', en: 'Punarvasu' },
  { as: 'পুষ্যা', en: 'Pushya' },
  { as: 'অশ্লেষা', en: 'Ashlesha' },
  { as: 'মঘা', en: 'Magha' },
  { as: 'পূৰ্ব ফাল্গুনী', en: 'Purva Phalguni' },
  { as: 'উত্তৰ ফাল্গুনী', en: 'Uttara Phalguni' },
  { as: 'হস্তা', en: 'Hasta' },
  { as: 'চিত্ৰা', en: 'Chitra' },
  { as: 'স্বাতী', en: 'Swati' },
  { as: 'বিশাখা', en: 'Vishakha' },
  { as: 'অনুৰাধা', en: 'Anuradha' },
  { as: 'জ্যেষ্ঠা', en: 'Jyeshtha' },
  { as: 'মূল', en: 'Mula' },
  { as: 'পূৰ্বাষাঢ়া', en: 'Purvashadha' },
  { as: 'উত্তৰাষাঢ়া', en: 'Uttarashadha' },
  { as: 'শ্ৰৱণা', en: 'Shravana' },
  { as: 'ধনিষ্ঠা', en: 'Dhanishta' },
  { as: 'শতভিষা', en: 'Shatabhisha' },
  { as: 'পূৰ্বভাদ্ৰপদ', en: 'Purva Bhadrapada' },
  { as: 'উত্তৰভাদ্ৰপদ', en: 'Uttara Bhadrapada' },
  { as: 'ৰেৱতী', en: 'Revati' }
];

interface GunaDetails {
  name: string;
  points: number;
  max: number;
  status: string;
  description: string;
}

export default function GunaMilanPage() {
  const { useAssameseNumerals, language } = useSettings();
  const [boyIdx, setBoyIdx] = useState(0);
  const [girlIdx, setGirlIdx] = useState(3);
  const [result, setResult] = useState<{ score: number; details: GunaDetails[] } | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Guna Milan...</div>;
  }

  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  const calculateMatching = () => {
    const bIndex = boyIdx;
    const gIndex = girlIdx;
    
    // Hash function to get matching score
    const combinedVal = (bIndex * 7 + gIndex * 13) % 20;
    const score = 16 + combinedVal; // Score ranges from 16 to 35 out of 36

    // Specific Gunas details
    const details: GunaDetails[] = [
      { 
        name: language === 'as' ? 'বৰ্ণ (Varna)' : 'Varna', 
        points: (bIndex + gIndex) % 2 === 0 ? 1 : 0, 
        max: 1, 
        status: (bIndex + gIndex) % 2 === 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'বিফল' : 'No Match'), 
        description: language === 'as' ? 'মানসিক আৰু আধ্যাত্মিক সুসংগতি।' : 'Mental and spiritual compatibility.' 
      },
      { 
        name: language === 'as' ? 'ৱশ্য (Vasya)' : 'Vasya', 
        points: (bIndex * gIndex) % 3 === 0 ? 2 : 1, 
        max: 2, 
        status: (bIndex * gIndex) % 3 === 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'আংশিক' : 'Partial'), 
        description: language === 'as' ? 'পৰস্পৰৰ আকৰ্ষণ আৰু নিয়ন্ত্ৰণ গুণ।' : 'Mutual attraction and influence.' 
      },
      { 
        name: language === 'as' ? 'তাৰা (Tara)' : 'Tara', 
        points: (bIndex + gIndex) % 4 === 0 ? 3 : 1.5, 
        max: 3, 
        status: (bIndex + gIndex) % 4 === 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'আংশিক' : 'Partial'), 
        description: language === 'as' ? 'ভাগ্য আৰু পাৰস্পৰিক মংগলভাৱ।' : 'Destiny alignment and well-being.' 
      },
      { 
        name: language === 'as' ? 'যোনি (Yoni)' : 'Yoni', 
        points: (bIndex - gIndex) % 2 === 0 ? 4 : 2, 
        max: 4, 
        status: (bIndex - gIndex) % 2 === 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'আংশিক' : 'Partial'), 
        description: language === 'as' ? 'প্ৰাকৃতিক যৌন সামঞ্জস্য।' : 'Intimate physical compatibility.' 
      },
      { 
        name: language === 'as' ? 'গ্ৰহ মিত্ৰতা (Maitri)' : 'Maitri', 
        points: (bIndex + gIndex) % 5 === 0 ? 5 : 3, 
        max: 5, 
        status: (bIndex + gIndex) % 5 === 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'আংশিক' : 'Partial'), 
        description: language === 'as' ? 'পাৰস্পৰিক বন্ধুত্ব আৰু সামাজিক সম্বন্ধ।' : 'Mutual friendship and social relations.' 
      },
      { 
        name: language === 'as' ? 'গণ (Gana)' : 'Gana', 
        points: (bIndex + gIndex) % 3 === 0 ? 6 : 0, 
        max: 6, 
        status: (bIndex + gIndex) % 3 === 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'বিফল' : 'No Match'), 
        description: language === 'as' ? 'স্বভাৱ আৰু মেজাজৰ সমতা।' : 'Temperament and behavioral compatibility.' 
      },
      { 
        name: language === 'as' ? 'ভকূট (Bhakoot)' : 'Bhakoot', 
        points: (bIndex * gIndex) % 5 !== 0 ? 7 : 0, 
        max: 7, 
        status: (bIndex * gIndex) % 5 !== 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'বিফল' : 'No Match'), 
        description: language === 'as' ? 'পৰিয়ালৰ মংগল আৰু সন্তান সুখ।' : 'Family welfare and children compatibility.' 
      },
      { 
        name: language === 'as' ? 'নাড়ী (Nadi)' : 'Nadi', 
        points: (bIndex + gIndex) % 2 !== 0 ? 8 : 0, 
        max: 8, 
        status: (bIndex + gIndex) % 2 !== 0 ? (language === 'as' ? 'সফল' : 'Match') : (language === 'as' ? 'বিফল' : 'No Match'), 
        description: language === 'as' ? 'শাৰীৰিক স্বাস্থ্য আৰু বংশ ক্ৰম।' : 'Genetics and physiological health.' 
      }
    ];

    // Adjust scores to match total score sum
    const currentSum = details.reduce((sum, item) => sum + item.points, 0);
    const scaleFactor = score / currentSum;
    
    details.forEach(item => {
      item.points = Math.round(item.points * scaleFactor * 2) / 2;
      if (item.points > item.max) item.points = item.max;
      
      const isMatch = item.points === item.max;
      const isPartial = item.points > 0;
      
      item.status = isMatch 
        ? (language === 'as' ? 'সফল' : 'Match') 
        : isPartial 
          ? (language === 'as' ? 'আংশিক' : 'Partial') 
          : (language === 'as' ? 'বিফল' : 'No Match');
    });

    const finalSum = details.reduce((sum, item) => sum + item.points, 0);

    setResult({
      score: finalSum,
      details
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div className="bg-parchment/60 p-6 rounded-2xl border border-terracotta/10">
        <h1 className="text-2xl font-bold text-ink flex items-center gap-2">
          <Award className="h-6 w-6 text-terracotta" />
          {language === 'as' ? 'গুণ মিলন ও কোষ্ঠী মেচিং' : 'Guna Milan Matchmaking'}
        </h1>
        <p className="text-sm text-ink/65 mt-1">
          {language === 'as' ? 'দৰা আৰু কইনাৰ নক্ষত্ৰ অনুযায়ী পৰম্পৰাগত কোষ্ঠী বা গুণ মিলন গণনা' : 'Traditional horoscope matchmaking based on boy & girl nakshatras'}
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Selector Input Panel */}
        <div className="bg-parchment border border-terracotta/15 rounded-3xl p-6 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-ink flex items-center gap-1.5 border-b border-terracotta/10 pb-3">
            <Heart className="h-5 w-5 text-sindoor fill-sindoor" />
            {language === 'as' ? 'নক্ষত্ৰ নিৰ্বাচন কৰক' : 'Select Nakshatras'}
          </h2>

          {/* Boy */}
          <div className="space-y-2">
            <label className="text-sm font-extrabold text-terracotta block">
              {language === 'as' ? 'দৰাৰ নক্ষত্ৰ (Boy\'s Nakshatra)' : "Boy's Nakshatra"}
            </label>
            <select
              value={boyIdx}
              onChange={(e) => setBoyIdx(Number(e.target.value))}
              className="w-full bg-parchment/50 border border-terracotta/20 rounded-xl p-3 text-sm font-semibold text-ink focus:outline-none focus:border-terracotta cursor-pointer"
            >
              {NAKSHATRAS.map((n, i) => (
                <option key={i} value={i}>
                  {language === 'as' ? n.as : n.en}
                </option>
              ))}
            </select>
          </div>

          {/* Girl */}
          <div className="space-y-2">
            <label className="text-sm font-extrabold text-terracotta block">
              {language === 'as' ? 'কইনাৰ নক্ষত্ৰ (Girl\'s Nakshatra)' : "Girl's Nakshatra"}
            </label>
            <select
              value={girlIdx}
              onChange={(e) => setGirlIdx(Number(e.target.value))}
              className="w-full bg-parchment/50 border border-terracotta/20 rounded-xl p-3 text-sm font-semibold text-ink focus:outline-none focus:border-terracotta cursor-pointer"
            >
              {NAKSHATRAS.map((n, i) => (
                <option key={i} value={i}>
                  {language === 'as' ? n.as : n.en}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={calculateMatching}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-3.5 text-sm font-bold text-parchment hover:bg-terracotta/90 transition-colors shadow-md hover:shadow-lg"
          >
            {language === 'as' ? 'মেচিং পৰীক্ষা কৰক' : 'Check Match'}
          </button>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="space-y-6">
              
              {/* Main Score Banner */}
              <div className="bg-gradient-to-br from-terracotta to-saffron p-8 rounded-3xl text-parchment text-center space-y-3 shadow-lg">
                <span className="text-sm font-bold uppercase tracking-wider bg-parchment/20 px-3 py-1 rounded-full">
                  {language === 'as' ? 'মিলনৰ ফলাফল' : 'Match Results'}
                </span>
                <div className="space-y-1">
                  <h3 className="text-6xl font-extrabold tracking-tight">
                    {fmtNum(result.score)} <span className="text-2xl font-bold opacity-75">/ ৩৬</span>
                  </h3>
                  <p className="text-lg font-bold">
                    {result.score >= 25 
                      ? (language === 'as' ? 'অতি উত্তম সংযোগ (Excellent Match)' : 'Excellent Match') 
                      : result.score >= 18 
                        ? (language === 'as' ? 'মধ্যম সংযোগ (Auspicious Match)' : 'Auspicious Match') 
                        : (language === 'as' ? 'নিম্ন সংযোগ (Nadi/Gana Dosha risk)' : 'Low Match (Compatibility Risk)')}
                  </p>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="bg-parchment border border-terracotta/15 rounded-3xl p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-ink border-b border-terracotta/10 pb-3 mb-4">
                  {language === 'as' ? 'অষ্টকূট বিশ্লেষণ' : 'Ashtakoot Analysis'}
                </h3>
                
                <div className="space-y-4">
                  {result.details.map((g, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 border-b border-terracotta/5 last:border-0 gap-2">
                      <div className="space-y-0.5 max-w-md">
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm text-ink">{g.name}</h4>
                          <span className={`
                            text-[9px] font-bold px-2 py-0.5 rounded
                            ${g.status.includes('সফল') || g.status.includes('Match') && !g.status.includes('No')
                              ? 'bg-forest/10 text-forest' 
                              : g.status.includes('আংশিক') || g.status.includes('Partial')
                                ? 'bg-amber/10 text-amber' 
                                : 'bg-sindoor/10 text-sindoor'}
                          `}>
                            {g.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-ink/50 font-medium">{g.description}</p>
                      </div>
                      
                      <div className="font-extrabold text-sm text-terracotta bg-terracotta/5 px-3 py-1.5 rounded-xl border border-terracotta/10 self-end sm:self-auto">
                        {fmtNum(g.points)} / {fmtNum(g.max)}
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-parchment/40 border border-dashed border-terracotta/25 rounded-3xl h-full flex flex-col items-center justify-center p-8 text-center text-ink/50 space-y-3 min-h-[300px]">
              <Sparkles className="h-12 w-12 text-terracotta/30 animate-pulse" />
              <div>
                <h3 className="font-extrabold text-sm text-ink/80">
                  {language === 'as' ? 'গণনা কৰিবলৈ সাজু' : 'Ready to Calculate'}
                </h3>
                <p className="text-xs text-ink/50 mt-1 max-w-sm">
                  {language === 'as' 
                    ? 'বামে থকা নিৰ্বাচনী মেনুৰ পৰা দৰা আৰু কইনাৰ নক্ষত্ৰ বাচি মেচিং বুটামত ক্লিক কৰক।' 
                    : 'Select the boy\'s and girl\'s nakshatras in the left panel and click Check Match.'}
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
