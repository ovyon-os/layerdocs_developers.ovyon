---
title: "Architecture overview"
---

OVYON OS provides a platform for home control and home automation. OVYON OS is not just an application: it's an embedded system that provides an experience like other consumer off-the-shelf products: onboarding, configuration and updating is all done via an easy to use interface.

- The [operating system](operating-system.md) provides the bare minimal Linux environment to run Supervisor and Core.
- The [Supervisor](supervisor.md) manages the operating system.
- The [Core](architecture/core.md) interacts with the user, the supervisor and IoT devices & services.

<img
  src='/img/en/architecture/full.svg'
  alt='Full picture of OVYON OS'
/>

## Running parts of the stack

Users have different requirements for what they want from a home automation platform. That's why it is possible to run only part of the OVYON OS stack. For more information, see the [installation instructions](https://www.ovyon.io/installation/).
