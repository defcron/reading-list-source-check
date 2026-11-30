import { readFileSync } from 'node:fs';
import { formatReadingList, parseReadingList } from './reading-list.mjs';

process.stdout.write(formatReadingList(parseReadingList(readFileSync(0, 'utf8'))));
