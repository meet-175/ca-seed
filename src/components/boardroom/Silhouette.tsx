import React from 'react';

export type SilhouetteVariant =
  | 'executive'
  | 'auditor'
  | 'counsel'
  | 'shareholder'
  | 'default';

export type SilhouetteTone = 'navy' | 'teal' | 'amber' | 'slate' | 'rose';

export interface SilhouetteProps {
  variant?: SilhouetteVariant;
  tone?: SilhouetteTone;
  size?: 'sm' | 'md' | 'lg';
  isSpeaking?: boolean;
  dimmed?: boolean;
  className?: string;
  label?: string;
}

const SIZE_MAP: Record<NonNullable<SilhouetteProps['size']>, string> = {
  sm: 'w-11 h-11',
  md: 'w-14 h-14',
  lg: 'w-16 h-16 sm:w-20 sm:h-20',
};

const TONE_FILL: Record<
  SilhouetteTone,
  { active: string; muted: string; ring: string; backdrop: string }
> = {
  navy: {
    active: 'text-[#0F2942]',
    muted: 'text-slate-500',
    ring: 'ring-[#0F2942]',
    backdrop: 'bg-slate-100',
  },
  teal: {
    active: 'text-[#0F766E]',
    muted: 'text-slate-500',
    ring: 'ring-[#0F766E]',
    backdrop: 'bg-teal-50/80',
  },
  amber: {
    active: 'text-[#B45309]',
    muted: 'text-slate-500',
    ring: 'ring-[#B45309]',
    backdrop: 'bg-amber-50/80',
  },
  rose: {
    active: 'text-[#9F1239]',
    muted: 'text-slate-500',
    ring: 'ring-[#B91C1C]',
    backdrop: 'bg-rose-50/80',
  },
  slate: {
    active: 'text-slate-800',
    muted: 'text-slate-400',
    ring: 'ring-slate-600',
    backdrop: 'bg-slate-100',
  },
};

export const Silhouette: React.FC<SilhouetteProps> = ({
  variant = 'default',
  tone = 'navy',
  size = 'md',
  isSpeaking = false,
  dimmed = false,
  className = '',
  label,
}) => {
  const palette = TONE_FILL[tone];
  const colorClass = isSpeaking ? palette.active : palette.muted;
  const ringClass = isSpeaking
    ? `ring-2 ring-offset-2 ring-offset-white ${palette.ring}`
    : 'ring-1 ring-slate-200';
  const opacityClass = dimmed && !isSpeaking ? 'opacity-45' : 'opacity-100';

  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`relative inline-flex items-end justify-center rounded-full overflow-hidden shrink-0 select-none transition-all duration-200 ${SIZE_MAP[size]} ${palette.backdrop} ${ringClass} ${opacityClass} ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`w-full h-full ${colorClass} transition-colors duration-200`}
      >
        {/* Subtle acoustic halo behind head when speaking (pure vector geometry, no faces) */}
        {isSpeaking && (
          <circle
            cx="32"
            cy="24"
            r="16"
            fill="currentColor"
            fillOpacity="0.12"
          />
        )}

        {/* Faceless head silhouette */}
        <circle cx="32" cy="22" r="10.5" fill="currentColor" />

        {/* Collar / shoulder posture contour by role variant (still pure silhouette) */}
        {variant === 'executive' && (
          <>
            <path
              d="M11 61C12.5 44.5 21 37 32 37C43 37 51.5 44.5 53 61H11Z"
              fill="currentColor"
            />
            <path
              d="M27.5 37.5L32 46.5L36.5 37.5"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.55"
            />
          </>
        )}

        {variant === 'auditor' && (
          <>
            <path
              d="M12 61C13.5 45 21.5 37.5 32 37.5C42.5 37.5 50.5 45 52 61H12Z"
              fill="currentColor"
            />
            <path
              d="M26 38.5L32 44.5L38 38.5"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.55"
            />
          </>
        )}

        {variant === 'counsel' && (
          <>
            <path
              d="M11.5 61C13 44.5 21 37 32 37C43 37 51 44.5 52.5 61H11.5Z"
              fill="currentColor"
            />
            <path
              d="M28 37.5V47M36 37.5V47"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity="0.55"
            />
          </>
        )}

        {(variant === 'shareholder' || variant === 'default') && (
          <path
            d="M12.5 61C14 45.5 21.5 38 32 38C42.5 38 50 45.5 51.5 61H12.5Z"
            fill="currentColor"
          />
        )}
      </svg>
    </div>
  );
};

export default Silhouette;
