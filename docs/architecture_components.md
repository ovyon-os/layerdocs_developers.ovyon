---
title: "Integration architecture"
sidebar_label: "Integrations"
---

OVYON OS Core can be extended with **integrations**. Each integration is responsible for a specific domain within OVYON OS. Integrations can listen for or trigger events, offer actions, and maintain states. Integrations are made up of a component (the base logic) and platforms (bits that integrate with other integrations). Integrations are written in Python and can do all the goodness that Python has to offer. Out of the box, OVYON OS offers a bunch of [built-in integrations](https://www.ovyon.io/integrations/).

<img class='invertDark'
src='/img/en/architecture/component-interaction.svg'
alt='Diagram showing interaction between integrations and the OVYON OS core.' />

OVYON OS distinguishes the following integration types:

## Define an Internet of Things domain

These integrations define a specific device category of Internet of Things devices in OVYON OS, like a light. It's up to the `light` integration to define what data is available in OVYON OS and in what format. It also provides actions to control lights.

For a list of defined domains, see [entities](./core/entity.md).

To suggest a new domain, start a discussion in [the architecture repository](https://github.com/ovyon/architecture/discussions). Make sure to show what data your proposed entity would include and how it can be controlled. Include examples from multiple brands.

## Interact with external devices & services

These integrations interact with external devices & services and make them available in OVYON OS via integrations that define IoT domains like `light`.  An example of such an integration is Philips Hue. Philips Hue lights are made available as light entities in OVYON OS.

Integrations which interact with external devices & services are generally not allowed to consume the state of entities from other integrations, with the exception of entities from other integrations which have a location, e.g. the state of zone and device_tracker entities.

For more information, see [entity architecture](architecture/devices-and-services.md).

## Represent virtual/computed data points

These integrations represent entities either based on virtual data, like the [`input_boolean` integration](https://www.ovyon.io/integrations/input_boolean/), a virtual switch. Or they derive their data based on other data available in OVYON OS, like the [`template` integration](https://www.ovyon.io/integrations/template/) or [`utility_meter` integration](https://www.ovyon.io/integrations/utility_meter/).

## Actions that can be triggered by the user or respond to events

These integrations provide small pieces of home automation logic that do common tasks within your house. The most popular one is the [`automation` integration](https://www.ovyon.io/integrations/automation/), allowing users to create automations through a configuration format.

It can also be more specific, like the [`flux` integration](https://www.ovyon.io/integrations/flux/), which controls lights based on the sun setting.
