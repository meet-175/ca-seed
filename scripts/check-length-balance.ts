/**
 * Shortest-is-correct option length balance audit.
 * Run: npx tsx scripts/check-length-balance.ts
 *
 * For every decision across src/data/{final,inter,corp,fieldwork}/:
 *   - Computes correct.length, min(incorrect.length), max(incorrect.length), median(incorrect.length)
 *   - Counts "near-shortest" decisions where:
 *       correct.length <= 1.15 * min(incorrect.length)
 *   - Also reports strictly shorter than all distractors (correct.length < min(incorrect.length))
 *
 * Threshold note: if a repaired bucket has > 40% near-shortest decisions,
 * flag it for a balance pass targeting <= 25%.
 */
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'fs';
import { join, relative } from 'path';

const NEAR_SHORTEST_RATIO = 1.15;
const WARN_THRESHOLD = 0.4;
const TARGET_THRESHOLD = 0.25;

type SourceGroup = 'fieldwork' | 'corp' | 'inter' | 'final';

interface BalanceRow {
  source: SourceGroup;
  file: string;
  caseId: string;
  decisionId: string;
  correctOptionId: string;
  correctLen: number;
  minIncorrectLen: number;
  maxIncorrectLen: number;
  medianIncorrectLen: number;
  ratioToMin: number;
  ratioToMedian: number;
  strictlyShortest: boolean;
  nearShortest: boolean;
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

function evaluateBalance(params: {
  source: SourceGroup;
  file: string;
  caseId: string;
  decisionId: string;
  correctOptionId: string;
  correctLen: number;
  incorrectLens: number[];
}): BalanceRow | null {
  const { source, file, caseId, decisionId, correctOptionId, correctLen, incorrectLens } = params;
  if (incorrectLens.length === 0) return null;

  const minIncorrectLen = Math.min(...incorrectLens);
  const maxIncorrectLen = Math.max(...incorrectLens);
  const medianIncorrectLen = median(incorrectLens);
  const ratioToMin = minIncorrectLen > 0 ? correctLen / minIncorrectLen : 0;
  const ratioToMedian = medianIncorrectLen > 0 ? correctLen / medianIncorrectLen : 0;

  return {
    source,
    file,
    caseId,
    decisionId,
    correctOptionId,
    correctLen,
    minIncorrectLen,
    maxIncorrectLen,
    medianIncorrectLen,
    ratioToMin,
    ratioToMedian,
    strictlyShortest: correctLen < minIncorrectLen,
    nearShortest: correctLen <= NEAR_SHORTEST_RATIO * minIncorrectLen,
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
    {
      group: 'inter',
      dir: join(cwd, 'src/data/inter'),
      skip: (rel) =>
        rel.endsWith('/index.ts') && !rel.includes('clause-checker-') && !rel.includes('gap-'),
    },
    {
      group: 'final',
      dir: join(cwd, 'src/data/final'),
      skip: (rel) => rel.endsWith('/index.ts') || rel.endsWith('/types.ts'),
    },
  ];

  const rows: BalanceRow[] = [];
  const seenKeys = new Set<string>();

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
            const evaluated = evaluateBalance({
              source: group,
              file: rel,
              caseId: c.id,
              decisionId: decId,
              correctOptionId: d.correctOptionId,
              correctLen: optionText(correct).length,
              incorrectLens: opts
                .filter((o) => o.id !== d.correctOptionId)
                .map((o) => optionText(o).length),
            });
            if (evaluated) rows.push(evaluated);
          }
        }
      } else if (group === 'fieldwork') {
        for (const exported of Object.values(mod)) {
          if (!exported || typeof exported !== 'object') continue;
          const c = exported as Record<string, unknown>;
          if (typeof c.clientId !== 'string' || !Array.isArray(c.decisions)) continue;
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

            const evaluated = evaluateBalance({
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
            if (evaluated) rows.push(evaluated);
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

          const evaluated = evaluateBalance({
            source: group,
            file: rel,
            caseId: item.caseId,
            decisionId: item.decisionId,
            correctOptionId: item.correctOptionId,
            correctLen: item.correctLen,
            incorrectLens: item.incorrectLens,
          });
          if (evaluated) rows.push(evaluated);
        }
      }
    }
  }

  const groups: SourceGroup[] = ['fieldwork', 'corp', 'inter', 'final'];
  console.log('=== Shortest-Is-Correct Length Balance Audit ===');
  console.log(`Near-shortest rule: correct.length <= ${NEAR_SHORTEST_RATIO.toFixed(2)} * min(incorrect.length)`);
  console.log(`Balance warning threshold: > ${(WARN_THRESHOLD * 100).toFixed(0)}% (target <= ${(TARGET_THRESHOLD * 100).toFixed(0)}%)`);
  console.log('');

  const md: string[] = [
    '# Shortest-Is-Correct Length Balance Audit',
    '',
    'Generated by `npx tsx scripts/check-length-balance.ts`.',
    '',
    `- **Near-shortest rule:** \`correct.length <= ${NEAR_SHORTEST_RATIO.toFixed(2)} × min(incorrect.length)\``,
    `- **Strictly shortest rule:** \`correct.length < min(incorrect.length)\``,
    `- **Trigger threshold:** \`> ${WARN_THRESHOLD * 100}%\` near-shortest triggers a balance pass targeting \`<= ${TARGET_THRESHOLD * 100}%\``,
    '',
    '## Bucket Summary',
    '',
    '| Bucket | Total | Near-Shortest | Near-Shortest % | Strictly Shortest | Strictly Shortest % | Avg Ratio (vs Median Inc) | Status |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |',
  ];

  for (const g of groups) {
    const gRows = rows.filter((r) => r.source === g);
    const ns = gRows.filter((r) => r.nearShortest).length;
    const ss = gRows.filter((r) => r.strictlyShortest).length;
    const nsPct = gRows.length > 0 ? ns / gRows.length : 0;
    const ssPct = gRows.length > 0 ? ss / gRows.length : 0;
    const avgMedRatio =
      gRows.length > 0
        ? gRows.reduce((s, r) => s + r.ratioToMedian, 0) / gRows.length
        : 0;
    const status =
      nsPct > WARN_THRESHOLD
        ? 'NEEDS BALANCE (>40%)'
        : nsPct > TARGET_THRESHOLD
          ? 'OK (25-40%)'
          : 'BALANCED (<=25%)';
    console.log(
      `  ${g.padEnd(10)} total=${String(gRows.length).padStart(4)}  nearShortest=${String(ns).padStart(4)} (${(nsPct * 100).toFixed(1)}%)  strictlyShortest=${String(ss).padStart(4)} (${(ssPct * 100).toFixed(1)}%)  avgVsMedian=${avgMedRatio.toFixed(2)}x  [${status}]`
    );
    md.push(
      `| \`${g}\` | ${gRows.length} | ${ns} | ${(nsPct * 100).toFixed(1)}% | ${ss} | ${(ssPct * 100).toFixed(1)}% | ${avgMedRatio.toFixed(2)}x | ${status} |`
    );
  }

  const totalNs = rows.filter((r) => r.nearShortest).length;
  const totalSs = rows.filter((r) => r.strictlyShortest).length;
  const totalNsPct = rows.length > 0 ? (totalNs / rows.length) * 100 : 0;
  const totalSsPct = rows.length > 0 ? (totalSs / rows.length) * 100 : 0;
  console.log(
    `  ${'TOTAL'.padEnd(10)} total=${String(rows.length).padStart(4)}  nearShortest=${String(totalNs).padStart(4)} (${totalNsPct.toFixed(1)}%)  strictlyShortest=${String(totalSs).padStart(4)} (${totalSsPct.toFixed(1)}%)`
  );
  md.push(
    `| **TOTAL** | **${rows.length}** | **${totalNs}** | **${totalNsPct.toFixed(1)}%** | **${totalSs}** | **${totalSsPct.toFixed(1)}%** | — | — |`
  );

  for (const g of ['fieldwork', 'corp'] as SourceGroup[]) {
    const flagged = rows
      .filter((r) => r.source === g && r.nearShortest)
      .sort((a, b) => a.ratioToMin - b.ratioToMin);
    md.push('', `## Near-Shortest Decisions in \`${g}\` (${flagged.length})`, '');
    if (flagged.length === 0) {
      md.push('None.');
      continue;
    }
    md.push(
      '| File | Case ID | Decision | Correct | Min Inc | Median Inc | Max Inc | Correct/Min | Strictly Shortest |'
    );
    md.push('| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | :---: |');
    for (const r of flagged.slice(0, 60)) {
      md.push(
        `| \`${r.file}\` | \`${r.caseId}\` | \`${r.decisionId}\` | ${r.correctLen} | ${r.minIncorrectLen} | ${r.medianIncorrectLen.toFixed(1)} | ${r.maxIncorrectLen} | ${r.ratioToMin.toFixed(2)}x | ${r.strictlyShortest ? 'yes' : 'no'} |`
      );
    }
    if (flagged.length > 60) {
      md.push(`| ... | *${flagged.length - 60} additional rows omitted* | | | | | | | |`);
    }
  }

  mkdirSync(join(cwd, 'docs'), { recursive: true });
  writeFileSync(join(cwd, 'docs/length-balance-audit.md'), md.join('\n') + '\n', 'utf8');
  console.log('\nReport written -> docs/length-balance-audit.md');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
