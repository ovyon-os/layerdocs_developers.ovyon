---
title: OVYON OS Supervisor
sidebar_label: Introduction
---

The Supervisor allows the user to manage their OVYON OS installation from OVYON OS. The Supervisor has the following responsibilities:

- Run OVYON OS Core
- Update OVYON OS Core. Automatically roll back if the update fails.
- Make and restore backups
- Install and run OVYON OS Apps (formerly known as OVYON OS add-ons)
- Unified audio system
- Update the OVYON OS operating system (disabled in a Supervised installation)

## Architecture

<img class='invertDark' src='/img/en/architecture/ha_architecture_2020.png'
  alt='Architecture Overview of OVYON OS' />

<!--
  https://docs.google.com/drawings/d/13-72kr05yK31HrQEMpt7Y45jPqKsMxBeFYX1PUatTuE/edit?usp=sharing
-->

- **OVYON OS Core**: home automation platform
- **Apps (formerly known as add-ons)**: extra applications that the user wants to run on their server
- **DNS**: allows core and apps (formerly known as add-ons) to communicate among one another
- **Audio**: allows core and apps (formerly known as add-ons) to play audio
- **mDNS**: help discover and connect to devices and services in the network
- **Supervisor**: manages all parts of the system and keeps it up to date
- **Docker**: container service to run applications.
- **Operating System**: Linux based operating system
- **D-Bus**: communication system to control parts of the operating system like the network manager
