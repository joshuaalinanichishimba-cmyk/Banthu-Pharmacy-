import { company, type Branch } from '../data/company';
/** Shop 5 has a verified Google listing; other branches fall back to an address search. */
export const directionsUrl = (b: Branch) => b.id === company.google.branchId
  ? company.google.directionsUrl
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bantu Pharmacy ${b.name}, ${b.address}`)}`;
export const mailto = (email: string, subject: string, body: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export function scheduledStatus(branch: Branch, now = new Date()) {
  if (!branch.hours) return null;
  const parts = new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Lusaka',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);
  const val = (type: string) => parts.find(p=>p.type===type)?.value || '';
  const weekdays: Record<string,number> = { Sun:0, Mon:1, Tue:2, Wed:3, Thu:4, Fri:5, Sat:6 };
  const day = weekdays[val('weekday')];
  const minutes = Number(val('hour'))*60 + Number(val('minute'));
  const hours = branch.hours[day];
  if (hours) {
    const [oh,om] = hours.open.split(':').map(Number);
    const [ch,cm] = hours.close.split(':').map(Number);
    if (minutes >= oh*60+om && minutes < ch*60+cm) return { open:true, label:`Within listed opening hours · until ${hours.close}` };
  }
  for (let offset=0;offset<7;offset++) {
    const index=(day+offset)%7; const scheduled=branch.hours[index];
    if (!scheduled) continue;
    const [hh,mm]=scheduled.open.split(':').map(Number);
    if (offset===0 && minutes>=hh*60+mm) continue;
    const prefix=offset===0?'today':offset===1?'tomorrow': ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][index];
    return { open:false, label:`Outside listed opening hours · next opens ${prefix} at ${scheduled.open}` };
  }
  return {open:false,label:'Outside listed opening hours'};
}
