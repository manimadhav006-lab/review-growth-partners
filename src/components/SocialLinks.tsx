import { COMPANY_CONFIG } from '../data/company';

interface SocialIconProps {
  id: string;
  className?: string;
}

function SocialBrandIcon({ id, className = 'w-4 h-4' }: SocialIconProps) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      );
    default:
      return null;
  }
}

const BRAND_HOVER: Record<string, string> = {
  linkedin: 'hover:border-[#0A66C2] hover:text-[#0A66C2] dark:hover:text-[#60A5FA]',
  threads: 'hover:border-[#0F172A] hover:text-[#0F172A] dark:hover:border-white dark:hover:text-white',
  facebook: 'hover:border-[#1877F2] hover:text-[#1877F2] dark:hover:text-[#60A5FA]',
  instagram: 'hover:border-[#E1306C] hover:text-[#E1306C] dark:hover:text-[#F472B6]',
};

interface SocialLinksProps {
  variant?: 'icons' | 'labeled';
  className?: string;
}

export function SocialLinks({ variant = 'icons', className = '' }: SocialLinksProps) {
  if (COMPANY_CONFIG.socials.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {COMPANY_CONFIG.socials.map((s) => {
        const hoverClass = BRAND_HOVER[s.id] ?? 'hover:border-rgp-lime-ink hover:text-rgp-lime-ink';
        if (variant === 'labeled') {
          return (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow ${COMPANY_CONFIG.name} on ${s.label}`}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-rgp-card border border-rgp-line text-rgp-primary text-xs font-semibold transition shadow-sm dark:shadow-none ${hoverClass}`}
            >
              <SocialBrandIcon id={s.id} className="w-4 h-4 shrink-0" />
              <span>{s.label}</span>
            </a>
          );
        }
        return (
          <a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow ${COMPANY_CONFIG.name} on ${s.label}`}
            title={s.label}
            className={`w-10 h-10 rounded-full bg-rgp-card border border-rgp-line text-rgp-primary flex items-center justify-center transition shadow-sm dark:shadow-none ${hoverClass}`}
          >
            <SocialBrandIcon id={s.id} className="w-[18px] h-[18px]" />
          </a>
        );
      })}
    </div>
  );
}
