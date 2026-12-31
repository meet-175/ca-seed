import {
  AUDIT_CHARACTERS,
  CLIENT_ARCHETYPE_IDS,
  FIRM_TEAM_IDS,
} from '../data/characters';
import { CharacterId } from '../types/audit';
import { DeskGameState } from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface DeskTeamViewProps {
  state: DeskGameState;
  onReturnToDesk: () => void;
}

function getLiveCharacterStance(id: CharacterId, state: DeskGameState): string {
  if (id === 'meera-eqcr') {
    if (state.reviewerTrust >= 85) {
      return `Trust ${state.reviewerTrust}/100 — “Your working papers are crisp and well-corroborated. Keep this rigor through Reporting.”`;
    }
    if (state.reviewerTrust < 55) {
      return `Trust ${state.reviewerTrust}/100 — “Repeated shortcuts have lowered my confidence. Expect stricter red-pen scrutiny.”`;
    }
    return `Trust ${state.reviewerTrust}/100 — “Clean first-attempt sign-offs earn +1 bonus Time Token.”`;
  }
  if (id === 'ravi-partner') {
    return `Partner Pressure ${state.partnerPressure}/100 — ${
      state.partnerGoingConcernHandled === 'resisted' ||
      state.sa570.partnerPressureResisted === 'resisted'
        ? '“You held your ground on SA compliance under deadline pressure. Respect.”'
        : '“The AGM deadline is closing fast — watch for urgent memos in WP-02 & WP-E5.”'
    }`;
  }
  if (id === 'arjun-manager') {
    return `Fieldwork Lead — “${state.timeTokens} Time Tokens left. Ask me for a WP step guide whenever you need a walkthrough (−1 Token).”`;
  }
  if (id === 'corporate-cfo' || id === 'promoter-md') {
    if (state.clientMood >= 75) {
      return `Client Mood ${state.clientMood}/100 — Cooperative: Your professional, SA-cited queries are earning prompt document turnaround.`;
    }
    if (state.clientMood < 45) {
      return `Client Mood ${state.clientMood}/100 — Stonewalling: Curt queries annoyed management — they are pushing back and escalating to Engagement Partner Ravi Sharma.`;
    }
    return `Client Mood ${state.clientMood}/100 — Cautious: Maintain firm, polite SA citations in the Query Bar.`;
  }
  return state.consequences.sa210ScopeLimitAccepted ||
    state.consequences.sa450UncorrectedAboveMateriality
    ? 'Boardroom Alert — Unresolved scope limits or material misstatements will clash with Chairman Mehta in WP-R1.'
    : 'Board Governance — Expecting a 100% Accuracy Certificate in WP-R1; be ready to defend SA 200 & SA 700.';
}

export function DeskTeamView({ state, onReturnToDesk }: DeskTeamViewProps) {
  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-mono text-slate-500 mb-1">
            Kaveri Spinning & Weaves Engagement · Day {state.auditDay} · Dynamic Character Reactions Active
          </p>
          <h1 className="font-editorial text-3xl font-semibold text-[#0F172A]">
            Audit Practice Team & Client Stakeholders
          </h1>
        </div>
        <button
          type="button"
          onClick={onReturnToDesk}
          className="px-4 py-2 text-sm font-medium text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          Return to Audit Desk
        </button>
      </div>

      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
          Your Audit Firm Team
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {FIRM_TEAM_IDS.map((id) => {
            const c = AUDIT_CHARACTERS[id];
            return (
              <article
                key={c.id}
                className="bg-white border border-slate-200 rounded-lg p-5 space-y-3"
              >
                <div className="flex items-center gap-3.5">
                  <CharacterAvatar characterId={c.id} displayName={c.name} size="md" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">{c.name}</h3>
                    <p className="text-xs text-[#0F2942] font-medium">{c.title}</p>
                  </div>
                </div>
                <p className="text-xs font-mono text-slate-500">{c.signatureTrait}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{c.bio}</p>
                <div className="pt-2 border-t border-slate-100 text-xs text-[#0F766E] font-medium leading-snug">
                  {getLiveCharacterStance(id, state)}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pt-8 border-t border-slate-200 space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
          Client Counterparts & Governance
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {CLIENT_ARCHETYPE_IDS.map((id) => {
            const c = AUDIT_CHARACTERS[id];
            return (
              <article
                key={c.id}
                className="bg-white border border-slate-200 rounded-lg p-5 space-y-3"
              >
                <div className="flex items-center gap-3.5">
                  <CharacterAvatar characterId={c.id} displayName={c.name} size="md" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">{c.name}</h3>
                    <p className="text-xs text-[#0F2942] font-medium">{c.title}</p>
                  </div>
                </div>
                <p className="text-xs font-mono text-[#B45309]">{c.signatureTrait}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{c.bio}</p>
                <div className="pt-2 border-t border-slate-100 text-xs text-[#0F2942] font-medium leading-snug">
                  {getLiveCharacterStance(id, state)}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
