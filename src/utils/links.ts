import type { Branch } from '../data/company';
import { company } from '../data/company';
import { zambianHoliday } from '../data/holidays';
export const directionsUrl = (b: Branch) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bantu Pharmacy ${b.name}, ${b.address}`)}`;
export const mailto = (email: string, subject: string, body: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const whatsappUrl = (text: string) => company.whatsappNumber ? `https://wa.me/${company.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : null;
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Current date/time in Kitwe (Africa/Lusaka, UTC+2, no DST). */
export function lusakaNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lusaka', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const val = (type: string) => parts.find((p) => p.type === type)?.value || '';
  const weekdays: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { day: weekdays[val('weekday')], minutes: Number(val('hour')) * 60 + Number(val('minute')), year: Number(val('year')), month: Number(val('month')), date: Number(val('day')) };
}
const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
export type Status = { state: 'open' | 'closed' | 'holiday'; label: string; short: string };
/** Status derived from the published weekly schedule only; null when no hours are published. */
export function scheduledStatus(branch: Branch, now = new Date()): Status | null {
  if (!branch.hours) return null;
  const { day, minutes, year, month, date } = lusakaNow(now);
  const holiday = zambianHoliday(year, month, date);
  if (holiday) return { state: 'holiday', label: `${holiday} (public holiday): hours may differ. Please call before visiting.`, short: 'Public holiday · call ahead' };
  const today = branch.hours[day];
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) return { state: 'open', label: `Open now · closes at ${today.close} (published hours)`, short: `Open now · until ${today.close}` };
  for (let offset = 0; offset < 7; offset++) {
    const index = (day + offset) % 7; const s = branch.hours[index];
    if (!s || (offset === 0 && minutes >= toMin(s.open))) continue;
    const when = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : DAY_NAMES[index];
    return { state: 'closed', label: `Closed now · opens ${when} at ${s.open} (published hours)`, short: `Closed · opens ${when} ${s.open}` };
  }
  return { state: 'closed', label: 'Closed now', short: 'Closed now' };
}
/** Grouped rows for an opening-hours table, e.g. Monday – Friday 08:00 – 18:00. */
export function hoursRows(branch: Branch) {
  if (!branch.hours) return [];
  const order = [1, 2, 3, 4, 5, 6, 0];
  const rows: Array<{ days: number[]; text: string }> = [];
  for (const d of order) {
    const h = branch.hours[d]; const text = h ? `${h.open} – ${h.close}` : 'Closed';
    const last = rows[rows.length - 1];
    if (last && last.text === text) last.days.push(d); else rows.push({ days: [d], text });
  }
  return rows.map((r) => ({ ...r, label: r.days.length > 1 ? `${DAY_NAMES[r.days[0]]} – ${DAY_NAMES[r.days[r.days.length - 1]]}` : DAY_NAMES[r.days[0]] }));
}
export async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
}
