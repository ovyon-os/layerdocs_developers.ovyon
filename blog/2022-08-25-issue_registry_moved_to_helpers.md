---
author: Erik Montnemery
authorURL: https://github.com/emontnemery
title: "The issue registry has been moved to OvyonOS.helpers"
---

The issue registry has been moved from `OvyonOS.components.repairs` to `OvyonOS.helpers` and is now loaded together with the other registries very early during bootstrapping, before setup of any integrations.

This allows creating issues during validation of the configuration.
