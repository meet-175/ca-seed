import React from 'react';
import {
  Silhouette,
  type SilhouetteTone,
  type SilhouetteVariant,
} from './Silhouette';

export type MeetingLayoutMode = 'boardroom' | 'agm' | 'video';

export interface MeetingParticipant {
  id: string;
  name: string;
  role: string;
  variant?: SilhouetteVariant;
  tone?: SilhouetteTone;
  /** Optional explicit seat row for AGM layout ('dais' renders at the front stage). */
  agmSection?: 'dais' | 'floor';
  /** Optional row index for AGM floor seating (e.g., 1, 2). */
  agmRow?: number;
  /** Optional short speech text shown if activeSpeakerLine is omitted. */
  statement?: string;
}

export interface MeetingRoomProps {
  layout: MeetingLayoutMode;
  participants: MeetingParticipant[];
  activeSpeakerId?: string | null;
  /** Speech bubble text for the active speaker (falls back to participant.statement). */
  speechText?: string | null;
  /** Optional room heading (e.g., "Audit Committee Meeting · Boardroom A"). */
  roomTitle?: string;
  /** Optional quiet subtitle/agenda note rendered without pill enclosures. */
  roomSubtitle?: string;
  /** Optional interactive callback when a seat is clicked. */
  onSelectParticipant?: (participantId: string) => void;
  className?: string;
}

interface SeatCardProps {
  participant: MeetingParticipant;
  isSpeaking: boolean;
  hasActiveSpeaker: boolean;
  bubbleText?: string | null;
  compact?: boolean;
  bubblePlacement?: 'top' | 'bottom';
  onSelect?: (id: string) => void;
}

const SeatCard: React.FC<SeatCardProps> = ({
  participant,
  isSpeaking,
  hasActiveSpeaker,
  bubbleText,
  compact = false,
  bubblePlacement = 'top',
  onSelect,
}) => {
  const isDimmed = hasActiveSpeaker && !isSpeaking;
  const displaySpeech = isSpeaking ? bubbleText || participant.statement : null;

  const speechBubbleNode = displaySpeech ? (
    <div
      role="status"
      aria-live="polite"
      className={`relative z-20 w-full max-w-[260px] rounded-xl border border-[#0F2942] bg-white px-3.5 py-2.5 text-left shadow-md ${
        bubblePlacement === 'top' ? 'mb-2.5' : 'mt-2.5'
      }`}
    >
      <p className="text-[11px] font-mono font-semibold text-[#0F766E] mb-0.5">
        Speaking · {participant.name}
      </p>
      <p className="text-xs text-[#0F172A] leading-relaxed">{displaySpeech}</p>
      <span
        aria-hidden="true"
        className={`absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white border-[#0F2942] ${
          bubblePlacement === 'top'
            ? '-bottom-[6px] border-r border-b'
            : '-top-[6px] border-l border-t'
        }`}
      />
    </div>
  ) : null;

  const innerContent = (
    <div
      className={`flex flex-col items-center text-center transition-all duration-200 ${
        compact ? 'px-2.5 py-2.5' : 'px-3 py-3'
      } rounded-xl border ${
        isSpeaking
          ? 'bg-white border-[#0F2942] shadow-sm opacity-100'
          : isDimmed
            ? 'bg-slate-50/80 border-slate-200 opacity-50 hover:opacity-80'
            : 'bg-white border-slate-200 opacity-100'
      } w-full`}
    >
      <Silhouette
        variant={participant.variant ?? 'default'}
        tone={participant.tone ?? 'navy'}
        size={compact ? 'sm' : 'md'}
        isSpeaking={isSpeaking}
        dimmed={isDimmed}
      />
      <div className="mt-2 min-w-0 w-full space-y-0.5">
        <p
          className={`text-xs sm:text-sm font-semibold truncate ${
            isSpeaking ? 'text-[#0F2942]' : 'text-slate-700'
          }`}
          title={participant.name}
        >
          {participant.name}
        </p>
        <p
          className="text-[11px] font-mono text-slate-500 truncate"
          title={participant.role}
        >
          {participant.role}
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full min-w-0">
      {bubblePlacement === 'top' && speechBubbleNode}
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(participant.id)}
          aria-pressed={isSpeaking}
          aria-current={isSpeaking ? 'true' : undefined}
          className="w-full min-h-[44px] text-left rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]"
        >
          {innerContent}
        </button>
      ) : (
        innerContent
      )}
      {bubblePlacement === 'bottom' && speechBubbleNode}
    </div>
  );
};

export const MeetingRoom: React.FC<MeetingRoomProps> = ({
  layout,
  participants,
  activeSpeakerId,
  speechText,
  roomTitle,
  roomSubtitle,
  onSelectParticipant,
  className = '',
}) => {
  const hasActiveSpeaker = Boolean(activeSpeakerId);
  const activeParticipant = participants.find((p) => p.id === activeSpeakerId);

  if (participants.length === 0) {
    return (
      <section
        aria-label={roomTitle ?? 'Meeting Room'}
        className={`rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-center text-sm text-slate-500 ${className}`}
      >
        No participants assigned to this room yet.
      </section>
    );
  }

  return (
    <section
      aria-label={roomTitle ?? 'Meeting Room'}
      className={`rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6 space-y-5 ${className}`}
    >
      {(roomTitle || roomSubtitle) && (
        <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-slate-200 pb-3">
          {roomTitle && (
            <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
              {roomTitle}
            </h3>
          )}
          {roomSubtitle && (
            <p className="text-xs font-mono text-slate-500">{roomSubtitle}</p>
          )}
        </header>
      )}

      {/* BOARDROOM TABLE LAYOUT */}
      {layout === 'boardroom' && (() => {
        const headSeat = participants[0];
        const footSeat = participants.length >= 4 ? participants[participants.length - 1] : null;
        const sideSeats = participants.slice(1, footSeat ? -1 : undefined);
        const splitIdx = Math.ceil(sideSeats.length / 2);
        const topEdge = sideSeats.slice(0, splitIdx);
        const bottomEdge = sideSeats.slice(splitIdx);

        return (
          <div className="space-y-4">
            {/* Mobile compact stacked boardroom view (< md) */}
            <div className="grid grid-cols-2 gap-3 md:hidden">
              {participants.map((p) => (
                <SeatCard
                  key={p.id}
                  participant={p}
                  isSpeaking={p.id === activeSpeakerId}
                  hasActiveSpeaker={hasActiveSpeaker}
                  bubbleText={speechText}
                  compact
                  onSelect={onSelectParticipant}
                />
              ))}
            </div>

            {/* Desktop spatial boardroom table (>= md) */}
            <div className="hidden md:flex flex-col items-center gap-4 py-2">
              {topEdge.length > 0 && (
                <div className="w-full max-w-3xl">
                  <div
                    className={`grid gap-4 justify-items-center ${
                      topEdge.length === 1
                        ? 'grid-cols-1 max-w-[200px] mx-auto'
                        : topEdge.length === 2
                          ? 'grid-cols-2 max-w-md mx-auto'
                          : 'grid-cols-3'
                    }`}
                  >
                    {topEdge.map((p) => (
                      <SeatCard
                        key={p.id}
                        participant={p}
                        isSpeaking={p.id === activeSpeakerId}
                        hasActiveSpeaker={hasActiveSpeaker}
                        bubbleText={speechText}
                        bubblePlacement="top"
                        onSelect={onSelectParticipant}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="w-full flex items-center justify-center gap-4 lg:gap-6">
                {/* Chair / Head of Table */}
                <div className="w-40 lg:w-44 shrink-0">
                  <SeatCard
                    participant={headSeat}
                    isSpeaking={headSeat.id === activeSpeakerId}
                    hasActiveSpeaker={hasActiveSpeaker}
                    bubbleText={speechText}
                    bubblePlacement="top"
                    onSelect={onSelectParticipant}
                  />
                </div>

                {/* Central Boardroom Table Surface */}
                <div
                  aria-hidden="true"
                  className="flex-1 max-w-xl min-h-[112px] rounded-full bg-gradient-to-b from-[#0F2942] to-[#163654] border-4 border-slate-300 shadow-inner flex flex-col items-center justify-center px-6 py-4 text-center"
                >
                  <span className="text-[11px] font-mono tracking-wider text-slate-300">
                    BOARDROOM TABLE
                  </span>
                  {activeParticipant ? (
                    <span className="text-xs font-medium text-white mt-1 truncate max-w-full">
                      Floor: {activeParticipant.name}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-300/80 mt-1">
                      {participants.length} seats seated
                    </span>
                  )}
                </div>

                {/* Foot of Table */}
                {footSeat && (
                  <div className="w-40 lg:w-44 shrink-0">
                    <SeatCard
                      participant={footSeat}
                      isSpeaking={footSeat.id === activeSpeakerId}
                      hasActiveSpeaker={hasActiveSpeaker}
                      bubbleText={speechText}
                      bubblePlacement="top"
                      onSelect={onSelectParticipant}
                    />
                  </div>
                )}
              </div>

              {bottomEdge.length > 0 && (
                <div className="w-full max-w-3xl">
                  <div
                    className={`grid gap-4 justify-items-center ${
                      bottomEdge.length === 1
                        ? 'grid-cols-1 max-w-[200px] mx-auto'
                        : bottomEdge.length === 2
                          ? 'grid-cols-2 max-w-md mx-auto'
                          : 'grid-cols-3'
                    }`}
                  >
                    {bottomEdge.map((p) => (
                      <SeatCard
                        key={p.id}
                        participant={p}
                        isSpeaking={p.id === activeSpeakerId}
                        hasActiveSpeaker={hasActiveSpeaker}
                        bubbleText={speechText}
                        bubblePlacement="bottom"
                        onSelect={onSelectParticipant}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* AGM HALL WITH DAIS & ROWS */}
      {layout === 'agm' && (() => {
        const daisSeats = participants.filter((p) => p.agmSection === 'dais');
        const floorSeats = participants.filter((p) => p.agmSection !== 'dais');
        const resolvedDais =
          daisSeats.length > 0 ? daisSeats : participants.slice(0, Math.min(3, participants.length));
        const resolvedFloor =
          daisSeats.length > 0 ? floorSeats : participants.slice(resolvedDais.length);

        const floorRows: MeetingParticipant[][] = [];
        if (resolvedFloor.length > 0) {
          const hasExplicitRows = resolvedFloor.some((p) => typeof p.agmRow === 'number');
          if (hasExplicitRows) {
            const grouped = new Map<number, MeetingParticipant[]>();
            resolvedFloor.forEach((p) => {
              const r = p.agmRow ?? 1;
              const list = grouped.get(r) ?? [];
              list.push(p);
              grouped.set(r, list);
            });
            Array.from(grouped.keys())
              .sort((a, b) => a - b)
              .forEach((k) => {
                floorRows.push(grouped.get(k)!);
              });
          } else {
            for (let i = 0; i < resolvedFloor.length; i += 4) {
              floorRows.push(resolvedFloor.slice(i, i + 4));
            }
          }
        }

        return (
          <div className="space-y-6">
            {/* AGM Dais / Podium */}
            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-100 pb-2">
                <span>HEAD DAIS / PODIUM</span>
                <span>{resolvedDais.length} seated on dais</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 justify-items-center">
                {resolvedDais.map((p) => (
                  <SeatCard
                    key={p.id}
                    participant={p}
                    isSpeaking={p.id === activeSpeakerId}
                    hasActiveSpeaker={hasActiveSpeaker}
                    bubbleText={speechText}
                    compact
                    onSelect={onSelectParticipant}
                  />
                ))}
              </div>
            </div>

            {/* AGM Gallery Rows */}
            {floorRows.length > 0 && (
              <div className="space-y-4">
                {floorRows.map((rowSeats, idx) => (
                  <div
                    key={idx}
                    className="space-y-2 border-t border-slate-200 pt-3"
                  >
                    <p className="text-[11px] font-mono text-slate-500">
                      AGM Hall · Row {idx + 1}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {rowSeats.map((p) => (
                        <SeatCard
                          key={p.id}
                          participant={p}
                          isSpeaking={p.id === activeSpeakerId}
                          hasActiveSpeaker={hasActiveSpeaker}
                          bubbleText={speechText}
                          compact
                          onSelect={onSelectParticipant}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* VIDEO-CALL GRID */}
      {layout === 'video' && (
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 sm:p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2.5">
            <span>Video Conference · {participants.length} participants</span>
            <span>
              {activeParticipant
                ? `Active Mic: ${activeParticipant.name}`
                : 'All mics muted'}
            </span>
          </div>

          <div
            className={`grid gap-3 ${
              participants.length <= 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : participants.length <= 4
                  ? 'grid-cols-2'
                  : 'grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {participants.map((p) => {
              const isSpeaking = p.id === activeSpeakerId;
              const isDimmed = hasActiveSpeaker && !isSpeaking;
              const displaySpeech = isSpeaking ? speechText || p.statement : null;

              const tileBody = (
                <div
                  className={`relative rounded-xl border p-3.5 sm:p-4 flex flex-col justify-between min-h-[168px] transition-all duration-200 ${
                    isSpeaking
                      ? 'bg-slate-800 border-teal-400 ring-1 ring-teal-400 opacity-100'
                      : isDimmed
                        ? 'bg-slate-950 border-slate-800 opacity-45 hover:opacity-75'
                        : 'bg-slate-950 border-slate-800 opacity-100'
                  }`}
                >
                  {displaySpeech && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="relative mb-3 rounded-lg bg-white text-[#0F172A] px-3 py-2 text-xs leading-relaxed shadow-sm"
                    >
                      {displaySpeech}
                      <span
                        aria-hidden="true"
                        className="absolute left-6 -bottom-1 w-2 h-2 rotate-45 bg-white"
                      />
                    </div>
                  )}

                  <div className="flex flex-col items-center justify-center flex-1 py-1">
                    <Silhouette
                      variant={p.variant ?? 'default'}
                      tone={p.tone ?? 'teal'}
                      size="md"
                      isSpeaking={isSpeaking}
                      dimmed={isDimmed}
                    />
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-800 flex items-baseline justify-between gap-2 text-left">
                    <span className="text-xs sm:text-sm font-semibold text-white truncate">
                      {p.name}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 truncate shrink-0 max-w-[50%]">
                      {p.role}
                    </span>
                  </div>
                </div>
              );

              return onSelectParticipant ? (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectParticipant(p.id)}
                  aria-pressed={isSpeaking}
                  aria-current={isSpeaking ? 'true' : undefined}
                  className="text-left rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  {tileBody}
                </button>
              ) : (
                <div key={p.id}>{tileBody}</div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default MeetingRoom;
