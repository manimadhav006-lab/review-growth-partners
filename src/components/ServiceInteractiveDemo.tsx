import { useState } from 'react';
import type { ServiceItem } from '../data/services';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

export function ServiceInteractiveDemo({ service }: { service: ServiceItem }) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeFunnel, setActiveFunnel] = useState(0);
  const [crmFilter, setCrmFilter] = useState<'All' | 'New' | 'Contacted' | 'Proposal'>('All');
  const [activePin, setActivePin] = useState(0);
  const [timelinePos, setTimelinePos] = useState(38);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [budgetMode, setBudgetMode] = useState<'Meta' | 'Google' | 'Combined'>('Combined');
  const [socialPostIdx, setSocialPostIdx] = useState(0);

  const labelNotice = (
    <p className="text-xs text-rgp-subtle mt-4">
      Interactive demonstration using illustrative sample data.
    </p>
  );

  if (service.demoType === 'web') {
    const widthClass = device === 'desktop' ? 'w-full max-w-2xl' : device === 'tablet' ? 'w-full max-w-md' : 'w-[280px]';
    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-rgp-primary">Responsive Viewport Preview</h3>
          <div className="flex items-center gap-1.5 bg-rgp-card-hover p-1 rounded-full border border-rgp-line" role="group" aria-label="Choose preview viewport">
            {([
              { id: 'desktop', label: 'Desktop', icon: Monitor },
              { id: 'tablet', label: 'Tablet', icon: Tablet },
              { id: 'mobile', label: 'Mobile', icon: Smartphone },
            ] as const).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={device === id}
                onClick={() => setDevice(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  device === id ? 'bg-[#2563EB] text-white' : 'text-rgp-subtle hover:text-rgp-primary'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className={`${widthClass} transition-all duration-300 rounded-2xl border border-rgp-line bg-rgp-page p-4 space-y-3`}>
            <div className="flex items-center justify-between border-b border-rgp-line pb-2">
              <div className="w-16 h-3 rounded bg-[#2563EB]" />
              <div className="flex gap-2">
                <div className="w-8 h-2 rounded bg-slate-400/50 dark:bg-white/30" />
                <div className="w-8 h-2 rounded bg-slate-400/50 dark:bg-white/30" />
              </div>
            </div>
            <div className={`grid gap-3 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
              <div className="space-y-2 py-3">
                <div className="w-4/5 h-5 rounded bg-slate-900 dark:bg-white" />
                <div className="w-3/5 h-4 rounded bg-[#14B8A6]" />
                <div className="w-full h-2 rounded bg-slate-400/40 dark:bg-white/25" />
                <div className="w-24 h-7 rounded-full bg-[#2563EB] dark:bg-[#CCFF00] mt-2" />
              </div>
              <div className="h-28 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#14B8A6]" />
            </div>
            <div className={`grid gap-2 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'}`}>
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-14 rounded-lg bg-rgp-card border border-rgp-line p-2.5">
                  <div className="w-8 h-2 rounded bg-[#14B8A6] dark:bg-[#CCFF00] mb-1.5" />
                  <div className="w-full h-1.5 rounded bg-slate-400/35 dark:bg-white/20" />
                </div>
              ))}
            </div>
          </div>
        </div>
        {labelNotice}
      </div>
    );
  }

  if (service.demoType === 'software') {
    const sampleLeads = [
      { id: 'L-101', name: 'Sample Retail Enquiry', stage: 'New' as const, channel: 'Website Form' },
      { id: 'L-102', name: 'Sample Clinic Consultation', stage: 'Contacted' as const, channel: 'Google Ads' },
      { id: 'L-103', name: 'Sample Education Institute', stage: 'Proposal' as const, channel: 'Meta Ads' },
      { id: 'L-104', name: 'Sample Logistics Fleet', stage: 'New' as const, channel: 'LinkedIn' },
    ];
    const rows = crmFilter === 'All' ? sampleLeads : sampleLeads.filter((r) => r.stage === crmFilter);

    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-rgp-primary">Interactive Demo CRM Pipeline</h3>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sample leads by stage">
            {(['All', 'New', 'Contacted', 'Proposal'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={crmFilter === tab}
                onClick={() => setCrmFilter(tab)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  crmFilter === tab
                    ? 'bg-[#0F766E] dark:bg-[#14B8A6] text-white dark:text-[#07080D]'
                    : 'bg-rgp-card text-rgp-subtle hover:text-rgp-primary border border-rgp-line'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-rgp-subtle border-b border-rgp-line">
              <tr>
                <th className="py-3 pr-4">ID</th>
                <th className="py-3 pr-4">Enquiry</th>
                <th className="py-3 pr-4">Source</th>
                <th className="py-3">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rgp-line text-rgp-primary">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 pr-4 font-mono text-xs text-rgp-subtle">{r.id}</td>
                  <td className="py-3 pr-4 font-medium">{r.name}</td>
                  <td className="py-3 pr-4 text-rgp-subtle">{r.channel}</td>
                  <td className="py-3 text-xs font-semibold text-rgp-lime-ink">{r.stage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {labelNotice}
      </div>
    );
  }

  if (service.demoType === 'video') {
    const chapters = [
      { label: 'Hook', seek: 12, range: [0, 24] as const },
      { label: 'Core Story', seek: 40, range: [25, 54] as const },
      { label: 'Showcase', seek: 68, range: [55, 81] as const },
      { label: 'Call to Action', seek: 90, range: [82, 100] as const },
    ];
    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-rgp-primary">Interactive Editing Timeline</h3>
          <span className="font-mono text-xs font-semibold text-rgp-lime-ink tabular-nums">
            00:{String(Math.round((timelinePos / 100) * 60)).padStart(2, '0')} / 01:00
          </span>
        </div>

        <div className="rounded-2xl bg-rgp-page border border-rgp-line p-5 sm:p-6 space-y-4">
          <div className="h-24 rounded-xl bg-gradient-to-r from-[#2563EB]/15 via-[#14B8A6]/15 to-[#22D3EE]/20 dark:from-[#2563EB]/20 dark:via-[#14B8A6]/20 dark:to-[#7C3AED]/20 border border-rgp-line flex items-center justify-center px-4 text-center">
            <p className="font-hand text-2xl sm:text-3xl text-rgp-primary">
              {timelinePos < 25
                ? 'Hook · Grab Attention in First 3 Seconds'
                : timelinePos < 55
                ? 'Story · Dynamic Cuts & Kinetic Captions'
                : timelinePos < 82
                ? 'Proof · Showcase Brand Visuals & Product'
                : 'CTA · Clear Offer & Enquiry Prompt'}
            </p>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={timelinePos}
            onChange={(e) => setTimelinePos(Number(e.target.value))}
            aria-label="Scrub video timeline preview"
            className="w-full accent-[#2563EB] dark:accent-[#CCFF00] cursor-pointer"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs" role="group" aria-label="Jump to timeline chapter">
            {chapters.map((seg) => {
              const active = timelinePos >= seg.range[0] && timelinePos <= seg.range[1];
              return (
                <button
                  key={seg.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTimelinePos(seg.seek)}
                  className={`py-2.5 px-3 rounded-lg border font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] border-[#2563EB] text-white'
                      : 'bg-rgp-card border-rgp-line text-rgp-secondary hover:border-rgp-line-strong hover:text-rgp-primary'
                  }`}
                >
                  {seg.label}
                </button>
              );
            })}
          </div>
        </div>
        {labelNotice}
      </div>
    );
  }

  if (service.demoType === 'branding') {
    const kits = [
      { name: 'Sample palette', primary: '#0F172A', secondary: '#2563EB', pop: '#14B8A6', mood: 'Clean, modern, navy-blue-teal identity' },
      { name: 'Executive Slate', primary: '#0F172A', secondary: '#3B82F6', pop: '#22D3EE', mood: 'Corporate, sharp, B2B trust' },
      { name: 'Digital Growth', primary: '#2563EB', secondary: '#14B8A6', pop: '#22D3EE', mood: 'Fresh, energetic, digital-first' },
    ];
    const kit = kits[swatchIdx];
    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-rgp-primary">Interactive Brand Palette Kit</h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select sample colour palette">
            {kits.map((k, i) => (
              <button
                key={k.name}
                type="button"
                aria-pressed={swatchIdx === i}
                onClick={() => setSwatchIdx(i)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  swatchIdx === i
                    ? 'btn-rgp-primary'
                    : 'bg-rgp-card text-rgp-subtle border border-rgp-line hover:text-rgp-primary'
                }`}
              >
                {k.name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[kit.primary, kit.secondary, kit.pop].map((hex, i) => (
            <div key={`${kit.name}-${hex}`} className="rounded-2xl overflow-hidden border border-rgp-line bg-rgp-page">
              <div className="h-24" style={{ backgroundColor: hex }} />
              <div className="p-3 flex items-center justify-between text-xs">
                <span className="text-rgp-subtle">{['Primary', 'Secondary', 'Highlight'][i]}</span>
                <span className="font-mono font-semibold text-rgp-primary">{hex}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-rgp-secondary">Palette mood: {kit.mood}</p>
        {labelNotice}
      </div>
    );
  }

  if (service.demoType === 'seo') {
    const pins = [
      { label: 'Google Business Profile', detail: 'Verified categories, clear services, consistent details, and active visual updates.' },
      { label: 'On-Page Service Structure', detail: 'Dedicated keyword-aligned titles, H1/H2 hierarchy, schema markup, and internal links.' },
      { label: 'Local Content Signals', detail: 'Helpful blog guides answering real customer questions to attract organic search traffic.' },
    ];
    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
        <h3 className="font-display text-xl font-bold text-rgp-primary">Local SEO Visibility Explorer</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group" aria-label="Explore local SEO focus pins">
          {pins.map((p, i) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={activePin === i}
              onClick={() => setActivePin(i)}
              className={`rounded-2xl p-4 text-left border transition cursor-pointer ${
                activePin === i
                  ? 'bg-rgp-card border-[#0F766E] dark:border-[#14B8A6] text-rgp-primary'
                  : 'bg-rgp-page border-rgp-line text-rgp-subtle hover:text-rgp-primary'
              }`}
            >
              <p className="text-xs font-mono font-semibold text-rgp-lime-ink mb-1">Pin 0{i + 1}</p>
              <p className="font-display font-semibold text-sm">{p.label}</p>
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-rgp-page border border-rgp-line p-5 text-sm text-rgp-primary leading-relaxed">
          {pins[activePin].detail}
        </div>
        {labelNotice}
      </div>
    );
  }

  if (service.demoType === 'social') {
    const posts = [
      { format: 'Reel · 9:16', theme: 'Behind the Scenes', copy: 'Show how your team prepares products or plans client work.' },
      { format: 'Carousel · 4:5', theme: 'Educational Tip', copy: 'Break down 5 quick steps solving a real customer pain point.' },
      { format: 'Single Graphic', theme: 'Clear Enquiry Post', copy: 'Pair a crisp offer headline with a direct DM or link call to action.' },
    ];
    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
        <h3 className="font-display text-xl font-bold text-rgp-primary">Sample Content Calendar Preview</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select sample content format">
          {posts.map((p, i) => (
            <button
              key={p.theme}
              type="button"
              aria-pressed={socialPostIdx === i}
              onClick={() => setSocialPostIdx(i)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                socialPostIdx === i
                  ? 'bg-[#0F766E] dark:bg-[#14B8A6] text-white dark:text-[#07080D]'
                  : 'bg-rgp-card text-rgp-subtle border border-rgp-line hover:text-rgp-primary'
              }`}
            >
              {p.theme}
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-rgp-page border border-rgp-line p-6 max-w-md space-y-2">
          <p className="text-xs font-mono font-semibold text-rgp-cyan-ink">{posts[socialPostIdx].format}</p>
          <p className="font-display font-bold text-lg text-rgp-primary">{posts[socialPostIdx].theme}</p>
          <p className="text-sm text-rgp-subtle">{posts[socialPostIdx].copy}</p>
        </div>
        {labelNotice}
      </div>
    );
  }

  if (service.demoType === 'performance') {
    const modeCopy = {
      Meta: 'Best for visual discovery, Reels lead forms, brand recall, and warm retargeting across Instagram & Facebook.',
      Google: 'Best for capturing active, high-intent search queries when buyers are actively looking for your service.',
      Combined: 'Pairs Google search intent with Meta creative discovery and cross-channel retargeting for balanced funnel coverage.',
    };
    return (
      <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
        <h3 className="font-display text-xl font-bold text-rgp-primary">Channel Mix Explorer</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select sample advertising mix">
          {(['Meta', 'Google', 'Combined'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={budgetMode === m}
              onClick={() => setBudgetMode(m)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                budgetMode === m
                  ? 'btn-rgp-primary'
                  : 'bg-rgp-card text-rgp-subtle border border-rgp-line hover:text-rgp-primary'
              }`}
            >
              {m === 'Combined' ? 'Meta + Google Combined' : `${m} Ads Focus`}
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-rgp-page border border-rgp-line p-5 text-sm text-rgp-primary leading-relaxed">
          {modeCopy[budgetMode]}
        </div>
        {labelNotice}
      </div>
    );
  }

  const stages = [
    { name: 'Awareness', note: 'Introduce your brand clearly with Reels, posters, and search presence.' },
    { name: 'Interest', note: 'Educate prospects with helpful content and clear service pages.' },
    { name: 'Enquiry', note: 'Convert curiosity through tracked landing pages and enquiry form CTAs.' },
    { name: 'Retention', note: 'Nurture warm leads with retargeting and organised CRM follow-ups.' },
  ];
  return (
    <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
      <h3 className="font-display text-xl font-bold text-rgp-primary">Interactive Campaign Funnel</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="group" aria-label="Explore funnel stage">
        {stages.map((st, i) => (
          <button
            key={st.name}
            type="button"
            aria-pressed={activeFunnel === i}
            onClick={() => setActiveFunnel(i)}
            className={`rounded-2xl p-4 text-left border transition cursor-pointer ${
              activeFunnel === i
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-rgp-page border-rgp-line text-rgp-subtle hover:text-rgp-primary'
            }`}
          >
            <span className="font-mono text-xs opacity-80">0{i + 1}</span>
            <p className="font-display font-bold text-sm mt-1">{st.name}</p>
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-rgp-page border border-rgp-line p-5 text-sm text-rgp-primary leading-relaxed">
        {stages[activeFunnel].note}
      </div>
      {labelNotice}
    </div>
  );
}
