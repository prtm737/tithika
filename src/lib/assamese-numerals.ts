const ASSAMESE_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];

export function toAssameseNumeral(n: number | string): string {
  return String(n).replace(/[0-9]/g, d => ASSAMESE_DIGITS[parseInt(d)]);
}
