# Content Check Failure Report

Generated from `npm run check:content -- --enforce` (`scripts/check-content.ts`).

## Summary

- **Player-visible `VERIFY` notes:** **5,575** across `src/data/**` (inventory counter — `--enforce` fails whenever `verify > 0 || stale.length > 0`).
- **Stale phrase matches (`/Sole Liability/i`):** **8** hits across 4 files.

## Exact `/Sole Liability/i` Hits (8 Total)

| File : Line | Triage Status | Summary |
| :--- | :--- | :--- |
| `src/data/final/kaveri-group.ts:749` | Legitimate distractor | Incorrect option claiming Indian law already imposes undivided sole liability on the Principal Auditor. |
| `src/data/final/kaveri-group.ts:920` | Legitimate explanation | Mentor note explaining Partner B misstates the *proposed* NFRA/ISA 600 revision (sole liability) as extant law. |
| `src/data/final/sa620-expert-clash.ts:702` | Legitimate distractor | Incorrect option proposing to state the expert assumes sole liability in the opinion paragraph. |
| `src/data/final/group-consolidation-puppet-master.ts:608` | Legitimate contrast | Correct answer stating extant SA 600 divides responsibility *rather than* imposing sole liability. |
| `src/data/final/sa600-puppet-master.ts:97` | Legitimate explanation | Case brief flagging flawed draft reporting claiming sole liability. |
| `src/data/final/sa600-puppet-master.ts:356` | Legitimate explanation | Explicitly states extant SA 600 does NOT automatically carry undivided sole liability. |
| `src/data/final/sa600-puppet-master.ts:618` | Legitimate explanation | Contrasts proposed sole responsibility vs extant SA 600 division of responsibility. |
| `src/data/caGamesCatalog.ts:1102` | Catalogue topic tag | Summary string listing SA 620 "& Sole Liability" as a tested concept. |

## Top Folders by `VERIFY` Count

| Folder | VERIFY Count |
| :--- | ---: |
| `src/data/corp/modules` | 193 |
| `src/data/inter/ent-trust` | 159 |
| `src/data/inter/ent-ngo` | 147 |
| `src/data/inter/ent-firm` | 143 |
| `src/data/inter/ent-llp` | 142 |
| `src/data/inter/ent-coop` | 137 |
| `src/data/inter/ent-school` | 116 |
| `src/data/inter/ent-bank` | 115 |

## Recommended Decision

1. **Keep `--enforce` active** — do not disable it globally.
2. **Stale regex:** Narrow `STALE` in `scripts/check-content.ts` (or document an explicit allowlist in `docs/quarantine.md`) because all 8 `/Sole Liability/i` matches intentionally teach/contrast the concept or are distractors, not stale law assertions.
3. **`VERIFY` inventory:** Keep `VERIFY` explicitly surfaced in the UI (`⚑ Verify against current MCA/ICAI`) rather than silently stripping markers; consider tracking `verify > 0` as a separate inventory check from `stale > 0` in CI.
