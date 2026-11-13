// Parity of translation keys: messages/ru.json, ro.json and en.json must have the same keys (CLAUDE.md).
// Also checks that ICU placeholders ({name}) match between languages. Run: `node scripts/check-messages.mjs`.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'messages');
const locales = ['ru', 'ro', 'en'];

/** `{ 'booking.steps.phone': 'Телефон', ... }` */
const flatten = (value, prefix = '') =>
    Object.entries(value).flatMap(([key, item]) =>
        item !== null && typeof item === 'object'
            ? flatten(item, `${prefix}${key}.`)
            : [[`${prefix}${key}`, String(item)]],
    );

const placeholders = (text) =>
    [...text.matchAll(/\{(\w+)/g)]
        .map((match) => match[1])
        .sort()
        .join(',');

const messages = Object.fromEntries(
    locales.map((locale) => [locale, new Map(flatten(JSON.parse(readFileSync(join(dir, `${locale}.json`), 'utf8'))))]),
);

const problems = [];
const allKeys = new Set(locales.flatMap((locale) => [...messages[locale].keys()]));

for (const key of [...allKeys].sort()) {
    const missing = locales.filter((locale) => !messages[locale].has(key));
    if (missing.length > 0) {
        problems.push(`${key}: missing in ${missing.join(', ')}`);
        continue;
    }
    const shapes = new Set(locales.map((locale) => placeholders(messages[locale].get(key))));
    if (shapes.size > 1) problems.push(`${key}: placeholders differ between languages`);
    const empty = locales.filter((locale) => messages[locale].get(key).trim() === '');
    if (empty.length > 0) problems.push(`${key}: empty in ${empty.join(', ')}`);
}

if (problems.length > 0) {
    console.error(`messages/*.json are out of sync:\n- ${problems.join('\n- ')}`);
    process.exit(1);
}
console.log(`messages/*.json: ${allKeys.size} keys, ru/ro/en are in sync`);
