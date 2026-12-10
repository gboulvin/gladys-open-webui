import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig trims values and the trailing slash of the address', () => {
  const config = normalizeConfig({
    base_url: ' http://owui:8080// ',
    api_key: ' sk-1 ',
    model: ' m ',
  });
  assert.equal(config.base_url, 'http://owui:8080');
  assert.equal(config.api_key, 'sk-1');
  assert.equal(config.model, 'm');
});

test('normalizeConfig coerces and caps the timeout under the 120 s of Gladys', () => {
  assert.equal(normalizeConfig({ timeout_seconds: '60' }).timeout_seconds, 60);
  assert.equal(normalizeConfig({ timeout_seconds: 500 }).timeout_seconds, 115);
  assert.equal(normalizeConfig({ timeout_seconds: 'abc' }).timeout_seconds, 100);
});
