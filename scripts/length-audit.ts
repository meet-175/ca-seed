/**
 * Decision option length integrity audit.
 * Run: npm run check:length   (or npx tsx scripts/length-audit.ts)
 *
 * Scans every case file under:
 *   - src/data/final/
 *   - src/data/inter/
 *   - src/data/corp/
 *   - src/data/fieldwork/
 *
 * Flags any decision where:
 *   1. correct.length > 1.15 * avg(incorrect.length), OR
 *   2. correct.length is the maximum AND correct.length > 1.20 * median(incorrect.length)
 *
 * Writes docs/longest-option-audit.md and exits non-zero if
 * flagged decisions exceed 35% of total decisions.
 */
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'fs';
import { join, relative } from 'path';

const GATE_MAX_RATIO = 0.35;
const SOFT_GATE_MAX_RATIO = 0.6;
const AVG_RATIO_THRESHOLD = 1.15;
const MEDIAN_RATIO_THRESHOLD = 1.2;

type SourceGroup = 'final' | 'inter' | 'corp' | 'fieldwork';

interface AuditedDecision {
  source: SourceGroup;
  file: string;
  caseId: string;
  decisionId: string;
  correctOptionId: string;
  correctLen: number;
  avgIncorrectLen: number;
  medianIncorrectLen: number;
  avgRatio: number;
  medianRatio: number;
  isMax: boolean;
  flagged: boolean;
  triggers: string[];
}

function walkTsFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkTsFiles(full, out);
    } else if (entry.endsWith('.ts') && !entry.endsWith('.d.ts')) {
      out.push(full);
    }
  }
  return out;
}

function optionText(opt: Record<string, unknown>): string {
  if (typeof opt.label === 'string') return opt.label;
  if (typeof opt.text === 'string') return opt.text;
  if (typeof opt.title === 'string') return opt.title;
  return '';
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function evaluateDecision(params: {
  source: SourceGroup;
  file: string;
  caseId: string;
  decisionId: string;
  correctOptionId: string;
  correctLen: number;
  incorrectLens: number[];
}): AuditedDecision | null {
  const { source, file, caseId, decisionId, correctOptionId, correctLen, incorrectLens } = params;
  if (incorrectLens.length === 0) return null;

  const avgIncorrectLen =
    incorrectLens.reduce((sum, n) => sum + n, 0) / incorrectLens.length;
  const medianIncorrectLen = median(incorrectLens);
  const maxLen = Math.max(correctLen, ...incorrectLens);
  const isMax = correctLen === maxLen;

  const avgRatio = avgIncorrectLen > 0 ? correctLen / avgIncorrectLen : 0;
  const medianRatio = medianIncorrectLen > 0 ? correctLen / medianIncorrectLen : 0;

  const triggers: string[] = [];
  if (correctLen > AVG_RATIO_THRESHOLD * avgIncorrectLen) {
    triggers.push('>1.15x avg');
  }
  if (isMax && correctLen > MEDIAN_RATIO_THRESHOLD * medianIncorrectLen) {
    triggers.push('max & >1.20x median');
  }

  return {
    source,
    file,
    caseId,
    decisionId,
    correctOptionId,
    correctLen,
    avgIncorrectLen,
    medianIncorrectLen,
    avgRatio,
    medianRatio,
    isMax,
    flagged: triggers.length > 0,
    triggers,
  };
}

function collectCorpOptionArrays(
  node: unknown,
  contextId: string,
  pathHint: string,
  out: Array<{
    caseId: string;
    decisionId: string;
    correctOptionId: string;
    correctLen: number;
    incorrectLens: number[];
  }>,
  seen: WeakSet<object>
): void {
  if (!node || typeof node !== 'object') return;
  if (seen.has(node as object)) return;
  seen.add(node as object);

  if (Array.isArray(node)) {
    if (
      node.length >= 2 &&
      node.every(
        (item) =>
          item &&
          typeof item === 'object' &&
          typeof (item as Record<string, unknown>).isCorrect === 'boolean' &&
          optionText(item as Record<string, unknown>).length > 0
      )
    ) {
      const opts = node as Record<string, unknown>[];
      const correctOpts = opts.filter((o) => o.isCorrect === true);
      const incorrectOpts = opts.filter((o) => o.isCorrect === false);
      if (correctOpts.length === 1 && incorrectOpts.length >= 1) {
        const c = correctOpts[0];
        const optId =
          typeof c.id === 'string'
            ? c.id
            : typeof c.date === 'string'
              ? c.date
              : 'correct';
        out.push({
          caseId: contextId,
          decisionId: pathHint,
          correctOptionId: optId,
          correctLen: optionText(c).length,
          incorrectLens: incorrectOpts.map((o) => optionText(o).length),
        });
        return;
      }
    }

    node.forEach((item, idx) => {
      const rec = item && typeof item === 'object' ? (item as Record<string, unknown>) : null;
      const itemId =
        rec && typeof rec.id === 'string'
          ? rec.id
          : rec && typeof rec.code === 'string'
            ? rec.code
            : undefined;
      collectCorpOptionArrays(
        item,
        itemId && pathHint.split('.').length <= 2 ? itemId : contextId,
        `${pathHint}[${idx}]`,
        out,
        seen
      );
    });
    return;
  }

  const obj = node as Record<string, unknown>;
  const nextContext =
    typeof obj.id === 'string' && !pathHint.includes('quorumRule') && !pathHint.includes('options')
      ? obj.id
      : contextId;

  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object') {
      collectCorpOptionArrays(v, nextContext, pathHint ? `${pathHint}.${k}` : k, out, seen);
    }
  }
}

async function run() {
  const cwd = process.cwd();
  const sources: { group: SourceGroup; dir: string; skip: (rel: string) => boolean }[] = [
    {
      group: 'final',
      dir: join(cwd, 'src/data/final'),
      skip: (rel) => rel.endsWith('/index.ts') || rel.endsWith('/types.ts'),
    },
    {
      group: 'inter',
      dir: join(cwd, 'src/data/inter'),
      skip: (rel) => rel.endsWith('/index.ts') && !rel.includes('clause-checker-') && !rel.includes('gap-'),
    },
    {
      group: 'fieldwork',
      dir: join(cwd, 'src/data/fieldwork/cases'),
      skip: (rel) => rel.endsWith('/index.ts'),
    },
    {
      group: 'corp',
      dir: join(cwd, 'src/data/corp'),
      skip: (rel) =>
        /lawReferences|ledgerSeed|difficultyConfig|meetingCatalogue/.test(rel),
    },
  ];

  const results: AuditedDecision[] = [];
  const seenKeys = new Set<string>();
  const caseIdsByGroup: Record<SourceGroup, Set<string>> = {
    final: new Set(),
    inter: new Set(),
    corp: new Set(),
    fieldwork: new Set(),
  };

  for (const { group, dir, skip } of sources) {
    const files = walkTsFiles(dir).sort();
    for (const file of files) {
      const rel = relative(cwd, file).replace(/\\/g, '/');
      if (skip(rel)) continue;

      let mod: Record<string, unknown>;
      try {
        mod = (await import(file)) as Record<string, unknown>;
      } catch (err) {
        console.warn(`Warning: skipped ${rel} (${(err as Error).message})`);
        continue;
      }

      if (group === 'final' || group === 'inter') {
        for (const exported of Object.values(mod)) {
          if (!exported || typeof exported !== 'object') continue;
          const c = exported as Record<string, unknown>;
          if (typeof c.id !== 'string' || !Array.isArray(c.decisions)) continue;
          caseIdsByGroup[group].add(c.id);

          for (const rawDec of c.decisions) {
            if (!rawDec || typeof rawDec !== 'object') continue;
            const d = rawDec as Record<string, unknown>;
            if (!Array.isArray(d.options) || typeof d.correctOptionId !== 'string') continue;

            const decId = typeof d.id === 'string' ? d.id : 'decision';
            const dedupeKey = `${group}::${c.id}::${decId}`;
            if (seenKeys.has(dedupeKey)) continue;
            seenKeys.add(dedupeKey);

            const opts = d.options as Record<string, unknown>[];
            const correct = opts.find((o) => o.id === d.correctOptionId);
            if (!correct) continue;
            const incorrectLens = opts
              .filter((o) => o.id !== d.correctOptionId)
              .map((o) => optionText(o).length);

            const evaluated = evaluateDecision({
              source: group,
              file: rel,
              caseId: c.id,
              decisionId: decId,
              correctOptionId: d.correctOptionId,
              correctLen: optionText(correct).length,
              incorrectLens,
            });
            if (evaluated) results.push(evaluated);
          }
        }
      } else if (group === 'fieldwork') {
        for (const exported of Object.values(mod)) {
          if (!exported || typeof exported !== 'object') continue;
          const c = exported as Record<string, unknown>;
          if (typeof c.clientId !== 'string' || !Array.isArray(c.decisions)) continue;
          caseIdsByGroup[group].add(c.clientId);

          for (const rawDec of c.decisions) {
            if (!rawDec || typeof rawDec !== 'object') continue;
            const d = rawDec as Record<string, unknown>;
            if (!Array.isArray(d.options)) continue;
            const opts = d.options as Record<string, unknown>[];
            const correct = opts.find((o) => o.correct === true);
            if (!correct) continue;
            const decId = typeof d.id === 'string' ? d.id : 'decision';
            const dedupeKey = `${group}::${c.clientId}::${decId}`;
            if (seenKeys.has(dedupeKey)) continue;
            seenKeys.add(dedupeKey);

            const evaluated = evaluateDecision({
              source: group,
              file: rel,
              caseId: c.clientId,
              decisionId: decId,
              correctOptionId: typeof correct.id === 'string' ? correct.id : 'correct',
              correctLen: optionText(correct).length,
              incorrectLens: opts
                .filter((o) => o.correct !== true)
                .map((o) => optionText(o).length),
            });
            if (evaluated) results.push(evaluated);
          }
        }
      } else if (group === 'corp') {
        const extracted: Array<{
          caseId: string;
          decisionId: string;
          correctOptionId: string;
          correctLen: number;
          incorrectLens: number[];
        }> = [];
        const seenObjs = new WeakSet<object>();
        for (const [expName, expVal] of Object.entries(mod)) {
          collectCorpOptionArrays(expVal, expName, expName, extracted, seenObjs);
        }
        for (const item of extracted) {
          const dedupeKey = `${group}::${rel}::${item.caseId}::${item.decisionId}`;
          if (seenKeys.has(dedupeKey)) continue;
          seenKeys.add(dedupeKey);
          caseIdsByGroup[group].add(item.caseId);

          const evaluated = evaluateDecision({
            source: group,
            file: rel,
            caseId: item.caseId,
            decisionId: item.decisionId,
            correctOptionId: item.correctOptionId,
            correctLen: item.correctLen,
            incorrectLens: item.incorrectLens,
          });
          if (evaluated) results.push(evaluated);
        }
      }
    }
  }

  const total = results.length;
  const flagged = results.filter((r) => r.flagged);
  const flaggedPct = total > 0 ? flagged.length / total : 0;
  const passed = flaggedPct <= GATE_MAX_RATIO;
  const softPassed = flaggedPct <= SOFT_GATE_MAX_RATIO;

  const groups: SourceGroup[] = ['final', 'inter', 'corp', 'fieldwork'];
  const mdLines: string[] = [
    '# Longest-Option Length Integrity Audit',
    '',
    'Generated by `npm run check:length` (`scripts/length-audit.ts`). **Inventory only — no case content was modified.**',
    '',
    '## Flagging Rules',
    '',
    '- `correct.length > 1.15 × avg(incorrect.length)`, **OR**',
    '- `correct.length` is the maximum option length **AND** `correct.length > 1.20 × median(incorrect.length)`.',
    `- **Gate threshold:** flagged decisions must be \`<= ${GATE_MAX_RATIO * 100}%\` of total decisions.`,
    '',
    '## Summary',
    '',
    '| Metric | Value |',
    '| :--- | ---: |',
    `| Total decisions audited | ${total} |`,
    `| Flagged decisions | ${flagged.length} |`,
    `| Flagged percentage | ${(flaggedPct * 100).toFixed(1)}% |`,
    `| Soft target (<= 60%) | ${softPassed ? 'PASS' : 'WARN'} |`,
    `| Gate status (<= 35%) | ${passed ? 'PASS' : 'FAIL'} |`,
    '',
    '### Breakdown by Source Directory',
    '',
    '| Source | Cases Scanned | Total Decisions | Flagged | Flagged % |',
    '| :--- | ---: | ---: | ---: | ---: |',
  ];

  for (const g of groups) {
    const gRows = results.filter((r) => r.source === g);
    const gFlagged = gRows.filter((r) => r.flagged);
    const gPct = gRows.length > 0 ? ((gFlagged.length / gRows.length) * 100).toFixed(1) : '0.0';
    mdLines.push(
      `| \`src/data/${g}/\` | ${caseIdsByGroup[g].size} | ${gRows.length} | ${gFlagged.length} | ${gPct}% |`
    );
  }

  mdLines.push(
    '',
    `## Flagged Decisions (${flagged.length})`,
    '',
    '| Source | Case ID | Decision | Option ID | Correct Len | Avg Incorrect Len | Ratio (Correct/Avg) | Median Incorrect Len | Trigger |',
    '| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |'
  );

  const sortedFlagged = [...flagged].sort((a, b) => b.avgRatio - a.avgRatio);
  for (const r of sortedFlagged) {
    mdLines.push(
      `| ${r.source} | \`${r.caseId}\` | \`${r.decisionId}\` | \`${r.correctOptionId}\` | ${r.correctLen} | ${r.avgIncorrectLen.toFixed(1)} | ${r.avgRatio.toFixed(2)}x | ${r.medianIncorrectLen.toFixed(1)} | ${r.triggers.join(', ')} |`
    );
  }

  mkdirSync(join(cwd, 'docs'), { recursive: true });
  writeFileSync(join(cwd, 'docs/longest-option-audit.md'), mdLines.join('\n') + '\n', 'utf8');

  console.log(`Length audit complete -> docs/longest-option-audit.md`);
  console.log(`Total decisions: ${total}`);
  console.log(`Flagged decisions: ${flagged.length} (${(flaggedPct * 100).toFixed(1)}%)`);
  for (const g of groups) {
    const gRows = results.filter((r) => r.source === g);
    const gFlagged = gRows.filter((r) => r.flagged);
    const gPct = gRows.length > 0 ? ((gFlagged.length / gRows.length) * 100).toFixed(1) : '0.0';
    console.log(`  ${g.padEnd(10)} ${String(gFlagged.length).padStart(4)}/${String(gRows.length).padEnd(4)} (${gPct}%)`);
  }
  console.log(`Soft target (<= 60%): ${softPassed ? 'PASS' : 'WARN'}`);
  console.log(`Gate (<= 35%): ${passed ? 'PASS' : 'FAIL'}`);

  if (!passed) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
