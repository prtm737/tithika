import assameseMonths from '@/data/assamese-months.json';

export interface AssameseDate {
  day: number;
  month: string;         // "বহাগ"
  monthEnglish: string;  // "Bohaag"
  monthIndex: number;    // 1–12
  sakaYear: number;
}

// Complete solar month boundary transitions spanning 2025 to 2027.
// Assamese calendar months start on solar transition days (usually 14th-16th of Gregorian months).
const MONTH_BOUNDARIES = [
  // 2025 boundaries
  { id: 1,  start: new Date('2025-04-14'), saka: 1947 }, // বহাগ (Bohaag)
  { id: 2,  start: new Date('2025-05-15'), saka: 1947 }, // জেঠ (Jeth)
  { id: 3,  start: new Date('2025-06-15'), saka: 1947 }, // আহাৰ (Aahar)
  { id: 4,  start: new Date('2025-07-16'), saka: 1947 }, // শাওণ (Saon)
  { id: 5,  start: new Date('2025-08-16'), saka: 1947 }, // ভাদ (Bhaad)
  { id: 6,  start: new Date('2025-09-16'), saka: 1947 }, // আহিন (Aahin)
  { id: 7,  start: new Date('2025-10-16'), saka: 1947 }, // কাতি (Kaati)
  { id: 8,  start: new Date('2025-11-15'), saka: 1947 }, // আঘোণ (Aaghon)
  { id: 9,  start: new Date('2025-12-15'), saka: 1947 }, // পুহ (Pooh)
  
  // 2026 boundaries
  { id: 10, start: new Date('2026-01-14'), saka: 1947 }, // মাঘ (Maagh)
  { id: 11, start: new Date('2026-02-13'), saka: 1947 }, // ফাগুন (Phagun)
  { id: 12, start: new Date('2026-03-15'), saka: 1947 }, // চ'ত (Choit)
  { id: 1,  start: new Date('2026-04-14'), saka: 1948 }, // বহাগ (Bohaag)
  { id: 2,  start: new Date('2026-05-15'), saka: 1948 }, // জেঠ (Jeth)
  { id: 3,  start: new Date('2026-06-15'), saka: 1948 }, // আহাৰ (Aahar)
  { id: 4,  start: new Date('2026-07-16'), saka: 1948 }, // শাওণ (Saon)
  { id: 5,  start: new Date('2026-08-16'), saka: 1948 }, // ভাদ (Bhaad)
  { id: 6,  start: new Date('2026-09-16'), saka: 1948 }, // আহিন (Aahin)
  { id: 7,  start: new Date('2026-10-16'), saka: 1948 }, // কাতি (Kaati)
  { id: 8,  start: new Date('2026-11-15'), saka: 1948 }, // আঘোণ (Aaghon)
  { id: 9,  start: new Date('2026-12-15'), saka: 1948 }, // পুহ (Pooh)

  // 2027 boundaries
  { id: 10, start: new Date('2027-01-14'), saka: 1949 }, // মাঘ (Maagh)
  { id: 11, start: new Date('2027-02-13'), saka: 1949 }, // ফাগুন (Phagun)
  { id: 12, start: new Date('2027-03-15'), saka: 1949 }, // চ'ত (Choit)
];

export function getAssameseDate(date: Date): AssameseDate {
  const targetDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  let currentBoundary = MONTH_BOUNDARIES[0];
  
  // Find the boundary the date falls in (linear scan back from last transition)
  for (let i = MONTH_BOUNDARIES.length - 1; i >= 0; i--) {
    if (targetDate >= MONTH_BOUNDARIES[i].start) {
      currentBoundary = MONTH_BOUNDARIES[i];
      break;
    }
  }
  
  const monthData = assameseMonths.find(m => m.id === currentBoundary.id)!;
  const dayOfMonth = Math.floor(
    (targetDate.getTime() - currentBoundary.start.getTime()) / (1000 * 60 * 60 * 24)
  ) + 1;
  
  return {
    day: dayOfMonth,
    month: monthData.name,
    monthEnglish: monthData.english,
    monthIndex: monthData.id,
    sakaYear: currentBoundary.saka,
  };
}
