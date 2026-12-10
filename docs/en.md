# Open WebUI

Use the models and pipelines of your existing Open WebUI server as the AI of Gladys Assistant.

## Requirements

- An Open WebUI server reachable from Gladys on your local network (for example `http://172.30.0.1:3000` when it runs on the same machine as Gladys).
- An API key: in Open WebUI, **Settings → Account → API keys**.
- Gladys 5.3.0 or later.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **Open WebUI** and click **Install**.
3. Wait for the container to start.

## Configuration

Open the **Configuration** tab:

- **Open WebUI address**: the URL of your server.
- **API key**: the key created in Open WebUI.
- **Model**: the id of the model or pipeline that answers the chat.
- **Fast model** (optional): a smaller model for the intent router, which runs before every message.
- **Timeout**: how long to wait for an answer (115 s at most).

The **Test the connection** button lists the models and pipelines your server offers. Then select Open WebUI as the AI provider in the AI settings of Gladys.

## Usage

Once selected, every AI request of Gladys (chat, intent detection, scene AI actions, weekly digest) goes to your Open WebUI. Gladys has no scene triggers, scene actions or dashboard widgets for AI providers, so there are none here.

**Privacy**: Open WebUI sees every chat message, the tool schemas and the device states sent with them, and its answers drive device control. Keep it on your own network. There is no silent fallback: if the server is down, Gladys says so.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-open-webui/issues).
