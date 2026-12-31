import React from 'react';
import type {
  AttendeeStance,
  MeetingSilhouette,
  ShadowAttendee as ShadowAttendeeData,
} from '../../types/corp/companyLedger';

interface ShadowAttendeeProps {
  attendee: ShadowAttendeeData;
  /** Whether the resolution has been tabled (activates CSS stance animations) */
  isTabled: boolean;
  /** Whether this objecting shadow has already been ruled on */
  isResolved?: boolean;
  /** Optional override stance (e.g. after recusal/overrule) */
  visualStance?: AttendeeStance;
  isSelected?: boolean;
  onSelectObjection?: (attendee: ShadowAttendeeData) => void;
  size?: 'head' | 'side';
  /** Highlight shadow standing up during quorum roll-call */
  isStanding?: boolean;
  /** Fade shadow out when meeting lacks quorum */
  isFading?: boolean;
}

const STANCE_COLORS: Record<
  AttendeeStance,
  { ring: string; glow: string; rim: string; label: string; dot: string }
> = {
  support: {
    ring: 'border-emerald-400/80',
    glow: 'shadow-[0_0_18px_rgba(52,211,153,0.45)]',
    rim: '#6ee7b7',
    label: 'Support',
    dot: 'bg-emerald-400',
  },
  abstain: {
    ring: 'border-amber-400/80',
    glow: 'shadow-[0_0_16px_rgba(251,191,36,0.35)]',
    rim: '#fcd34d',
    label: 'Abstain / Note',
    dot: 'bg-amber-400',
  },
  object: {
    ring: 'border-red-500/90',
    glow: 'shadow-[0_0_22px_rgba(239,68,68,0.6)]',
    rim: '#f87171',
    label: 'Objection',
    dot: 'bg-red-500',
  },
  recuse: {
    ring: 'border-slate-500/70',
    glow: 'shadow-none',
    rim: '#94a3b8',
    label: 'Recused',
    dot: 'bg-slate-400',
  },
  absent: {
    ring: 'border-slate-600/60',
    glow: 'shadow-none',
    rim: '#64748b',
    label: 'Absent',
    dot: 'bg-slate-500',
  },
};

const SilhouetteSvg: React.FC<{
  kind: MeetingSilhouette;
  rimColor: string;
  size: 'head' | 'side';
}> = ({ kind, rimColor, size }) => {
  const cls = size === 'head' ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-20 w-20 sm:h-24 sm:w-24';

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${cls} select-none overflow-visible`}
      role="img"
      aria-label={`${kind.replace(/_/g, ' ')} silhouette`}
    >
      <defs>
        <linearGradient id={`rim-${kind}-${size}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rimColor} stopOpacity="0.65" />
          <stop offset="55%" stopColor="#1e293b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Common ambient dark halo */}
      <ellipse cx="50" cy="88" rx="30" ry="6" fill="rgba(0,0,0,0.6)" />

      {/* Distinct 2D silhouettes with subtle rim light, no facial features */}
      {kind === 'chairman' && (
        <g>
          {/* Head & authoritative shoulders */}
          <circle cx="48" cy="24" r="13" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          <path
            d="M16 90 C17 57 26 42 48 42 C70 42 78 57 80 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Collar notch */}
          <path d="M40 42 L48 56 L56 42" fill="none" stroke={rimColor} strokeWidth="1.2" strokeOpacity="0.45" />
          {/* Raised gavel silhouette */}
          <rect x="74" y="34" width="4" height="32" rx="1.5" transform="rotate(-18 76 50)" fill="#070b14" stroke={rimColor} strokeWidth="1.1" />
          <rect x="65" y="25" width="18" height="10" rx="2" transform="rotate(-18 74 30)" fill="#0f172a" stroke={rimColor} strokeWidth="1.4" />
        </g>
      )}

      {kind === 'md' && (
        <g>
          <circle cx="50" cy="23" r="12.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          {/* Broad shoulders */}
          <path
            d="M10 90 C12 52 24 40 50 40 C76 40 88 52 90 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Suit lapel outline */}
          <path d="M36 41 L46 66 L50 56 L54 66 L64 41" fill="none" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.6" />
          <path d="M48 56 L52 56 L53 76 L50 81 L47 76 Z" fill="#0f172a" stroke={rimColor} strokeWidth="0.9" strokeOpacity="0.5" />
        </g>
      )}

      {kind === 'independent_director' && (
        <g>
          <circle cx="50" cy="22" r="11.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          {/* Upright composed posture */}
          <path
            d="M24 90 C25 56 32 40 50 40 C68 40 75 56 76 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Folder held at chest */}
          <rect x="33" y="54" width="26" height="20" rx="2" transform="rotate(-6 46 64)" fill="#0f172a" stroke={rimColor} strokeWidth="1.4" />
          <line x1="37" y1="60" x2="53" y2="58" stroke={rimColor} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="38" y1="65" x2="51" y2="63" stroke={rimColor} strokeWidth="1" strokeOpacity="0.5" />
        </g>
      )}

      {kind === 'cfo' && (
        <g>
          <circle cx="48" cy="24" r="11.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          <path
            d="M19 90 C20 56 30 42 48 42 C66 42 74 56 75 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Calculator / ledger silhouette */}
          <rect x="61" y="49" width="20" height="28" rx="2.5" fill="#0f172a" stroke={rimColor} strokeWidth="1.4" />
          <rect x="64" y="53" width="14" height="6" rx="1" fill="none" stroke={rimColor} strokeWidth="1" strokeOpacity="0.7" />
          <circle cx="66" cy="64" r="1.4" fill={rimColor} opacity="0.7" />
          <circle cx="71" cy="64" r="1.4" fill={rimColor} opacity="0.7" />
          <circle cx="76" cy="64" r="1.4" fill={rimColor} opacity="0.7" />
          <circle cx="66" cy="70" r="1.4" fill={rimColor} opacity="0.7" />
          <circle cx="71" cy="70" r="1.4" fill={rimColor} opacity="0.7" />
          <circle cx="76" cy="70" r="1.4" fill={rimColor} opacity="0.7" />
        </g>
      )}

      {kind === 'cs' && (
        <g>
          <circle cx="48" cy="24" r="11.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          <path
            d="M21 90 C22 57 30 42 48 42 C66 42 74 57 75 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Open statutory register + pen silhouette */}
          <rect x="28" y="58" width="32" height="20" rx="2" fill="#0f172a" stroke={rimColor} strokeWidth="1.4" />
          <line x1="44" y1="58" x2="44" y2="78" stroke={rimColor} strokeWidth="1" strokeOpacity="0.6" />
          <path d="M62 42 L76 30 L79 33 L65 45 L60 47 Z" fill="#0f172a" stroke={rimColor} strokeWidth="1.3" />
        </g>
      )}

      {kind === 'auditor' && (
        <g>
          <circle cx="50" cy="24" r="11.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          <path
            d="M22 90 C23 58 31 42 50 42 C69 42 77 58 78 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Briefcase silhouette */}
          <rect x="33" y="61" width="34" height="22" rx="3" fill="#0f172a" stroke={rimColor} strokeWidth="1.5" />
          <path d="M43 61 V56 C43 54 45 53 47 53 H53 C55 53 57 54 57 56 V61" fill="none" stroke={rimColor} strokeWidth="1.4" />
          <line x1="33" y1="70" x2="67" y2="70" stroke={rimColor} strokeWidth="1" strokeOpacity="0.55" />
        </g>
      )}

      {kind === 'shareholder' && (
        <g>
          <circle cx="46" cy="25" r="11.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          <path
            d="M18 90 C20 58 29 44 46 44 C61 44 70 56 72 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Raised hand silhouette (poll demand!) */}
          <path
            d="M66 62 L76 30 L76 16 C76 12 81 12 81 16 L81 26 L83 14 C83 10 88 11 87 15 L85 32 L82 46 L72 72 Z"
            fill="#0f172a"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>
      )}

      {kind === 'creditor' && (
        <g>
          <circle cx="47" cy="24" r="11.5" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.65" />
          <path
            d="M19 90 C21 57 29 42 47 42 C65 42 73 57 75 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          {/* Document / covenant deed in hand */}
          <path d="M58 46 H77 L82 52 V76 H58 Z" fill="#0f172a" stroke={rimColor} strokeWidth="1.4" />
          <line x1="62" y1="56" x2="77" y2="56" stroke={rimColor} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="62" y1="62" x2="77" y2="62" stroke={rimColor} strokeWidth="1" strokeOpacity="0.55" />
          <line x1="62" y1="68" x2="72" y2="68" stroke={rimColor} strokeWidth="1" strokeOpacity="0.5" />
        </g>
      )}

      {kind === 'debenture_trustee' && (
        <g>
          <circle cx="48" cy="23" r="12" fill="#070b14" stroke={rimColor} strokeWidth="1.4" strokeOpacity="0.7" />
          <path
            d="M18 90 C20 56 29 41 48 41 C67 41 76 56 78 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.4"
            strokeOpacity="0.6"
          />
          {/* Bond certificate with seal ribbon */}
          <rect x="30" y="54" width="38" height="24" rx="2" fill="#0f172a" stroke={rimColor} strokeWidth="1.5" />
          <circle cx="58" cy="68" r="5" fill="#1e293b" stroke={rimColor} strokeWidth="1.4" />
          <path d="M55 72 L53 81 L58 78 L63 81 L61 72" fill="#0f172a" stroke={rimColor} strokeWidth="1" />
          <line x1="35" y1="61" x2="52" y2="61" stroke={rimColor} strokeWidth="1.1" strokeOpacity="0.65" />
          <line x1="35" y1="66" x2="49" y2="66" stroke={rimColor} strokeWidth="1" strokeOpacity="0.5" />
        </g>
      )}

      {kind === 'silent_observer' && (
        <g opacity="0.68">
          <circle cx="50" cy="25" r="11" fill="#070b14" stroke={rimColor} strokeWidth="1.2" strokeDasharray="3 2" />
          <path
            d="M25 90 C26 58 34 44 50 44 C66 44 74 58 75 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        </g>
      )}

      {kind === 'tribunal_registrar' && (
        <g>
          {/* Head & solemn judicial robe shoulders */}
          <circle cx="48" cy="22" r="12" fill="#070b14" stroke={rimColor} strokeWidth="1.6" strokeOpacity="0.8" />
          <path
            d="M14 90 C16 54 26 39 48 39 C70 39 80 54 82 90 Z"
            fill="#070b14"
            stroke={rimColor}
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          {/* Judicial advocate neckband tabs */}
          <path d="M44 40 L43 56 L47 54 L48 40 Z" fill="#0f172a" stroke={rimColor} strokeWidth="1.1" strokeOpacity="0.85" />
          <path d="M49 40 L50 54 L54 56 L53 40 Z" fill="#0f172a" stroke={rimColor} strokeWidth="1.1" strokeOpacity="0.85" />
          {/* Sealed NCLT Order scroll in hand */}
          <rect x="60" y="47" width="22" height="30" rx="2" fill="#0f172a" stroke={rimColor} strokeWidth="1.5" />
          <line x1="64" y1="54" x2="78" y2="54" stroke={rimColor} strokeWidth="1" strokeOpacity="0.75" />
          <line x1="64" y1="59" x2="78" y2="59" stroke={rimColor} strokeWidth="1" strokeOpacity="0.6" />
          {/* Circular Tribunal seal */}
          <circle cx="71" cy="68" r="4.5" fill="#1e293b" stroke={rimColor} strokeWidth="1.3" />
          <line x1="68.5" y1="68" x2="73.5" y2="68" stroke={rimColor} strokeWidth="1" />
          <line x1="71" y1="65.5" x2="71" y2="70.5" stroke={rimColor} strokeWidth="1" />
        </g>
      )}
    </svg>
  );
};

export const ShadowAttendee: React.FC<ShadowAttendeeProps> = ({
  attendee,
  isTabled,
  isResolved = false,
  visualStance,
  isSelected = false,
  onSelectObjection,
  size = 'side',
  isStanding = false,
  isFading = false,
}) => {
  const effectiveStance = visualStance ?? attendee.stance;
  const theme = STANCE_COLORS[effectiveStance];
  const hasObjectionBubble = Boolean(attendee.objection) && attendee.stance === 'object';

  const animClass = !isTabled
    ? ''
    : effectiveStance === 'recuse'
      ? 'shadow-anim-recuse'
      : effectiveStance === 'object' && !isResolved
        ? attendee.silhouette === 'shareholder'
          ? 'shadow-anim-poll'
          : 'shadow-anim-object'
        : effectiveStance === 'support'
          ? 'shadow-anim-support'
          : '';

  return (
    <div
      className={`relative flex flex-col items-center text-center transition-all duration-700 ${
        isFading
          ? 'opacity-25 grayscale scale-95'
          : isStanding
            ? '-translate-y-2.5 scale-[1.04]'
            : ''
      }`}
    >
      {attendee.isInterested && (
        <span className="mb-1 rounded border border-red-500/80 bg-red-950/80 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-red-200">
          {attendee.countsForQuorum ? 'Interested · Disclosed' : 'Interested · Excluded'}
        </span>
      )}
      {attendee.isVC && (
        <span className="mb-1 rounded border border-sky-400/80 bg-sky-950/80 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-sky-200">
          VC · Rule 3
        </span>
      )}
      {isStanding && !isFading && (
        <span className="mb-1 rounded border border-[#D4A448]/70 bg-[#D4A448]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FDE68A]">
          Standing · Present
        </span>
      )}
      {/* Speech bubble — ONLY shown when the shadow objects */}
      {hasObjectionBubble && attendee.objection && (
        <button
          type="button"
          onClick={() => onSelectObjection?.(attendee)}
          className={`mb-2 w-48 sm:w-52 rounded-lg border px-2.5 py-2 text-left text-[11px] leading-snug transition-all cursor-pointer ${
            isResolved
              ? 'border-emerald-500/50 bg-slate-900/90 text-emerald-200'
              : isSelected
                ? 'border-red-400 bg-[#1a0d12] text-white shadow-[0_0_20px_rgba(239,68,68,0.45)]'
                : 'border-red-500/70 bg-[#140b10]/95 text-red-100 hover:border-red-300'
          }`}
        >
          <span className="mb-0.5 flex items-center justify-between gap-1 font-mono text-[10px] uppercase tracking-wider">
            <span className={isResolved ? 'text-emerald-400' : 'text-red-400'}>
              {isResolved ? 'Ruled' : 'Point of Order'}
            </span>
            {!isResolved && <span className="text-red-300/90 underline">Inspect</span>}
          </span>
          <span className="line-clamp-3">{attendee.objection.text}</span>
        </button>
      )}

      {/* Silhouette + stance base ring */}
      <div className={`relative flex flex-col items-center ${animClass}`}>
        <SilhouetteSvg kind={attendee.silhouette} rimColor={theme.rim} size={size} />
        <div
          className={`-mt-2 h-3.5 w-20 sm:w-24 rounded-[100%] border-2 bg-black/50 ${
            attendee.isInterested
              ? 'border-red-500 ring-2 ring-red-500/60 shadow-[0_0_24px_rgba(239,68,68,0.7)] shadow-ring-pulse'
              : attendee.isVC
                ? 'border-sky-400 border-dashed ring-2 ring-sky-400/50 shadow-[0_0_22px_rgba(56,189,248,0.6)]'
                : `${theme.ring} ${theme.glow} ${
                  effectiveStance === 'object' && !isResolved && isTabled ? 'shadow-ring-pulse' : ''
                }`
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Name + role label */}
      <div className="mt-2 max-w-[140px] space-y-0.5">
        <p className="truncate text-xs font-semibold text-slate-100">{attendee.name}</p>
        <p className="truncate text-[10px] text-slate-400">{attendee.role}</p>
        {attendee.representedCount && attendee.representedCount > 1 && (
          <p className="font-mono text-[9px] font-semibold text-[#7DD3FC]">
            ×{attendee.representedCount} members
          </p>
        )}
        <p className="inline-flex items-center justify-center gap-1 text-[10px] font-mono text-slate-300">
          <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} aria-hidden="true" />
          <span>{theme.label}</span>
        </p>
      </div>
    </div>
  );
};
