// Manifest `actions`: buttons of the Configuration screen. The returned
// multi-language object is shown under the button.

import { listModels } from './openwebui.js';

const MAX_LISTED = 30;

export const ACTIONS = {
  async test_connection(config, options) {
    let models;
    try {
      models = await listModels(config, options);
    } catch (err) {
      return {
        en: `Connection failed: ${err.message}`,
        fr: `Connexion impossible : ${err.message}`,
        de: `Verbindung fehlgeschlagen: ${err.message}`,
        es: `Conexión fallida: ${err.message}`,
      };
    }
    const list = models.slice(0, MAX_LISTED).join(', ');
    const warn = config.model && !models.includes(config.model);
    return {
      en: `Connected: ${models.length} model(s) available: ${list}.${warn ? ` Warning: "${config.model}" is not among them.` : ''}`,
      fr: `Connecté : ${models.length} modèle(s) disponible(s) : ${list}.${warn ? ` Attention : « ${config.model} » n'en fait pas partie.` : ''}`,
      de: `Verbunden: ${models.length} Modell(e) verfügbar: ${list}.${warn ? ` Achtung: „${config.model}“ ist nicht dabei.` : ''}`,
      es: `Conectado: ${models.length} modelo(s) disponible(s): ${list}.${warn ? ` Atención: «${config.model}» no figura entre ellos.` : ''}`,
    };
  },
};
