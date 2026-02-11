# PoC: GHSA-37qj-frw5-hhjh — fast-xml-parser RangeError DoS

## Reproduction

```bash
cd v5.0.8 && npm install --silent && node poc.js
cd ../v5.0.9 && npm install --silent && node poc.js
```
