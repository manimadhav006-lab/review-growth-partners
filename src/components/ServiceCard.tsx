import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { useState, type MouseEvent } from 'react';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { theme } = useTheme();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const accentText = getAccentTextColor(service.accent, theme);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <Link
      to={`/services/${service.slug}`}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
      }}
      className="group relative flex flex-col justify-between h-full rounded-3xl bg-rgp-card border border-rgp-line hover:border-rgp-line-strong p-6 sm:p-7 overflow-hidden shadow-sm dark:shadow-none"
    >
      {/* Subtle decorative corner glow */}
      <div
        className="w-24 h-24 rounded-full blur-2xl opacity-12 dark:opacity-20 group-hover:opacity-20 dark:group-hover:opacity-35 transition-opacity absolute -top-8 -right-8 pointer-events-none"
        style={{ backgroundColor: accentText }}
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span
            className="font-hand text-3xl leading-none"
            style={{ color: accentText }}
          >
            {service.number}.
          </span>
          <span className="w-10 h-10 rounded-full flex items-center justify-center bg-rgp-card-hover border border-rgp-line text-rgp-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-rgp-primary group-hover:text-rgp-lime-ink transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-rgp-subtle leading-relaxed">{service.summary}</p>

        <ul className="pt-2 space-y-1.5 text-xs text-rgp-secondary">
          {service.deliverables.slice(0, 4).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: accentText }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-rgp-line flex items-center justify-between text-xs font-semibold">
        <span className="text-rgp-secondary group-hover:text-rgp-primary transition">Explore Service</span>
        <span className="group-hover:translate-x-1 transition-transform" style={{ color: accentText }} aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}
