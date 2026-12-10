import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { AI_CHAT_PURPOSES, validateAiCompletion } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from '../src/config.js';
import { chatCompletion, listModels, pickModel } from '../src/openwebui.js';
import { ACTIONS } from '../src/actions.js';

const config = normalizeConfig({ api_key: 'sk-test', model: 'big', fast_model: 'small' });
const completion = { choices: [{ message: { role: 'assistant', content: 'Bonjour' } }] };

function fakeFetch(payload, { ok = true, status = 200 } = {}) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init, body: init.body ? JSON.parse(init.body) : undefined });
    return { ok, status, json: async () => payload };
  };
  return { impl, calls };
}

test('pickModel uses the fast model for the intent router only', () => {
  assert.equal(pickModel(config, AI_CHAT_PURPOSES.INTENT_CLASSIFICATION), 'small');
  assert.equal(pickModel(config, AI_CHAT_PURPOSES.CHAT), 'big');
  assert.equal(pickModel({ ...config, fast_model: '' }, 'intent-classification'), 'big');
});

test('chatCompletion forwards the request, without the Gladys hints', async () => {
  const { impl, calls } = fakeFetch(completion);
  const tools = [{ type: 'function', function: { name: 'x' } }];
  const result = await chatCompletion(
    config,
    { messages: [{ role: 'user', content: 'Salut' }], tools, purpose: 'chat', categories: ['a'] },
    { fetchImpl: impl },
  );
  assert.equal(result, completion);
  assert.equal(calls[0].url, 'http://172.30.0.1:3000/api/chat/completions');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer sk-test');
  assert.deepEqual(calls[0].body, {
    messages: [{ role: 'user', content: 'Salut' }],
    tools,
    model: 'big',
    stream: false,
  });
});

test('chatCompletion refuses without a key or a model, and reports HTTP errors', async () => {
  const { impl } = fakeFetch({}, { ok: false, status: 401 });
  const request = { messages: [] };
  await assert.rejects(
    chatCompletion(normalizeConfig({ model: 'm' }), request, { fetchImpl: impl }),
    /API key/,
  );
  await assert.rejects(
    chatCompletion(normalizeConfig({ api_key: 'k' }), request, { fetchImpl: impl }),
    /model/,
  );
  await assert.rejects(chatCompletion(config, request, { fetchImpl: impl }), /HTTP 401/);
});

test('an unreachable server gives a readable error', async () => {
  const fetchImpl = async () => {
    throw new Error('ECONNREFUSED');
  };
  await assert.rejects(
    chatCompletion(config, { messages: [] }, { fetchImpl }),
    /unreachable.*ECONNREFUSED/,
  );
});

test('listModels returns the ids of models and pipelines', async () => {
  const { impl, calls } = fakeFetch({ data: [{ id: 'a' }, { id: 'b' }, {}] });
  assert.deepEqual(await listModels(config, { fetchImpl: impl }), ['a', 'b']);
  assert.equal(calls[0].url, 'http://172.30.0.1:3000/api/models');
});

test('test_connection answers in four languages, success and failure', async () => {
  const ok = await ACTIONS.test_connection(config, {
    fetchImpl: fakeFetch({ data: [{ id: 'x' }] }).impl,
  });
  assert.match(ok.fr, /Connecté/);
  assert.match(ok.en, /"big" is not among/);
  const ko = await ACTIONS.test_connection(config, {
    fetchImpl: fakeFetch({}, { ok: false, status: 500 }).impl,
  });
  for (const lang of ['en', 'fr', 'de', 'es']) assert.match(ko[lang], /500/);
});

test('onAiChat-shaped completion passes the SDK validation and the fake Gladys', async () => {
  assert.deepEqual(validateAiCompletion(completion), []);
  const gladys = createFakeGladys();
  gladys.onAiChat((request) =>
    chatCompletion(config, request, { fetchImpl: fakeFetch(completion).impl }),
  );
  await gladys.connect();
  const ack = await gladys.fake.aiChat({
    messages: [{ role: 'user', content: 'Hi' }],
    purpose: 'chat',
  });
  assert.equal(ack.success, true);
  assert.equal(ack.data.choices[0].message.content, 'Bonjour');
});
