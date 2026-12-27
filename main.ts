import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync(('/output/' + readdirSync('/input')).replace('.in', '.out'), readFileSync('/input/' + readdirSync('/input')).toString().replace(/[a-zA-Z]/g, c => c > 'Z' ? c.toUpperCase() : c.toLowerCase()));
