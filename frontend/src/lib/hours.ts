// src/lib/hours.ts
import { useEffect, useState } from 'react';
import { openingHours, type OpeningHours } from '../content/contact';

// The hours are for Kenya, so "open now" is judged on Nairobi time wherever the visitor is.
const TIMEZONE = 'Africa/Nairobi';
const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export type Slot = { open: number; close: number } | null; // minutes from midnight
export type Week = Slot[]; // index 0 = Sunday

const DAY_RE = /sun|mon|tue|wed|thu|fri|sat/gi;
const TIME_RE = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)/gi;

const toMinutes = (h: string, m: string | undefined, ap: string) =>
  ((Number(h) % 12) + (ap.toLowerCase() === 'pm' ? 12 : 0)) * 60 + Number(m ?? 0);

export const formatTime = (min: number) => {
  const h = Math.floor(min / 60);
  return `${h % 12 || 12}:${String(min % 60).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
};

// Reads rows like { days: 'Monday – Friday', hours: '8:00am – 5:00pm' }. Returns null for any row it cannot
// understand, so the page falls back to showing the plain text instead of guessing.
export function parseSchedule(rows: OpeningHours[]): Week | null {
  const week: Week = Array(7).fill(null);
  for (const { days, hours } of rows) {
    const names = [...days.matchAll(DAY_RE)].map((m) => DAY_KEYS.indexOf(m[0].toLowerCase()));
    const times = [...hours.matchAll(TIME_RE)].map((m) => toMinutes(m[1], m[2], m[3]));
    if (names.length === 0 || times.length !== 2) return null;
    const covered: number[] = [];
    if (names.length === 2 && /[–—-]|\bto\b/i.test(days)) {
      for (let d = names[0]; ; d = (d + 1) % 7) {
        covered.push(d);
        if (d === names[1]) break;
      }
    } else covered.push(...names);
    covered.forEach((d) => (week[d] = { open: times[0], close: times[1] }));
  }
  return week;
}

const week = parseSchedule(openingHours);

function nairobiNow(date: Date) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TIMEZONE,
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    return {
      day: DAY_KEYS.indexOf(get('weekday').slice(0, 3).toLowerCase()),
      minutes: Number(get('hour')) * 60 + Number(get('minute')),
    };
  } catch {
    return { day: date.getDay(), minutes: date.getHours() * 60 + date.getMinutes() };
  }
}

export interface Status {
  open: boolean;
  text: string;
}

function getStatus(w: Week, now: { day: number; minutes: number }): Status {
  const today = w[now.day];
  if (today && now.minutes >= today.open && now.minutes < today.close) {
    return { open: true, text: `Open now · until ${formatTime(today.close)}` };
  }
  // Up to 7 days ahead, so a single open weekday still finds next week's slot.
  for (let i = 0; i <= 7; i++) {
    const day = (now.day + i) % 7;
    const slot = w[day];
    if (!slot || (i === 0 && now.minutes >= slot.open)) continue;
    const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : WEEKDAYS[day];
    return { open: false, text: `Closed · opens ${when} at ${formatTime(slot.open)}` };
  }
  return { open: false, text: 'Closed' };
}

// null when the hours text could not be parsed; callers then show the plain list.
export function useOpenStatus() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  if (!week) return null;
  const t = nairobiNow(now);
  return { week, today: t.day, status: getStatus(week, t) };
}