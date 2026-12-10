// Integration configuration, filled in by the user from the manifest
// `config_schema`. Defaults MUST mirror the manifest `default` values
// (test/manifest.test.js checks it).

export const DEFAULT_CONFIG = {
  // 172.30.0.1 is the host, seen from the integrations network: where an
  // Open WebUI installed next to Gladys (default port 3000) listens.
  base_url: 'http://172.30.0.1:3000',
  api_key: '',
  model: '',
  fast_model: '',
  timeout_seconds: 100,
};

const text = (value, fallback) => (typeof value === 'string' ? value.trim() : fallback);

/**
 * Merge the user config with the defaults and force the types.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const timeout = Number(raw.timeout_seconds ?? DEFAULT_CONFIG.timeout_seconds);
  return {
    base_url:
      text(raw.base_url, DEFAULT_CONFIG.base_url).replace(/\/+$/, '') || DEFAULT_CONFIG.base_url,
    api_key: text(raw.api_key, ''),
    model: text(raw.model, ''),
    fast_model: text(raw.fast_model, ''),
    // Gladys gives up after 120 s: stay under it, so the user gets our message.
    timeout_seconds: Number.isFinite(timeout) && timeout > 0 ? Math.min(timeout, 115) : 100,
  };
}
