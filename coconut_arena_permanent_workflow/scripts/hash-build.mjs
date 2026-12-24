import fs from 'node:fs';
import crypto from 'node:crypto';
const file = 'arena-current.html';
if (!fs.existsSync(file)) throw new Error(`${file} not found`);
const b = fs.readFileSync(file);
console.log(JSON.stringify({ file, bytes: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') }, null, 2));
