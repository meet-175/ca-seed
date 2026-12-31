import type { DocKind, FlagKind, FwDoc, FwField, FwFlag } from './types';

export function bad(kind: FlagKind, why: string, ref: string): FwFlag {
  return { kind, why, ref };
}

export function f(
  id: string,
  label: string,
  value: string,
  flag?: FwFlag,
  note?: string
): FwField {
  return {
    id,
    label,
    value,
    ...(note ? { note } : {}),
    ...(flag ? { flag } : {}),
  };
}

export function ok(
  id: string,
  label: string,
  value: string,
  note?: string
): FwField {
  return f(id, label, value, undefined, note);
}

export function doc(
  id: string,
  title: string,
  kind: DocKind,
  source: string,
  fields: FwField[],
  extra?: Partial<Pick<FwDoc, 'refNo' | 'date' | 'summary' | 'opensFree'>>
): FwDoc {
  return {
    id,
    title,
    kind,
    source,
    fields,
    ...extra,
  };
}
