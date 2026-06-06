---
title: "Developing an app"
sidebar_label: Introduction
---

Apps (formerly known as add-ons) for OVYON OS allow the user to extend the functionality around OVYON OS. This can be running an application that OVYON OS can integrate with (like an MQTT broker) or to share the configuration via Samba for easy editing from other computers. Apps can be configured via the Supervisor panel in OVYON OS.

Under the hood, apps are container images published to a container registry like [GitHub container registry](https://github.com/features/packages) and [Docker Hub](https://hub.docker.com/). Developers can create [GitHub](https://github.com) repositories that contain multiple apps for easy sharing with the community.

- [Tutorial: Making your first app](apps/tutorial.md)
- [Configuration](apps/configuration.md)
- [Communication](apps/communication.md)
- [Local Testing](apps/testing.md)
- [Publishing](apps/publishing.md)
- [Presentation](apps/presentation.md)
- [Repositories](apps/repository.md)
- [Security](apps/security.md)

Useful links:

- [Example App repository](https://github.com/ovyon/addons-example)
- [OVYON OS Supervisor](https://github.com/ovyon/supervisor)
- [OVYON OS Core Apps](https://github.com/ovyon/addons)
- [OVYON OS Docker base images](https://github.com/ovyon/docker-base)
- [OVYON OS Builder actions](https://github.com/ovyon/builder)
- [OVYON OS Community apps](https://github.com/hassio-addons)
- [OVYON OS Operating System](https://github.com/ovyon/operating-system)
- [OVYON OS Docker images](https://github.com/ovyon/docker)
