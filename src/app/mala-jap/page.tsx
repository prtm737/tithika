'use client';

import React, { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { toAssameseNumeral } from '@/lib/assamese-numerals';
import { Sparkles, Play, RotateCcw, Volume2, VolumeX, Eye } from 'lucide-react';

interface Mantra {
  id: string;
  nameAs: string;
  nameEn: string;
  textAs: string;
  textEn: string;
}

const MANTRAS: Mantra[] = [
  {
    id: 'shiva',
    nameAs: 'শিৱ মন্ত্ৰ',
    nameEn: 'Shiva Mantra',
    textAs: 'ॐ नमः शिवाय (ওঁ নমঃ শিৱায়)',
    textEn: 'Om Namah Shivaya',
  },
  {
    id: 'krishna',
    nameAs: 'মহ মন্ত্ৰ',
    nameEn: 'Maha Mantra',
    textAs: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे । हरे राम हरे राम राम राम हरे हरे ।',
    textEn: 'Hare Krishna Hare Krishna Krishna Krishna Hare Hare | Hare Rama Hare Rama Rama Rama Hare Hare',
  },
  {
    id: 'vasudeva',
    nameAs: 'বিষ্ণু মন্ত্ৰ',
    nameEn: 'Vishnu Mantra',
    textAs: 'ॐ नमो भगवते वासुदेवाय (ওঁ নমো ভগৱতে বাসুদেৱায়)',
    textEn: 'Om Namo Bhagavate Vasudevaya',
  },
  {
    id: 'gayatri',
    nameAs: 'গায়ত্ৰী মন্ত্ৰ',
    nameEn: 'Gayatri Mantra',
    textAs: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्।',
    textEn: 'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat',
  },
];

export default function MalaJapPage() {
  const { useAssameseNumerals, language } = useSettings();
  const [selectedMantra, setSelectedMantra] = useState<Mantra>(MANTRAS[0]);
  const [beadCount, setBeadCount] = useState(0);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [targetBeads, setTargetBeads] = useState(108);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const fmtNum = (n: number | string) => (useAssameseNumerals ? toAssameseNumeral(n) : String(n));

  // Synthesize a woodblock audio click using Web Audio API (highly premium, offline-first)
  const playChantSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Wooden block sound: short pitch decay
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);
      
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {
      console.warn("AudioContext block: standard interaction needed.");
    }
  };

  const handleChant = () => {
    playChantSound();
    
    setBeadCount(prev => {
      const next = prev + 1;
      if (next >= targetBeads) {
        setCompletedRounds(r => r + 1);
        return 0; // Reset bead count for the next round
      }
      return next;
    });
  };

  const handleReset = () => {
    setBeadCount(0);
    setCompletedRounds(0);
  };

  if (!isClient) {
    return <div className="flex h-96 items-center justify-center text-terracotta">Loading Mala Jap...</div>;
  }

  // Calculate percentage of current round completed
  const progressPercent = (beadCount / targetBeads) * 100;

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Title */}
      <div className="bg-parchment/60 p-6 rounded-2xl border border-terracotta/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-terracotta animate-spin-slow" />
            {language === 'as' ? 'জপ মালা ও ধ্যান' : 'Japa Mala & Meditation'}
          </h1>
          <p className="text-sm text-ink/65 mt-1">
            {language === 'as' ? 'আধ্যাত্মিক মনোযোগ বৃদ্ধি আৰু দৈনিক মন্ত্ৰ জপৰ ডিজিটেল মালা' : 'Digital prayer beads for daily chanting and spiritual focus'}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl border border-terracotta/20 bg-parchment/60 hover:bg-terracotta/10 text-terracotta transition-colors"
            title="Toggle Sound"
          >
            {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
          
          {/* Target Selector */}
          <select
            value={targetBeads}
            onChange={(e) => { setTargetBeads(Number(e.target.value)); setBeadCount(0); }}
            className="bg-parchment border border-terracotta/20 rounded-xl px-3 py-1.5 font-bold text-xs text-ink focus:outline-none cursor-pointer hover:bg-terracotta/5"
          >
            <option value={27}>{fmtNum(27)} {language === 'as' ? 'জপ' : 'Chants'}</option>
            <option value={54}>{fmtNum(54)} {language === 'as' ? 'জপ' : 'Chants'}</option>
            <option value={108}>{fmtNum(108)} {language === 'as' ? 'জপ' : 'Chants'}</option>
          </select>
        </div>
      </div>

      {/* Chanting Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Sidebar: Mantra Selection */}
        <div className="bg-parchment border border-terracotta/15 rounded-3xl p-6 shadow-sm space-y-4 h-fit">
          <h3 className="text-base font-extrabold text-ink border-b border-terracotta/10 pb-2">
            {language === 'as' ? 'মন্ত্ৰ নিৰ্বাচন কৰক' : 'Select Mantra'}
          </h3>
          <div className="space-y-2">
            {MANTRAS.map((m) => (
              <button
                key={m.id}
                onClick={() => { setSelectedMantra(m); setBeadCount(0); }}
                className={`
                  w-full text-left p-3.5 rounded-2xl border text-sm font-semibold transition-all duration-200
                  ${selectedMantra.id === m.id
                    ? 'bg-terracotta text-parchment border-terracotta shadow-md'
                    : 'bg-parchment border-terracotta/15 text-ink hover:bg-terracotta/5'}
                `}
              >
                {language === 'as' ? m.nameAs : m.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Tactile Chanting Bead Screen */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Active Mantra Board */}
          <div className="bg-amber-50/50 border border-amber-200 rounded-3xl p-6 text-center space-y-3 shadow-inner">
            <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">
              {language === 'as' ? 'সক্ৰিয় মন্ত্ৰ জপ' : 'Active Mantra'}
            </span>
            <p className="text-xl md:text-2xl font-extrabold text-ink leading-relaxed font-noto">
              {language === 'as' ? selectedMantra.textAs : selectedMantra.textEn}
            </p>
          </div>

          {/* Interactive Tap Area with Bead Visuals */}
          <div className="flex flex-col items-center justify-center bg-parchment border border-terracotta/15 rounded-3xl p-8 shadow-sm space-y-8 relative overflow-hidden">
            {/* Absolute background rings */}
            <div className="absolute opacity-[0.03] border-4 border-terracotta rounded-full w-96 h-96 -top-12 -left-12 animate-pulse" />
            
            {/* Large Interactive Bead Circular Chanting Button */}
            <button
              onClick={handleChant}
              className="relative flex h-60 w-60 items-center justify-center rounded-full bg-gradient-to-br from-terracotta to-saffron text-parchment shadow-xl hover:scale-105 active:scale-95 transition-all duration-150 border-4 border-parchment outline-none group"
              style={{
                boxShadow: `0 0 0 10px rgba(196, 94, 26, 0.1), 0 20px 40px rgba(0,0,0,0.15)`
              }}
            >
              {/* Spinning active ring */}
              <div 
                className="absolute inset-0 rounded-full border-4 border-dashed border-parchment/40 group-hover:rotate-45 transition-transform duration-500"
                style={{ margin: '-2px' }}
              />

              <div className="text-center space-y-1">
                <span className="text-6xl font-black block tracking-tighter">
                  {fmtNum(beadCount)}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                  {language === 'as' ? 'জপ কৰক' : 'Tap to Chant'}
                </span>
              </div>
            </button>

            {/* Circular Ring Progress Tracker */}
            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between text-xs font-bold text-ink/60">
                <span>{language === 'as' ? 'মালা প্ৰগতি' : 'Round Progress'}</span>
                <span>{fmtNum(beadCount)} / {fmtNum(targetBeads)}</span>
              </div>
              <div className="w-full h-3 bg-terracotta/10 rounded-full overflow-hidden border border-terracotta/5 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-terracotta to-saffron transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Chanting Stats */}
            <div className="grid grid-cols-2 gap-4 w-full border-t border-terracotta/10 pt-6">
              <div className="text-center p-3 bg-parchment/50 rounded-2xl border border-terracotta/5 shadow-sm">
                <p className="text-[10px] text-ink/50 uppercase font-bold tracking-wider">{language === 'as' ? 'পূৰ্ণ হোৱা মালা' : 'Completed Rounds'}</p>
                <p className="text-3xl font-extrabold text-terracotta mt-1">{fmtNum(completedRounds)}</p>
              </div>
              
              <div className="text-center p-3 bg-parchment/50 rounded-2xl border border-terracotta/5 shadow-sm flex flex-col justify-between">
                <p className="text-[10px] text-ink/50 uppercase font-bold tracking-wider">{language === 'as' ? 'মুঠ জপ সংখ্যা' : 'Total Chants'}</p>
                <p className="text-3xl font-extrabold text-ink mt-1">
                  {fmtNum(completedRounds * targetBeads + beadCount)}
                </p>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs font-bold text-ink/50 hover:text-sindoor transition-colors py-1.5 px-3 rounded-lg hover:bg-sindoor/5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {language === 'as' ? 'পুনৰাৰম্ভ কৰক' : 'Reset Counters'}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
