// src/components/sections/ServiceIndex.tsx
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicePath, services } from '../../content/services';
import Container from '../ui/Container';
import { reducedMotion } from '../ui/Typewriter';

export default function ServiceIndex() {
  const [current, setCurrent] = useState<string | null>(null);
  const bar = useRef<HTMLDivElement>(null);

  // Scroll-spy: a thin band near the top third of the screen decides which service is "current".
  useEffect(() => {
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        setCurrent(services.find((s) => inBand.has(s.id))?.id ?? null);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    services.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Keep the current chip centred in the bar on phones, where the row scrolls sideways.
  useEffect(() => {
    const box = bar.current;
    const chip = box?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!box || !chip) return;
    box.scrollTo({
      left: chip.offsetLeft - (box.clientWidth - chip.clientWidth) / 2,
      behavior: reducedMotion() ? 'auto' : 'smooth',
    });
  }, [current]);

  return (
    <nav
      aria-label="Services"
      className="sticky top-16 z-30 border-b border-navy/10 bg-white/90 backdrop-blur md:top-20"
    >
      <Container>
        <div
          ref={bar}
          className="relative flex gap-2 overflow-x-auto py-3 pr-8 [mask-image:linear-gradient(to_right,#000_calc(100%-2rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((s) => {
            const on = s.id === current;
            return (
              <Link
                key={s.id}
                to={servicePath(s.id)}
                aria-current={on ? 'location' : undefined}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                  on ? 'bg-navy text-white' : 'bg-mist text-navy/80 hover:bg-navy/10'
                }`}
              >
                {s.title}
              </Link>
            );
          })}
        </div>
      </Container>
    </nav>
  );
}