import React from 'react';
import type {
  AttendeeStance,
  ShadowAttendee as ShadowAttendeeData,
} from '../../types/corp/companyLedger';
import { ShadowAttendee } from './ShadowAttendee';

interface MeetingRoomCanvasProps {
  title: string;
  subtitle: string;
  attendees: ShadowAttendeeData[];
  isTabled: boolean;
  resolvedObjectionIds: Set<string>;
  visualStanceOverrides?: Record<string, AttendeeStance>;
  selectedAttendeeId?: string | null;
  onSelectObjection?: (attendee: ShadowAttendeeData) => void;
  bannerText?: string;
  standingAttendeeIds?: Set<string>;
  fadeOutAttendees?: boolean;
}

/**
 * Dark, moody shadow boardroom with a long perspective table receding toward
 * the back wall, subtle overhead rim spotlight, and distinct 2D silhouettes.
 */
export const MeetingRoomCanvas: React.FC<MeetingRoomCanvasProps> = ({
  title,
  subtitle,
  attendees,
  isTabled,
  resolvedObjectionIds,
  visualStanceOverrides = {},
  selectedAttendeeId = null,
  onSelectObjection,
  bannerText,
  standingAttendeeIds,
  fadeOutAttendees = false,
}) => {
  const head = attendees.find((a) => a.silhouette === 'chairman') ?? attendees[0];
  const others = attendees.filter((a) => a.id !== head?.id);
  const leftSide = others.filter((_, idx) => idx % 2 === 0);
  const rightSide = others.filter((_, idx) => idx % 2 === 1);
  const isLargeRoom = others.length > 6;
  const activeObjections = attendees.filter(
    (a) => a.stance === 'object' && a.objection && !resolvedObjectionIds.has(a.id)
  ).length;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#04070f] text-slate-100 shadow-2xl">
      {/* Moody architectural back wall & overhead spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 18%, rgba(56,189,248,0.12), rgba(15,23,42,0.55) 45%, rgba(2,6,15,0.96) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(148,163,184,0.18) 0px, rgba(148,163,184,0.18) 1px, transparent 1px, transparent 38px)',
        }}
        aria-hidden="true"
      />

      {/* Room header strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-black/40 px-4 py-3 backdrop-blur sm:px-6">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A448]">
            The Shadow Boardroom
          </p>
          <h3 className="truncate text-sm font-semibold text-white sm:text-base">{title}</h3>
          <p className="truncate text-[11px] text-slate-400">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-slate-400">
          <span className="rounded border border-slate-700 bg-slate-900/90 px-2 py-0.5 text-slate-200">
            {(() => {
              const totalRep = attendees.reduce(
                (s, a) => s + (a.countsForQuorum && a.stance !== 'absent' && a.stance !== 'recuse' ? a.representedCount ?? 1 : 0),
                0
              );
              return totalRep > attendees.length
                ? `${totalRep} Quorum People (${attendees.length} Seats)`
                : `${attendees.length} Seated`;
            })()}
            {isTabled && activeObjections > 0 ? (
              <span className="ml-1.5 text-red-400">· {activeObjections} Pending</span>
            ) : null}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Support
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Abstain
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Object
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            Recuse/Absent
          </span>
        </div>
      </div>

      {/* Main Boardroom Stage */}
      <div className="relative z-10 px-4 pb-8 pt-6 sm:px-8">
        {bannerText && (
          <div className="mx-auto mb-5 max-w-2xl rounded-lg border border-slate-700/80 bg-slate-950/80 px-4 py-2 text-center text-xs text-slate-200 backdrop-blur">
            {bannerText}
          </div>
        )}

        {/* Head of Table (Chairman) */}
        {head && (
          <div className="flex justify-center pb-3">
            <ShadowAttendee
              attendee={head}
              isTabled={isTabled}
              isResolved={resolvedObjectionIds.has(head.id)}
              visualStance={visualStanceOverrides[head.id]}
              isSelected={selectedAttendeeId === head.id}
              onSelectObjection={onSelectObjection}
              size="head"
              isStanding={standingAttendeeIds?.has(head.id) ?? false}
              isFading={false}
            />
          </div>
        )}

        {/* Side seats framing the perspective table */}
        <div className="relative mx-auto max-w-5xl">
          {/* Desktop / tablet perspective table layout */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_minmax(170px,260px)_1fr] md:items-stretch">
            {/* Left flank */}
            <div
              className={`flex flex-wrap items-center justify-center md:flex-col md:justify-around ${
                isLargeRoom ? 'gap-3.5 md:gap-3.5' : 'gap-5 md:gap-6'
              }`}
            >
              {leftSide.map((att) => (
                <ShadowAttendee
                  key={att.id}
                  attendee={att}
                  isTabled={isTabled}
                  isResolved={resolvedObjectionIds.has(att.id)}
                  visualStance={visualStanceOverrides[att.id]}
                  isSelected={selectedAttendeeId === att.id}
                  onSelectObjection={onSelectObjection}
                  isStanding={standingAttendeeIds?.has(att.id) ?? false}
                  isFading={fadeOutAttendees}
                />
              ))}
            </div>

            {/* Center Perspective Boardroom Table */}
            <div className="hidden md:flex flex-col items-center justify-end" aria-hidden="true">
              <div
                className={`relative h-full w-full border-t border-slate-500/40 ${
                  isLargeRoom ? 'min-h-[420px]' : 'min-h-[290px]'
                }`}
                style={{
                  clipPath: 'polygon(22% 0%, 78% 0%, 100% 100%, 0% 100%)',
                  background:
                    'linear-gradient(180deg, rgba(30,41,59,0.72) 0%, rgba(15,23,42,0.92) 48%, rgba(2,6,18,0.98) 100%)',
                  boxShadow: 'inset 0 18px 36px rgba(148,163,184,0.12)',
                }}
              >
                {/* Center reflection sheen */}
                <div
                  className="absolute inset-y-0 left-1/2 w-1/3 -translate-x-1/2 opacity-20"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(212,164,72,0.45) 0%, rgba(56,189,248,0.15) 45%, transparent 100%)',
                  }}
                />
                {/* Agenda sheets resting along the table */}
                <div className="mx-auto mt-10 h-14 w-16 rounded-sm border border-slate-400/30 bg-slate-100/10" />
                {isLargeRoom && (
                  <div className="mx-auto mt-12 h-12 w-20 rounded-sm border border-[#D4A448]/30 bg-[#D4A448]/10" />
                )}
                <div className="mx-auto mt-16 h-1 w-28 rounded-full bg-slate-700/60" />
              </div>
              <div className="h-2 w-full rounded-b bg-black/80 shadow-[0_8px_24px_rgba(0,0,0,0.9)]" />
            </div>

            {/* Right flank */}
            <div
              className={`flex flex-wrap items-center justify-center md:flex-col md:justify-around ${
                isLargeRoom ? 'gap-3.5 md:gap-3.5' : 'gap-5 md:gap-6'
              }`}
            >
              {rightSide.map((att) => (
                <ShadowAttendee
                  key={att.id}
                  attendee={att}
                  isTabled={isTabled}
                  isResolved={resolvedObjectionIds.has(att.id)}
                  visualStance={visualStanceOverrides[att.id]}
                  isSelected={selectedAttendeeId === att.id}
                  onSelectObjection={onSelectObjection}
                  isStanding={standingAttendeeIds?.has(att.id) ?? false}
                  isFading={fadeOutAttendees}
                />
              ))}
            </div>
          </div>

          {/* Subtle mobile table divider */}
          <div className="mt-6 h-3 rounded-t-xl border-t border-slate-600/40 bg-gradient-to-b from-slate-800/70 to-slate-950 md:hidden" />
        </div>
      </div>
    </div>
  );
};
