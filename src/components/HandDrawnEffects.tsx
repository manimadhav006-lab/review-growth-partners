export function HandCrown({ className = 'w-12 h-10 text-[#CCFF00]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 46" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 36 L12 10 L26 24 L32 6 L40 24 L54 11 L58 36 Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M8 41 H56" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function HandUnderline({
  className = 'w-full h-5 text-[#CCFF00]',
  color,
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 22"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      style={color ? { color } : undefined}
      aria-hidden="true"
    >
      <path
        pathLength={1}
        className="rgp-draw-animate"
        d="M4 15 C82 6, 198 4, 316 11"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        className="rgp-draw-animate"
        d="M28 19 C110 13, 215 12, 286 16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function HandStar({ className = 'w-7 h-7 text-[#CCFF00]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20 2 L24.5 14.5 L38 16 L27.5 24.5 L30.5 38 L20 30 L9.5 38 L12.5 24.5 L2 16 L15.5 14.5 Z" />
    </svg>
  );
}

export function HandLightning({ className = 'w-9 h-11 text-[#CCFF00]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 48" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 2 L4 27 H17 L13 46 L32 20 H19 Z" />
    </svg>
  );
}

export function HandCurvedArrow({ className = 'w-16 h-12 text-white' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 10 C8 38, 34 46, 68 42"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M55 32 L70 42 L56 51"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandSquiggle({ className = 'w-24 h-8 text-[#7C3AED]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 18 C16 4, 28 24, 42 12 C56 0, 68 26, 84 12 C98 2, 108 20, 116 14"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandSmiley({ className = 'w-11 h-11 text-[#CCFF00]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" />
      <circle cx="17" cy="19" r="2.6" fill="currentColor" />
      <circle cx="31" cy="19" r="2.6" fill="currentColor" />
      <path
        d="M14 28 C18 35, 30 35, 34 28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SpeechBubble({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-block relative bg-[#22D3EE] text-[#07080D] font-hand text-xl md:text-2xl leading-tight px-5 py-3 rounded-2xl shadow-lg -rotate-6 select-none ${className}`}
    >
      <span>{text}</span>
      <svg
        viewBox="0 0 28 20"
        className="w-6 h-4 text-[#22D3EE] absolute -bottom-3 left-6 fill-current"
        aria-hidden="true"
      >
        <path d="M0 0 L24 0 L6 20 Z" />
      </svg>
    </div>
  );
}
