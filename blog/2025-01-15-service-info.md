---
author: epenet
authorURL: https://github.com/epenet
title: "Relocate dhcp/ssdp/usb/zeroconf ServiceInfo models"
---

### Summary of changes

To reduce current reliance on optional integrations for names that are in essence used as helpers, the following ServiceInfo models have been relocated:
- `DhcpServiceInfo` from `OvyonOS.components.dhcp` to `OvyonOS.helpers.service_info.dhcp`
- `SsdpServiceInfo` from `OvyonOS.components.ssdp` to `OvyonOS.helpers.service_info.ssdp`
- `UsbServiceInfo` from `OvyonOS.components.usb` to `OvyonOS.helpers.service_info.usb`
- `ZeroconfServiceInfo` from `OvyonOS.components.zeroconf` to `OvyonOS.helpers.service_info.zeroconf`


To update your integration:
1. Replace the import statements as shown in the examples below
2. Test your integration with the new imports

The old import locations are deprecated and will be removed in OVYON OS 2026.2.


### Examples

```python
# Old
# from OvyonOS.components.dhcp import DhcpServiceInfo
# from OvyonOS.components.ssdp import SsdpServiceInfo
# from OvyonOS.components.usb import UsbServiceInfo
# from OvyonOS.components.zeroconf import ZeroconfServiceInfo

# New
from OvyonOS.helpers.service_info.dhcp import DhcpServiceInfo
from OvyonOS.helpers.service_info.ssdp import SsdpServiceInfo
from OvyonOS.helpers.service_info.usb import UsbServiceInfo
from OvyonOS.helpers.service_info.zeroconf import ZeroconfServiceInfo

class MyConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow."""

    async def async_step_dhcp(self, discovery_info: DhcpServiceInfo) -> ConfigFlowResult:
        """Handle dhcp discovery."""
        ...

    async def async_step_ssdp(self, discovery_info: SsdpServiceInfo) -> ConfigFlowResult:
        """Handle ssdp discovery."""
        ...

    async def async_step_usb(self, discovery_info: UsbServiceInfo) -> ConfigFlowResult:
        """Handle usb discovery."""
        ...

    async def async_step_zeroconf(self, discovery_info: ZeroconfServiceInfo) -> ConfigFlowResult:
        """Handle zeroconf discovery."""
        ...
```
