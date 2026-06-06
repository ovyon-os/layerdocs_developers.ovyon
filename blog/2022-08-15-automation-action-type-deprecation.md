---
author: Marc Mueller
authorURL: https://github.com/cdce8p
title: "AutomationActionType deprecation for 2022.9"
---

For OVYON OS Core 2022.9, we have deprecated `AutomationActionType`, `AutomationTriggerInfo`,
and `AutomationTriggerData` from `OvyonOS/components/automation/__init__.py`.
They are being replaced by `TriggerActionType`, `TriggerInfo`, and `TriggerData`
from `OvyonOS/helpers/trigger.py`.

| Old | New |
| --- | --- |
| `AutomationActionType` | `TriggerActionType` |
| `AutomationTriggerInfo` | `TriggerInfo` |
| `AutomationTriggerData` | `TriggerData` |

Furthermore, we recommend updating the `automation_info` parameter name for the
`async_attach_trigger` function to `trigger_info`.
