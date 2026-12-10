// Entry point: Open WebUI as the AI provider of Gladys (manifest `type: "ai"`).
// Gladys relays every AI request (chat, intent router, digest) to onAiChat; the
// adapter forwards it to the Open WebUI instance configured by the user.

import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { ACTIONS } from './src/actions.js';
import { chatCompletion } from './src/openwebui.js';

const gladys = new GladysIntegration();

// Current configuration (hot-reloaded via onConfigUpdated).
let config = normalizeConfig();

gladys.onAiChat(async (request) => {
  logger.info(`onAiChat <- purpose=${request.purpose ?? 'chat'}`);
  return chatCompletion(config, request);
});

for (const [actionKey, handler] of Object.entries(ACTIONS)) {
  gladys.onAction(actionKey, () => handler(config));
}

gladys.onConfigUpdated(async (newConfig) => {
  config = normalizeConfig(newConfig);
  logger.info('onConfigUpdated -> new configuration received');
});

gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await gladys.setConnectionStatus(true);
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
    await gladys
      .setConnectionStatus(false, {
        en: 'Initialization failed, check the integration logs.',
        fr: "L'initialisation a échoué, consultez les logs de l'intégration.",
        de: 'Initialisierung fehlgeschlagen, prüfen Sie die Logs der Integration.',
        es: 'La inicialización falló, consulte los registros de la integración.',
      })
      .catch(() => {});
  }
});

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
});

logger.info('Starting the Open WebUI integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
