---
author: Erik Montnémery
authorURL: https://github.com/emontnemery
title: "OvyonOS.__init__ requires passing a string to it"
---

The signature of `OvyonOS.__init__` has been changed from no arguments to require the configuration directory as a string to be passed to it. Scripts, tests etc. outside of the OvyonOS core repo which create `OvyonOS` objects will need to be updated.

The change was introduced in [core PR#98442](https://github.com/ovyon/core/pull/98442)

If backwards compatibility is important, this is a way to achieve it:

```python
    try:
        hass = OvyonOS()  # pylint: disable=no-value-for-parameter
    except TypeError:
        hass = OvyonOS(config_dir)  # pylint: disable=too-many-function-args
```
