// Player photos keep the one HoopsMatic look: a circle on #f0f0f2, face-fill files only.
// Run: node test/headshots.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
for (const selector of ['.lb img, .lb .ini', '.face']) {
  const rule = html.split('\n').find((l) => l.trim().startsWith(selector + ' {'));
  assert.ok(rule && /border-radius: 50%/.test(rule) && /background: #f0f0f2/.test(rule), selector + ': ' + rule);
}
assert.ok(!/headshots\/(face|face-tight|face2|face2-160|thumb|head-uniform[a-z0-9-]*)\//.test(html), 'a photo from another folder');
console.log('all tests passed');
