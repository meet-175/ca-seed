import { AUDIT_CHARACTERS } from '../data/characters';
import { CharacterId } from '../types/audit';

interface CharacterAvatarProps {
  characterId: CharacterId;
  displayName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'emerald' | 'amber' | 'crimson';
}

const SIZE_CLASSES = {
  xs: 'w-8 h-8 text-[11px]',
  sm: 'w-11 h-11 text-xs',
  md: 'w-14 h-14 text-sm',
  lg: 'w-20 h-20 text-base',
};

const RING_CLASSES = {
  default: 'border-slate-300',
  emerald: 'border-[#047857]',
  amber: 'border-[#B45309]',
  crimson: 'border-[#B91C1C]',
};

function getInitials(name: string): string {
  const parts = name
    .replace(/^(CA|Dr\.|Capt\.)\s+/i, '')
    .trim()
    .split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function CharacterAvatar({
  characterId,
  displayName,
  size = 'md',
  tone = 'default',
}: CharacterAvatarProps) {
  const character = AUDIT_CHARACTERS[characterId];
  const label = displayName ?? character.name;
  const initials = displayName ? getInitials(displayName) : character.initials;
  const bgClass =
    character.group === 'firm'
      ? 'from-[#0F2942] to-[#1E3A5F]'
      : 'from-[#334155] to-[#1E293B]';

  return (
    <div
      aria-label={label}
      className={`${SIZE_CLASSES[size]} rounded-full border-2 ${RING_CLASSES[tone]} bg-gradient-to-br ${bgClass} text-white font-editorial font-semibold flex items-center justify-center shrink-0 select-none relative overflow-hidden`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="absolute inset-0 w-full h-full opacity-20"
      >
        <circle
          cx="20"
          cy="20"
          r="17"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
      </svg>
      <span className="relative tracking-wide">{initials}</span>
    </div>
  );
}
