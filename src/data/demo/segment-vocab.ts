/*
 * The rule-builder vocabulary. Field and operator labels are interface copy,
 * not demo facts, so they live here rather than in segments.json — the segment
 * records store ids and the builder resolves them.
 */
import { type SegmentRule } from './types';

export interface SegmentField {
  id: string;
  label: string;
  kind: 'money' | 'count' | 'days' | 'text';
}

export const SEGMENT_FIELDS: SegmentField[] = [
  { id: 'spend', label: 'Lifetime spend', kind: 'money' },
  { id: 'orders', label: 'Orders placed', kind: 'count' },
  { id: 'lastOrder', label: 'Last order', kind: 'days' },
  { id: 'joined', label: 'Signed up', kind: 'days' },
  { id: 'country', label: 'Country', kind: 'text' },
  { id: 'marketing', label: 'Marketing consent', kind: 'text' },
  { id: 'segment', label: 'Segment', kind: 'text' },
];

export const SEGMENT_OPS: { id: string; label: string }[] = [
  { id: 'gt', label: 'is over' },
  { id: 'lt', label: 'is under' },
  { id: 'gte', label: 'is at least' },
  { id: 'eq', label: 'is exactly' },
  { id: 'ne', label: 'is not' },
  { id: 'within', label: 'is within' },
];

export function segmentField(id: string): SegmentField | undefined {
  return SEGMENT_FIELDS.find((f) => f.id === id);
}

export function fieldLabel(id: string): string {
  return segmentField(id)?.label ?? id;
}

export function opLabel(id: string): string {
  return SEGMENT_OPS.find((o) => o.id === id)?.label ?? id;
}

/** A rule value in the unit its field is measured in. */
export function valueText(rule: SegmentRule): string {
  const kind = segmentField(rule.field)?.kind;
  if (kind === 'money') return `$${rule.value}`;
  if (kind === 'days') return `${rule.value} days`;
  return rule.value;
}

/** The whole rule as one line: "Lifetime spend is over $500". */
export function ruleText(rule: SegmentRule): string {
  return `${fieldLabel(rule.field)} ${opLabel(rule.op)} ${valueText(rule)}`;
}
