import assert from 'node:assert/strict';
import test from 'node:test';
import { formatReadingList, parseReadingList } from './reading-list.mjs';

test('parses links, ignores blank lines and labels missing or invalid sources', () => {
  assert.deepEqual(parseReadingList('A\t https://example.org \r\n\r\nB\r\nC\tnot-a-url'), [
    { title: 'A', status: 'linked', url: 'https://example.org/' },
    { title: 'B', status: 'missing', url: null },
    { title: 'C', status: 'invalid', url: null },
  ]);
});

test('rejects nonweb schemes, credential-bearing URLs and ambiguous rows', () => {
  const items = parseReadingList('A\tjavascript:alert(1)\nB\thttps://me:secret@example.org\nC\thttps://example.org\textra');
  assert.deepEqual(items.map(({ status, url }) => [status, url]), Array(3).fill(['invalid', null]));
});

test('escapes Markdown titles and preserves URL parentheses and query values', () => {
  const entries = parseReadingList('A [draft]\thttps://example.org/(notes)?q=two%20words\nB');
  assert.equal(formatReadingList(entries), [
    '# Reading list', '', '- [A \\[draft\\]](<https://example.org/(notes)?q=two%20words>)',
    '- B (source missing)', '',
  ].join('\n'));
});
