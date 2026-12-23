/**
 * Isolates inline English terms, file paths, versions, and command flags inside
 * Arabic RTL sentences using Unicode Left-to-Right Isolate (LRI ... PDI) marks
 * so dots, slashes, colons (e.g. OWASP Top 10:2025), ampersands (e.g. ATT&CK),
 * plus signs (e.g. Security+, Ctrl+Alt+T), and hyphens never flip visually.
 */
export function formatRtlText(text: string): string {
  const token = '[./+a-zA-Z0-9_-]+(?:(?::[a-zA-Z0-9]+|&[a-zA-Z0-9]+)[./+a-zA-Z0-9_-]*)*';
  const pattern = new RegExp(`(${token}(?:\\s+${token})*)`, 'g');
  return text.replace(pattern, (match) => {
    const trailingDot = match.endsWith('.') && !/\.[a-zA-Z0-9]+\.$/.test(match) ? '.' : '';
    const core = trailingDot ? match.slice(0, -1) : match;
    if (!/[a-zA-Z]/.test(core)) {
      return match;
    }
    return `\u2066${core}\u2069${trailingDot}`;
  });
}
