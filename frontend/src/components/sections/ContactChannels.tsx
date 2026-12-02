// src/components/sections/ContactChannels.tsx
import { useEffect, useRef, useState } from 'react';
import { openingHours } from '../../content/contact';
import type { ChannelLink } from '../../lib/contact';
import { formatTime, useOpenStatus, WEEKDAYS } from '../../lib/hours';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';

type IconName = ChannelLink['kind'] | 'location' | 'clock';

const ICONS: Record<IconName, string[]> = {
  email: ['M4 6h16v12H4z', 'M4 7l8 6 8-6'],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z'],
  whatsapp: ['M4 20l1.5-4.5A8 8 0 1 1 8 18.5z'],
  location: ['M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z', 'M12 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z'],
  clock: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z', 'M12 7v5l3 2'],
};

const kindLabels: Record<ChannelLink['kind'], string> = { email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp' };
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

function Line({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-6 w-6"
    >
      {ICONS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

interface ContactChannelsProps {
  others: ChannelLink[];
  location?: string | null;
  heading: string;
}

export default function ContactChannels({ others, location, heading }: ContactChannelsProps) {
  const open = useOpenStatus();
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const canCopy = typeof navigator !== 'undefined' && Boolean(navigator.clipboard);
  const hasList = others.length > 0 || Boolean(location);
  const HoursHeading = hasList ? 'h3' : 'h2';

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="bg-white">
      <Container className="py-14 md:py-20">
        {hasList && (
          <Reveal>
            <h2 className="text-2xl font-semibold">{heading}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((channel) => {
                const value = channel.href.replace(/^(mailto|tel):/, '').split('?')[0];
                return (
                  <li key={channel.href} className="flex flex-col rounded-2xl border border-navy/10 bg-white p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-teal-dark">
                      <Line name={channel.kind} />
                    </span>
                    <p className="mt-4 text-sm font-medium uppercase tracking-widest text-navy/60">
                      {kindLabels[channel.kind]}
                    </p>
                    <a
                      href={channel.href}
                      className={`mt-1 break-words text-lg font-semibold text-teal-dark hover:underline ${FOCUS}`}
                    >
                      {channel.label}
                    </a>
                    {canCopy && (
                      <button
                        type="button"
                        onClick={() => copy(value)}
                        aria-label={`Copy ${kindLabels[channel.kind].toLowerCase()}`}
                        className={`mt-4 self-start rounded-full border border-navy/15 px-3 py-1 text-sm font-semibold transition-colors hover:bg-mist ${FOCUS}`}
                      >
                        {copied === value ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </li>
                );
              })}
              {location && (
                <li className="flex flex-col rounded-2xl border border-navy/10 bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-teal-dark">
                    <Line name="location" />
                  </span>
                  <p className="mt-4 text-sm font-medium uppercase tracking-widest text-navy/60">Location</p>
                  <p className="mt-1 text-lg font-semibold">{location}</p>
                </li>
              )}
            </ul>
            <span role="status" className="sr-only">
              {copied ? 'Copied to clipboard' : ''}
            </span>
          </Reveal>
        )}

        <Reveal delay={120}>
          <HoursHeading
            className={`flex items-center gap-3 font-semibold ${hasList ? 'mt-14 text-xl' : 'text-2xl'}`}
          >
            <span className="text-teal-dark">
              <Line name="clock" />
            </span>
            Opening hours
          </HoursHeading>

          {open ? (
            <ul className="mt-6 grid gap-2 md:grid-cols-7">
              {WEEK_ORDER.map((d) => {
                const slot = open.week[d];
                const today = d === open.today;
                return (
                  <li
                    key={d}
                    className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm md:flex-col md:items-start md:justify-start md:gap-1 ${
                      today
                        ? 'bg-navy text-white shadow-lg'
                        : slot
                          ? 'bg-mist'
                          : 'border border-dashed border-navy/15 text-navy/50'
                    }`}
                  >
                    <span className="flex flex-wrap items-center gap-2 font-semibold">
                      {WEEKDAYS[d]}
                      {today && (
                        <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy">Today</span>
                      )}
                    </span>
                    <span>{slot ? `${formatTime(slot.open)} – ${formatTime(slot.close)}` : 'Closed'}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="mt-4 space-y-2 text-lg">
              {openingHours.map(({ days, hours }) => (
                <li key={days}>
                  <span className="text-navy/70">{days}: </span>
                  {hours}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </Container>
    </section>
  );
}