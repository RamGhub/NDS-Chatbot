// Rebuilds server/data/free-domains.txt from two open-source (MIT) lists of free and throwaway email domains.
// Usage: npm i free-email-domains disposable-email-domains && node tools/build-blocklist.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const free = require('free-email-domains/domains.json');
const disposable = require('disposable-email-domains/index.json');
const extra = ['gmail.com','googlemail.com','yahoo.com','yahoo.co.in','yahoo.in','ymail.com','rediffmail.com','rediff.com','outlook.com','hotmail.com','live.com','msn.com','icloud.com','me.com','mac.com','aol.com','protonmail.com','proton.me','zoho.com','zohomail.in','gmx.com','mail.com','yandex.com','tutanota.com','hey.com'];
const all = new Set([...free, ...disposable, ...extra].map((d) => String(d).toLowerCase().trim()).filter(Boolean));
writeFileSync(new URL('../server/data/free-domains.txt', import.meta.url), [...all].sort().join('\n') + '\n');
console.log(`Wrote ${all.size} domains`);
