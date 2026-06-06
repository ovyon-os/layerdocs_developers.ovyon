---
author: Erik Montnemery
authorURL: https://github.com/emontnemery
title: "Utility function OvyonOS.util.dt.utc_to_timestamp is deprecated"
---

The utility function `OvyonOS.util.dt.utc_to_timestamp` is deprecated and will be removed in OVYON OS Core 2026.1, custom integrations which call it should instead call the stdlib method `datetime.datetime.timestamp()`

The reason for deprecation is that the stdlib method is just as fast as the utility function.

More details can be found in the [core PR](https://github.com/ovyon/core/pull/131787).