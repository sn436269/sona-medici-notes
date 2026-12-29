import fs from 'node:fs/promises';
export const cadence=JSON.parse(await fs.readFile(new URL('publication-cadence.json',import.meta.url),'utf8'));
const day=86400000;
function ms(date){const n=Date.parse(date+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==date)throw Error('Invalid publication date');return n;}
if(cadence.intervalDays!==2||cadence.lastDailyLessonId!==64||ms(cadence.dailyStart)+(cadence.lastDailyLessonId-1)*day!==ms(cadence.anchorDate))throw Error('Invalid publication cadence');
const iso=n=>new Date(n).toISOString().slice(0,10);
export function lessonDate(id){if(!Number.isSafeInteger(id)||id<1)throw Error('Invalid lesson id');return id<=cadence.lastDailyLessonId?iso(ms(cadence.dailyStart)+(id-1)*day):iso(ms(cadence.anchorDate)+(id-cadence.lastDailyLessonId)*cadence.intervalDays*day);}
export function latestDueDate(date){const n=ms(date);if(date<=cadence.anchorDate)return date;return iso(ms(cadence.anchorDate)+Math.floor((n-ms(cadence.anchorDate))/(cadence.intervalDays*day))*cadence.intervalDays*day);}
export function lastDueLessonId(date){const due=latestDueDate(date);if(due<cadence.dailyStart)throw Error('Date before curriculum');return due<=cadence.anchorDate?Math.round((ms(due)-ms(cadence.dailyStart))/day)+1:cadence.lastDailyLessonId+Math.round((ms(due)-ms(cadence.anchorDate))/(cadence.intervalDays*day));}
