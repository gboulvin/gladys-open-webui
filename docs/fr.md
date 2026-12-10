# Open WebUI

Utilisez les modèles et pipelines de votre serveur Open WebUI existant comme IA de Gladys Assistant.

## Prérequis

- Un serveur Open WebUI joignable par Gladys sur votre réseau local (par exemple `http://172.30.0.1:3000` s'il tourne sur la même machine que Gladys).
- Une clé d'API : dans Open WebUI, **Réglages → Compte → Clés d'API**.
- Gladys 5.3.0 ou plus récent.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis la boutique des intégrations externes.
2. Cherchez **Open WebUI** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur.

## Configuration

Ouvrez l'onglet **Configuration** :

- **Adresse d'Open WebUI** : l'URL de votre serveur.
- **Clé d'API** : la clé créée dans Open WebUI.
- **Modèle** : l'identifiant du modèle ou pipeline qui répond au chat.
- **Modèle rapide** (facultatif) : un modèle plus petit pour le routeur d'intentions, lancé avant chaque message.
- **Délai maximal** : durée d'attente d'une réponse (115 s au plus).

Le bouton **Tester la connexion** liste les modèles et pipelines de votre serveur. Sélectionnez ensuite Open WebUI comme fournisseur d'IA dans les réglages IA de Gladys.

## Utilisation

Une fois sélectionnée, chaque requête d'IA de Gladys (chat, détection d'intention, actions IA des scènes, résumé hebdomadaire) passe par votre Open WebUI. Gladys n'offre ni déclencheurs, ni actions de scène, ni widgets aux fournisseurs d'IA : il n'y en a donc pas ici.

**Confidentialité** : Open WebUI voit chaque message du chat, les schémas d'outils et les états d'appareils joints, et ses réponses pilotent les appareils. Gardez-le sur votre réseau. Il n'y a pas de repli silencieux : si le serveur est arrêté, Gladys l'indique.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez un ticket sur le [dépôt GitHub](https://github.com/gboulvin/gladys-open-webui/issues).
