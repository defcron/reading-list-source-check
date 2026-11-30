function parseSource(source) {
  if (!source) return { status: 'missing', url: null };
  if (!/^https?:\/\//i.test(source)) return { status: 'invalid', url: null };
  try {
    const url = new URL(source);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      return { status: 'invalid', url: null };
    }
    return { status: 'linked', url: url.href };
  } catch {
    return { status: 'invalid', url: null };
  }
}

export function parseReadingList(input) {
  const entries = [];
  for (const [index, line] of input.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const [rawTitle, rawSource = '', ...extra] = line.split('\t');
    const title = rawTitle.trim() || `Untitled entry ${index + 1}`;
    const source = extra.length ? { status: 'invalid', url: null } : parseSource(rawSource.trim());
    entries.push({ title, ...source });
  }
  return entries;
}

export function formatReadingList(entries) {
  const list = entries.map(({ title, status, url }) => {
    const escaped = title.replace(/[\\`*_{}\[\]()<>!|&~$]/g, '\\$&');
    if (status === 'linked') {
      const destination = url.replace(/[<>]/g, (character) => encodeURIComponent(character));
      return `- [${escaped}](<${destination}>)`;
    }
    const note = status === 'missing' ? 'source missing' : 'invalid source URL';
    return `- ${escaped} (${note})`;
  });
  return ['# Reading list', '', ...list, ''].join('\n');
}

