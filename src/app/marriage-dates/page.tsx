import type { Metadata } from 'next';
import MarriageDatesClient from '@/components/MarriageDatesClient';

export const metadata: Metadata = {
  title: 'অসমীয়া শুভ বিবাহৰ দিন ও লগ্ন ২০২৬ — তিথিকা',
  description: '২০২৬ বৰ্ষৰ সৰ্বমুঠ শাস্ত্ৰসন্মত অসমীয়া শুভ বিবাহৰ দিনসমূহ, নক্ষত্ৰ, লগ্ন আৰু তিথিৰ সবিশেষ সময়সূচী জানক।',
  keywords: 'বিবাহৰ লগ্ন, শুভ বিবাহ ২০২৬, অসমীয়া কুণ্ডলী, Marriage Dates 2026, Assamese Vivah Muhurta',
};

export default function Page() {
  return <MarriageDatesClient />;
}
