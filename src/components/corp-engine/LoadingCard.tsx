import React from 'react';

export interface LoadingCardProps {
  label?: string;
}

export const LoadingCard: React.FC<LoadingCardProps> = ({ label = 'Loading module…' }) => (
  <div
    role="status"
    aria-live="polite"
    className="rounded-xl border border-[#22314B] bg-[#0F1829] px-6 py-12 text-center space-y-3"
  >
    <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#D4A448] border-t-transparent" />
    <p className="font-mono text-xs text-slate-300">{label}</p>
  </div>
);

export default LoadingCard;
