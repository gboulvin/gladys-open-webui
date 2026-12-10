# Open WebUI

Nutzen Sie die Modelle und Pipelines Ihres bestehenden Open-WebUI-Servers als KI von Gladys Assistant.

## Voraussetzungen

- Ein Open-WebUI-Server, den Gladys in Ihrem lokalen Netzwerk erreicht (z. B. `http://172.30.0.1:3000`, wenn er auf demselben Rechner wie Gladys läuft).
- Ein API-Schlüssel: in Open WebUI unter **Einstellungen → Konto → API-Schlüssel**.
- Gladys 5.3.0 oder neuer.

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **Open WebUI** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist.

## Konfiguration

Öffnen Sie den Tab **Konfiguration**:

- **Open-WebUI-Adresse**: die URL Ihres Servers.
- **API-Schlüssel**: der in Open WebUI erstellte Schlüssel.
- **Modell**: die ID des Modells oder der Pipeline, die den Chat beantwortet.
- **Schnelles Modell** (optional): ein kleineres Modell für den Intent-Router, der vor jeder Nachricht läuft.
- **Zeitlimit**: Wartezeit auf eine Antwort (höchstens 115 s).

Die Schaltfläche **Verbindung testen** listet die Modelle und Pipelines Ihres Servers auf. Wählen Sie dann Open WebUI in den KI-Einstellungen von Gladys als KI-Anbieter aus.

## Verwendung

Nach der Auswahl geht jede KI-Anfrage von Gladys (Chat, Intent-Erkennung, KI-Aktionen in Szenen, Wochenzusammenfassung) an Ihr Open WebUI. Gladys bietet KI-Anbietern keine Szenen-Auslöser, Szenen-Aktionen oder Dashboard-Widgets, daher gibt es hier keine.

**Datenschutz**: Open WebUI sieht jede Chat-Nachricht, die Werkzeugschemas und die mitgesendeten Gerätezustände, und seine Antworten steuern Geräte. Halten Sie es in Ihrem eigenen Netzwerk. Es gibt keinen stillen Ersatz: Ist der Server offline, sagt Gladys es.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-open-webui/issues).
