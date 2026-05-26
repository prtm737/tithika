export function formatPanjikaForWhatsApp(data: {
  gregorianDate: string;
  assameseDate: string;
  assameseMonth: string;
  tithi: string;
  paksha: string;
  nakshatra: string;
  sunrise: string;
  sunset: string;
  festival?: string;
}): string {
  return `🙏 *আজিৰ পঞ্জিকা* 🙏
  
📅 *তাৰিখ:* ${data.gregorianDate}
🗓️ *অসমীয়া:* ${data.assameseDate} ${data.assameseMonth}
🌙 *তিথি:* ${data.tithi} (${data.paksha} পক্ষ)
⭐ *নক্ষত্ৰ:* ${data.nakshatra}
🌅 *সূৰ্য উদয়:* ${data.sunrise}
🌇 *সূৰ্য অস্ত:* ${data.sunset}
${data.festival ? `🎉 *উৎসৱ:* ${data.festival}` : ''}

📱 _Tithika — তিথিকা_
_আমাৰ ভাষা, আমাৰ কাল_`;
}

export function openWhatsApp(message: string) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/?text=${encoded}`, '_blank');
}
