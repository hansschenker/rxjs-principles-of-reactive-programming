import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const target = process.argv[2];
const testing = target === '--test';
const lessons = readdirSync('lessons')
  .filter(name => /^\d+\.\d+\.md$/.test(name))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const selected = lessons.filter(name => testing || name === target + '.md');
if (!selected.length) {
  console.error('Use npm run lesson -- <number>. Choose from',
    lessons.map(name => name.slice(0, -3)).join(', '));
  process.exit(1);
}

const sources = new Set();
const index = testing ? readFileSync('README.md', 'utf8') : '';
const normalize = text => text.replaceAll('\r\n', '\n').trim();
for (const name of selected) {
  const lesson = normalize(readFileSync('lessons/' + name, 'utf8'));
  const [, code] = lesson.match(/```js\n([\s\S]*?)\n```/);
  const [, expected] = lesson.match(/```text\n([\s\S]*?)\n```/);
  const result = spawnSync(process.execPath, ['--input-type=module'], {
    input: code, encoding: 'utf8', timeout: 10000
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, name + '\n' + result.stderr);
  if (!testing) {
    process.stdout.write(result.stdout);
    continue;
  }
  assert.equal(normalize(result.stdout), expected, name);
  const id = name.slice(0, -3);
  const position = lessons.indexOf(name);
  assert.ok(index.includes('](lessons/' + name + ')'), 'Missing index entry for ' + id);
  assert.ok(lesson.includes('[Course](../README.md)'), 'Missing course link in ' + id);
  for (const neighbor of [lessons[position - 1], lessons[position + 1]]) {
    if (neighbor) assert.ok(lesson.includes('](' + neighbor + ')'), 'Missing link to ' + neighbor);
  }
  assert.ok(lesson.includes('](../transcripts/'), 'Missing source for ' + id);
  for (const [, path] of lesson.matchAll(/\(\.\.\/transcripts\/([^)]*)\)/g)) {
    const file = decodeURIComponent(path);
    assert.equal(file.trim().split(/\s+/).slice(0, 2).join('.'), id);
    sources.add(file);
  }
  console.log('PASS', lesson.split('\n')[0].slice(2));
}
if (testing) {
  assert.deepEqual(sources, new Set(readdirSync('transcripts').filter(f => f.endsWith('.txt'))));
  console.log(selected.length, 'examples verified,', sources.size, 'transcripts covered');
}
