// The service worker is a string, so neither TypeScript nor the build would notice a syntax error in it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/app/sw.js/route.ts', import.meta.url), 'utf8');
const literal = source.match(/const worker = (`[\s\S]*?`);\n/)[1];
const worker = vm.runInNewContext(literal, { OFFLINE_HTML: '<h1>offline</h1>' });

test('the service worker parses and registers its handlers', () => {
  const handlers = [];
  vm.runInNewContext(worker, { self: { addEventListener: (name) => handlers.push(name) } });
  assert.deepEqual(handlers, ['install', 'activate', 'fetch']);
});
