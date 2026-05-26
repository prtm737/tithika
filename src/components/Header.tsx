'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Heart, Award, Sparkles, Menu, X, Landmark } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';
import NumeralToggle from './NumeralToggle';
import LanguageToggle from './LanguageToggle';

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useSettings();

  const navItems = [
    { 
      name: language === 'as' ? 'আজিৰ পঞ্জিকা' : "Today's Panchang", 
      path: '/', 
      icon: Sparkles 
    },
    { 
      name: language === 'as' ? 'মাহিলী কেলেণ্ডাৰ' : 'Monthly Calendar', 
      path: '/calendar', 
      icon: Calendar 
    },
    { 
      name: language === 'as' ? 'একাদশী সূচী' : 'Ekadashi Schedule', 
      path: '/ekadashi', 
      icon: Landmark 
    },
    { 
      name: language === 'as' ? 'উৎসৱসমূহ' : 'Festivals', 
      path: '/festivals', 
      icon: Sparkles 
    },
    { 
      name: language === 'as' ? 'শুভ বিবাহ' : 'Marriage Dates', 
      path: '/marriage-dates', 
      icon: Heart 
    },
    { 
      name: language === 'as' ? 'গুণ মিলন' : 'Guna Milan', 
      path: '/guna-milan', 
      icon: Award 
    },
    { 
      name: language === 'as' ? 'জপ মালা' : 'Japa Mala', 
      path: '/mala-jap', 
      icon: Sparkles 
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-terracotta/10 bg-parchment/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Rebranding to Tithika */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-1.5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-parchment font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-200">
                {language === 'as' ? 'তি' : 'Ti'}
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-wide text-ink group-hover:text-terracotta transition-colors duration-200">
                  {language === 'as' ? 'তিথিকা' : 'Tithika'}
                </span>
                <span className="text-[10px] text-terracotta font-medium tracking-wider -mt-1 uppercase">
                  {language === 'as' ? 'অসমীয়া কেলেণ্ডাৰ' : 'Assamese Calendar'}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-1 text-sm font-semibold transition-all duration-200 hover:text-terracotta relative py-2 ${
                    isActive ? 'text-terracotta' : 'text-ink/80'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full bg-terracotta rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Settings & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-4">
            <LanguageToggle />
            <NumeralToggle />
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md p-1.5 text-ink hover:bg-terracotta/10 lg:hidden"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden border-t border-terracotta/10 bg-parchment px-4 py-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-terracotta text-parchment'
                    : 'text-ink/80 hover:bg-terracotta/10 hover:text-terracotta'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
