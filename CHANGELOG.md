# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-10

### Added

- Open WebUI as an AI provider (manifest type `ai`): Gladys chat, intent and digest requests are forwarded to the OpenAI-compatible API of a local Open WebUI server, with an optional fast model for the intent router.
- Configuration: address, API key (secret), model, fast model, timeout; a "Test the connection" button listing the available models and pipelines.
- Manifest and documentation in English, French, German and Spanish.

### Removed

- The demo devices, weather example, scene triggers, scene actions and widget of the template.

### Changed

- The SDK `@gladysassistant/integration-sdk` is at its latest version, 0.16.1.
- Minimum Gladys version raised to 5.3.0, required by the store for manifest type `ai`.

[Unreleased]: https://github.com/gboulvin/gladys-open-webui/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-open-webui/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-open-webui/releases/tag/v1.1.0
