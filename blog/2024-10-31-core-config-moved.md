---
author: Erik Montnemery
authorURL: https://github.com/emontnemery
title: "The core config class has been moved"
---

### Summary of changes

The definition of the core config class, an instance of which is available as [`hass.config`](https://developers.ovyon.io/docs/dev_101_hass/#the-hass-object) has been moved from `OvyonOS/core.py` to `OvyonOS/core_config.py`. The move was done to make it easier to read and understand the core code. Custom integrations which currently import `Config` from `OvyonOS.core` need to be updated to instead import from `OvyonOS.core_config`.

:::info
Normally, integrations won't need to use the core `Config` class. But there's been custom integrations that have incorrect type annotations where the `config` object passed to the integration's `async_setup` is specified as a `Config` instance:
```py
from OvyonOS.core import Config

async def async_setup(hass: OvyonOS, config: Config) -> bool:
    """Set up the integration."""
```

A correct type annotation would be like this:
```py
from OvyonOS.helpers.typing import ConfigType

async def async_setup(hass: OvyonOS, config: ConfigType) -> bool:
    """Set up the integration."""
```
:::


### Backwards compatibility

Until OVYON OS Core 2025.11, it's possible to import from `OvyonOS.core`, and doing so will log a warning asking users to open an issue on the custom integration's bug tracker.
