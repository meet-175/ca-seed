import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Crown,
  Eye,
  Flame,
  Landmark,
  Package,
  Receipt,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import type { BadgeIconName, BadgeTier } from '../data/badges';

export const TIER_STYLE: Record<
  BadgeTier,
  { ring: string; bg: string; text: string; label: string }
> = {
  bronze: {
    ring: 'trophy-tier-bronze-ring',
    bg: 'trophy-tier-bronze-bg',
    text: 'trophy-tier-bronze-text',
    label: 'Bronze',
  },
  silver: {
    ring: 'trophy-tier-silver-ring',
    bg: 'trophy-tier-silver-bg',
    text: 'trophy-tier-silver-text',
    label: 'Silver',
  },
  gold: {
    ring: 'trophy-tier-gold-ring',
    bg: 'trophy-tier-gold-bg',
    text: 'trophy-tier-gold-text',
    label: 'Gold',
  },
  platinum: {
    ring: 'trophy-tier-platinum-ring',
    bg: 'trophy-tier-platinum-bg',
    text: 'trophy-tier-platinum-text',
    label: 'Platinum',
  },
};

export const BadgeGlyph: React.FC<{
  icon: BadgeIconName;
  className?: string;
}> = ({ icon, className = 'w-5 h-5' }) => {
  switch (icon) {
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={className} aria-hidden="true" />;
    case 'package':
      return <Package className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'book':
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
};
