import type { Metadata } from 'next';
import TodayPanchang from '@/components/TodayPanchang';

export const metadata: Metadata = {
  title: 'তিথিকা পঞ্জিকা — আজিৰ অসমীয়া পঞ্জিকা ও তিথি',
  description: 'আজিৰ দিনটোৰ নিখুঁত অসমীয়া পঞ্জিকা, তিথি, নক্ষত্ৰ, যোগ, কৰণ, শুভ লগ্ন আৰু স্থানীয় সূৰ্য উদয়-অস্তৰ সময়সমূহ সৰলভাৱে জানক।',
  keywords: 'অসমীয়া পঞ্জিকা, Tithika, Assamese Calendar, Panchang, Tithi, Nakshatra, Assam District Sunrise, Bohaag, Jeth',
};

export default function Page() {
  return <TodayPanchang />;
}
