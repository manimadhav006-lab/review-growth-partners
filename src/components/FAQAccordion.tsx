import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export function FAQAccordion({ items, defaultOpenIndex = 0 }: { items: FAQItem[]; defaultOpenIndex?: number | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  return (
    <div className="divide-y divide-rgp-line rounded-3xl bg-rgp-elevated border border-rgp-line overflow-hidden shadow-sm dark:shadow-none">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-rgp-card-hover/60 transition cursor-pointer"
            >
              <span className="font-display font-semibold text-base sm:text-lg text-rgp-primary">
                {item.q}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 shrink-0 text-rgp-lime-ink transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                className="px-6 pb-6 text-sm sm:text-base text-rgp-subtle leading-relaxed max-w-3xl"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
