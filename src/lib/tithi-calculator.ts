// Tithi = 1 lunar day = 12° of angular separation between Moon and Sun
// There are 30 Tithis in a lunar month (15 Shukla + 15 Krishna Paksha)

const TITHI_NAMES = [
  'প্রতিপদা', 'দ্বিতীয়া', 'তৃতীয়া', 'চতুৰ্থী', 'পঞ্চমী',
  'ষষ্ঠী', 'সপ্তমী', 'অষ্টমী', 'নৱমী', 'দশমী',
  'একাদশী', 'দ্বাদশী', 'ত্ৰয়োদশী', 'চতুৰ্দশী', 'পূৰ্ণিমা/অমাবস্যা'
];

const NAKSHATRA_NAMES = [
  'অশ্বিনী', 'ভৰণী', 'কৃত্তিকা', 'ৰোহিণী', 'মৃগশিৰা', 'আৰ্দ্ৰা', 'পুনৰ্বসু', 'পুষ্যা', 'অশ্লেষা',
  'মঘা', 'পূৰ্ব ফাল্গুনী', 'উত্তৰ ফাল্গুনী', 'হস্তা', 'চিত্ৰা', 'স্বাতী', 'বিশাখা', 'অনুৰাধা', 'জ্যেষ্ঠা',
  'মূল', 'পূৰ্বাষাঢ়া', 'উত্তৰাষাঢ়া', 'শ্ৰৱণা', 'ধনিষ্ঠা', 'শতভিষা', 'পূৰ্বভাদ্ৰপদ', 'উত্তৰভাদ্ৰপদ', 'ৰেৱতী'
];

const YOGA_NAMES = [
  'বিষ্কন্ত', 'প্ৰীতি', 'আয়ুষ্মান', 'সৌভাগ্য', 'শোভন', 'অতিগণ্ড', 'সুকৰ্মা', 'ধৃতি', 'শূল',
  'গণ্ড', 'বৃদ্ধি', 'ধ্ৰুৱ', 'ব্যাঘাত', 'হৰ্ষণ', 'বজ্ৰ', 'সিদ্ধি', 'ব্যতিপাত', 'বৰীয়ান',
  'পৰিগ', 'শিৱ', 'সিদ্ধ', 'সাধ্য', 'শুভ', 'শুক্ল', 'ব্ৰহ্ম', 'ঐন্দ্ৰ', 'বৈধৃতি'
];

const KARANA_NAMES = [
  'বৱ', 'বালৱ', 'কৌলভ', 'তৈতিল', 'গৰ', 'বণিজ', 'বিষ্টী (ভদ্ৰা)',
  'শকুনি', 'চতুষ্পদ', 'নাগ', 'কিমস্তুঘ্ন'
];

export interface TithiDetails {
  tithi: string;
  paksha: 'শুক্ল' | 'কৃষ্ণ';
  isPurnima: boolean;
  isAmavasya: boolean;
  tithiIndex: number;
}

export function getTithi(date: Date): TithiDetails {
  const LUNAR_CYCLE = 29.53058867;
  // Known new moon date (approximate starting point)
  const KNOWN_NEW_MOON = new Date('2026-01-18T04:22:00Z');
  const daysSince = (date.getTime() - KNOWN_NEW_MOON.getTime()) / (1000 * 60 * 60 * 24);
  const moonAge = ((daysSince % LUNAR_CYCLE) + LUNAR_CYCLE) % LUNAR_CYCLE;
  const tithiIndex = Math.floor(moonAge / (LUNAR_CYCLE / 30));
  
  const isPurnima = tithiIndex === 14;
  const isAmavasya = tithiIndex === 29;
  const paksha = tithiIndex < 15 ? 'শুক্ল' : 'কৃষ্ণ';
  const tithiInPaksha = tithiIndex < 15 ? tithiIndex : tithiIndex - 15;
  
  let tithiName = TITHI_NAMES[tithiInPaksha];
  if (isPurnima) {
    tithiName = 'পূৰ্ণিমা';
  } else if (isAmavasya) {
    tithiName = 'অমাবস্যা';
  }
  
  return { tithi: tithiName, paksha, isPurnima, isAmavasya, tithiIndex };
}

export function getNakshatra(date: Date): string {
  // Approximate lunar longitude calculator based on orbital cycles
  const LUNAR_ORBITAL_PERIOD = 27.321661;
  const KNOWN_ASWINI = new Date('2026-01-01T00:00:00Z'); // Reference alignment point
  const daysSince = (date.getTime() - KNOWN_ASWINI.getTime()) / (1000 * 60 * 60 * 24);
  const orbitPosition = ((daysSince % LUNAR_ORBITAL_PERIOD) + LUNAR_ORBITAL_PERIOD) % LUNAR_ORBITAL_PERIOD;
  const nakshatraIndex = Math.floor((orbitPosition / LUNAR_ORBITAL_PERIOD) * 27);
  
  return NAKSHATRA_NAMES[nakshatraIndex % 27];
}

export function getYoga(date: Date): string {
  // Yoga is the sum of longitude of sun and moon, divided by 13deg 20min
  const cycle = 26.85; // Synodic approximation
  const KNOWN_START = new Date('2026-01-01T00:00:00Z');
  const daysSince = (date.getTime() - KNOWN_START.getTime()) / (1000 * 60 * 60 * 24);
  const index = Math.floor(((daysSince % cycle) / cycle) * 27);
  return YOGA_NAMES[index % 27];
}

export function getKarana(date: Date): string {
  // Half of a Tithi (6 degrees)
  const tithiDetails = getTithi(date);
  const tithiIndex = tithiDetails.tithiIndex;
  
  // First Karana of first Tithi is Kimstughna
  if (tithiIndex === 0) return KARANA_NAMES[10]; // Kimstughna
  // Special Karanas at the end of the month
  if (tithiIndex === 28) return KARANA_NAMES[7]; // Shakuni
  if (tithiIndex === 29) return KARANA_NAMES[8]; // Chatushpada
  if (tithiIndex === 30) return KARANA_NAMES[9]; // Naga
  
  // Normal moving Karanas
  const karanaIndex = Math.floor(tithiIndex * 2) % 7;
  return KARANA_NAMES[karanaIndex];
}
