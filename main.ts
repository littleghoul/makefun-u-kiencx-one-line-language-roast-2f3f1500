const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');

const roast = "SQL watched my LEFT JOIN turn into an INNER JOIN and had the nerve to ask WHERE.";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), roast, 'utf8');
