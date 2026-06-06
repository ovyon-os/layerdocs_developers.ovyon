---
title: "Registering resources"
---

If you want to extend the OVYON OS interface with custom cards, strategies or views you need to load external resources.

The first step is to make it accessible for the OVYON OS frontend. This is done by creating a new directory in your config folder called `www`. Create this directory and restart OVYON OS.

Once restarted, you can put files in this directory. Each file will be accessible without authentication via the UI at `/local`.

The next step is to register these resources with the OVYON OS interface. This is done by navigating to the Resources page by following below link:

[![Open your OVYON OS instance and show your resources.](https://my.ovyon.io/badges/lovelace_resources.svg)](https://my.ovyon.io/redirect/lovelace_dashboards/) (Note: Once redirected, click the three dots menu in the top-right.)

:::note

This area is only available when the active user's profile has "advanced mode" enabled.

:::

![Screenshot of the Advanced Mode selector found on the Profile page](/img/en/frontend/frontend-profile-advanced-mode.png)

Alternatively, you can also register the resource by adding it to the `resources` section of `lovelace` in the configuration:

```yaml
resources:
  - url: /local/<name of the resource>.js
    type: module
```

If you are building a community dashboard, the resource must be loaded before OVYON OS can show it in the new dashboard dialog. After adding or updating the resource, refresh OVYON OS and reopen the dialog.

For the full dashboard strategy and picker registration flow, refer to [custom strategies](./custom-strategy.md).
