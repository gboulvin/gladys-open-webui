// Open WebUI client: its OpenAI-compatible API, reached over the local network.
// `fetchImpl` is injectable so the tests never touch the network.

import { AI_CHAT_PURPOSES } from '@gladysassistant/integration-sdk';

const INTENT_TIMEOUT_SECONDS = 18; // Gladys waits 20 s for the intent router.

/** Pick the model for a request: the fast one for the intent router, if set. */
export function pickModel(config, purpose) {
  if (purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION && config.fast_model) {
    return config.fast_model;
  }
  return config.model;
}

async function call(config, path, { method = 'GET', body, timeoutSeconds, fetchImpl = fetch }) {
  if (!config.api_key) {
    throw new Error('Open WebUI API key is missing: set it in the integration configuration.');
  }
  let response;
  try {
    response = await fetchImpl(`${config.base_url}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${config.api_key}`,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeoutSeconds * 1000),
    });
  } catch (err) {
    throw new Error(`Open WebUI unreachable at ${config.base_url}: ${err.message}`, { cause: err });
  }
  if (!response.ok) {
    // Status only: the body may echo the prompt.
    throw new Error(`Open WebUI answered HTTP ${response.status} on ${path}`);
  }
  return response.json();
}

/**
 * Forward one Gladys chat request to Open WebUI and resolve the completion.
 * @param {object} config normalized config
 * @param {object} request Gladys AI request (OpenAI shape + `purpose`, `categories`)
 */
export async function chatCompletion(config, request, options = {}) {
  const { purpose, categories: _categories, ...body } = request;
  const model = pickModel(config, purpose);
  if (!model) {
    throw new Error('No Open WebUI model chosen: set one in the integration configuration.');
  }
  const intent = purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION;
  return call(config, '/api/chat/completions', {
    method: 'POST',
    body: { ...body, model, stream: false },
    timeoutSeconds: intent ? INTENT_TIMEOUT_SECONDS : config.timeout_seconds,
    ...options,
  });
}

/** List the model ids (models and pipelines) the Open WebUI instance serves. */
export async function listModels(config, options = {}) {
  const payload = await call(config, '/api/models', { timeoutSeconds: 15, ...options });
  return (payload.data ?? []).map((model) => model.id).filter(Boolean);
}
