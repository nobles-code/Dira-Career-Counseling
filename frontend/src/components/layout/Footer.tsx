// src/components/layout/Footer.tsx
import { Link, NavLink } from 'react-router-dom';
import { contact, nav, site, socials } from '../../content/site';
import { openingHours } from '../../content/contact';
import { getChannelLinks, socialLabels } from '../../lib/contact';
import Container from '../ui/Container';
import Icon, { type IconName } from '../ui/Icon';
import Reveal from '../ui/Reveal';
import Wordmark from './Wordmark';
import diraMark from '../../assets/dira-mark.webp';

const heading = 'font-sans text-sm font-semibold uppercase tracking-wider text-gold';
const badge =
  'grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-gold transition-colors';
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

// Pick an icon from the link itself, so no content changes are needed.
const channelIcon = (href: string): IconName => {
  if (href.startsWith('mailto:')) return 'mail';
  if (href.startsWith('tel:')) return 'phone';
  if (/wa\.me|whatsapp/i.test(href)) return 'whatsapp';
  return 'link';
};

const socialIcon = (platform: string): IconName => {
  const p = platform.toLowerCase();
  if (p.includes('facebook')) return 'facebook';
  if (p.includes('instagram')) return 'instagram';
  if (p.includes('linkedin')) return 'linkedin';
  if (p === 'x' || p.includes('twitter')) return 'x';
  if (p.includes('youtube')) return 'youtube';
  if (p.includes('tiktok')) return 'tiktok';
  if (p.includes('whatsapp')) return 'whatsapp';
  return 'link';
};

const exploreLink = ({ isActive }: { isActive: boolean }) =>
  `group inline-flex items-center gap-2 transition-colors ${focusRing} ${
    isActive ? 'font-medium text-white' : 'text-white/80 hover:text-white'
  }`;

export default function Footer() {
  const channels = getChannelLinks(contact);
  const hasContact = channels.length > 0 || Boolean(contact.location);

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-navy-dark text-white">
      {/* Accent line and soft glow */}
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-teal via-gold to-teal" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-teal/20 blur-3xl"
      />

      <Container className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {/* Brand + socials */}
        <Reveal>
          <div className="flex items-center gap-2.5">
            <img src={diraMark} alt="" width={40} height={40} className="h-10 w-10 rounded-full bg-white p-0.5" />
            <Wordmark light />
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/80">{site.tagline}</p>

          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabels[social.platform]} (opens in a new tab)`}
                    className={`grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition duration-200 hover:bg-gold hover:text-navy motion-safe:hover:-translate-y-0.5 ${focusRing}`}
                  >
                    <Icon name={socialIcon(String(social.platform))} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        {/* Explore */}
        <Reveal delay={100}>
          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'} className={exploreLink}>
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-4 motion-reduce:transition-none"
                    />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        {/* Contact */}
        <Reveal delay={200}>
          <h2 className={heading}>Get in touch</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {channels.map((channel) => {
              const external = /^https?:\/\//.test(channel.href);
              return (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`group flex items-center gap-3 text-white/80 transition-colors hover:text-white ${focusRing}`}
                  >
                    <span className={`${badge} group-hover:bg-gold group-hover:text-navy`}>
                      <Icon name={channelIcon(channel.href)} size={18} />
                    </span>
                    <span className="min-w-0 break-words">{channel.label}</span>
                  </a>
                </li>
              );
            })}
            {contact.location && (
              <li className="flex items-center gap-3 text-white/80">
                <span className={badge}>
                  <Icon name="pin" size={18} />
                </span>
                <span>{contact.location}</span>
              </li>
            )}
            {!hasContact && (
              <li>
                <Link to="/contact" className={`text-white/80 transition-colors hover:text-white ${focusRing}`}>
                  Contact us
                </Link>
              </li>
            )}
          </ul>
        </Reveal>

        {/* Opening hours */}
        {openingHours.length > 0 && (
          <Reveal delay={300}>
            <h2 className={heading}>Opening hours</h2>
            <div className="mt-5 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center gap-3">
                <span className={badge}>
                  <Icon name="clock" size={18} />
                </span>
              </div>
              <ul className="mt-4 divide-y divide-white/10 text-sm">
                {openingHours.map(({ days, hours }) => (
                  <li key={days} className="flex items-baseline justify-between gap-4 py-2 first:pt-0 last:pb-0">
                    <span className="text-white/80">{days}</span>
                    <span className="font-medium text-white">{hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col items-center gap-4 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={toTop}
            className={`group inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-semibold text-white/80 transition-colors hover:border-gold hover:text-white ${focusRing}`}
          >
            <Icon
              name="arrowUp"
              size={16}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
            Back to top
          </button>
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}