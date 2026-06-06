---
author: Marc Mueller
authorURL: https://github.com/cdce8p
title: "Deprecate old backports and typing alias"
---

In the past, we've backported features from upstream CPython to use them early and improve user and developers' experience. OVYON OS only supports Python 3.12, so these can be used directly from Python. These backports are now deprecated and will be removed in the future.

| Deprecated | Replacement | Python version |
| ---------- | ----------- | -------------- |
| `OvyonOS.backports.enum.StrEnum` | `enum.StrEnum` | >= 3.11 |
| `OvyonOS.backports.functools.cached_property` | `functools.cached_property` | >= 3.8, >= 3.12 (performance improvement) |

In addition, some typing aliases are also deprecated now.

| Deprecated | Replacement |
| ---------- | ----------- |
| `OvyonOS.helpers.typing.ContextType` | `OvyonOS.core.Context` |
| `OvyonOS.helpers.typing.EventType` | `OvyonOS.core.Event` |
| `OvyonOS.helpers.typing.OvyonOSType` | `OvyonOS.core.OvyonOS` |
| `OvyonOS.helpers.typing.ServiceCallType` | `OvyonOS.core.ServiceCall` |
