import SunCalc from 'suncalc';

export interface SunTimes {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
}

export function getSunTimes(date: Date, lat: number, lng: number): SunTimes {
  const times = SunCalc.getTimes(date, lat, lng);
  const moonTimes = SunCalc.getMoonTimes(date, lat, lng);
  
  const fmt = (d: Date) => {
    if (!d || isNaN(d.getTime())) return 'N/A';
    return d.toLocaleTimeString('en-US', { 
      hour: '2-digit', minute: '2-digit', hour12: true 
    });
  };
  
  return {
    sunrise: fmt(times.sunrise),
    sunset: fmt(times.sunset),
    moonrise: moonTimes.rise ? fmt(moonTimes.rise) : 'N/A',
    moonset: moonTimes.set ? fmt(moonTimes.set) : 'N/A',
  };
}
