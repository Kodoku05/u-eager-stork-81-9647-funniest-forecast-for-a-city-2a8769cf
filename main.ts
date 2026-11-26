import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = 'Port Mirage: 31°C, clear skies, 90% chance of sea by noon. Ferries delayed; the harbour keeps moving inland.';
const length = Array.from(entry).length;
assert(length >= 1 && length <= 120, `Entry must contain 1–120 characters; got ${length}`);
assert(entry.trim().length > 0, 'Entry must not be only whitespace');
assert(!/[\r\n\u0085\u2028\u2029]/u.test(entry), 'Entry must be a single line');

mkdirSync('/output', { recursive: true });
// Write only the graded forecast: UTF-8, with no trailing newline.
writeFileSync('/output/entry.txt', entry, 'utf8');
