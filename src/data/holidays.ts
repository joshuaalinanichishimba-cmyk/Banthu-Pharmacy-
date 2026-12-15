/**
 * Zambian public holidays used only to soften opening-status messages ("hours may differ").
 * Bantu Pharmacy has not published holiday hours, so the site never claims a branch is open or
 * closed on these days. Management should confirm this list annually.
 */
const fixed: Record<string, string> = {
  '01-01': "New Year's Day", '03-08': "International Women's Day", '03-12': 'Youth Day',
  '04-28': 'Kenneth Kaunda Day', '05-01': 'Labour Day', '05-25': 'Africa Freedom Day',
  '10-18': 'National Day of Prayer', '10-24': 'Independence Day', '12-25': 'Christmas Day',
};
function easter(year: number) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}
const key = (d: Date) => `${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
function firstMonday(year: number, month: number) { const d = new Date(Date.UTC(year, month, 1)); while (d.getUTCDay() !== 1) d.setUTCDate(d.getUTCDate() + 1); return d; }
/** ymd is the Africa/Lusaka calendar date. */
export function zambianHoliday(year: number, month: number, day: number): string | null {
  const date = new Date(Date.UTC(year, month - 1, day));
  const k = key(date);
  if (fixed[k]) return fixed[k];
  const e = easter(year);
  const movable: Array<[Date, string]> = [
    [addDays(e, -2), 'Good Friday'], [addDays(e, -1), 'Holy Saturday'], [addDays(e, 1), 'Easter Monday'],
    [firstMonday(year, 6), "Heroes' Day"], [addDays(firstMonday(year, 6), 1), 'Unity Day'], [firstMonday(year, 7), "Farmers' Day"],
  ];
  return movable.find(([d]) => key(d) === k)?.[1] ?? null;
}
