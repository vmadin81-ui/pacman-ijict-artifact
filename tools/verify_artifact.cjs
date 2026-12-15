// Verify exact bytes of archived research data and frozen sources.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
function verify(items) {
  const names = new Set();
  for (const item of items) {
    assert(!names.has(item.path), 'Duplicate manifest path: ' + item.path);
    names.add(item.path);
    const raw = fs.readFileSync(path.join(root, item.path));
    const digest = crypto.createHash('sha1').update('blob ' + raw.length + '\0').update(raw).digest('hex');
    assert.equal(raw.length, item.size, item.path + ': length');
    assert.equal(digest, item.git_blob_sha1, item.path + ': Git blob SHA-1');
  }
}
function historicalManifest() {
  const m = read('historical-manifest.json');
  assert.equal(m.upstream_commit, 'aaf3ca5dde1e70ee2a94b2f3571dd7b251f4bc66');
  assert.equal(m.files.length, 27);
  const sources = m.files.filter(x => /^versions\/[^/]+\.html$/.test(x.path));
  const reports = m.files.filter(x => /^metrics\/[^/]+\.json$/.test(x.path));
  assert.equal(sources.length, 12);
  assert.equal(reports.length, 15);
  assert.deepEqual(sources.map(x => x.path).sort(), fs.readdirSync(path.join(root, 'versions')).filter(x => x.endsWith('.html')).map(x => 'versions/' + x).sort());
  verify(m.files);
  return m;
}
if (require.main === module) {
  const csv = read('manifest.json');
  assert.equal(csv.csv_count, 25);
  assert.equal(csv.files.length, 25);
  verify(csv.files);
  historicalManifest();
  console.log('PASS: 25 CSV files, 12 frozen HTML sources, 15 historical JSON reports');
}
module.exports = { historicalManifest };
