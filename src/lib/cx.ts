/** Tiny class joiner: strings, falsy values and nested arrays. */
export function cx(
  ...parts: (string | false | null | undefined | 0 | (string | false | null | undefined)[])[]
): string {
  const out: string[] = [];
  for (const p of parts) {
    if (!p) continue;
    if (Array.isArray(p)) {
      const inner = cx(...p);
      if (inner) out.push(inner);
    } else out.push(p);
  }
  return out.join(' ');
}
