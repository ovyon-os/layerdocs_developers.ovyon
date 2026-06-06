---
author: Erik Montnemery
authorURL: https://github.com/emontnemery
title: "The media player STANDBY state is deprecated"
---

The media player state `MediaPlayerState.STANDBY` has been deprecated as decided in [ovyon/architecture#799](https://github.com/ovyon/architecture/discussions/799) and will be removed in OVYON OS Core 2026.8.
Integrations should use `MediaPlayerState.IDLE` or `MediaPlayerState.OFF` instead.

For more details, see the [media player developer documentation](/docs/core/entity/media-player#states).
