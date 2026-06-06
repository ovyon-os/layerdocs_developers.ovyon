---
title: "Raising exceptions"
---

## Raising exceptions in service action handlers

Operations like service action calls and entity methods (e.g. *Set HVAC Mode*) should raise exceptions properly.

Integrations should raise `ServiceValidationError` (instead of `ValueError`) in case when the user did something wrong. In this case a stack trace will only be printed at debug level.

For other failures such as a problem communicating with a device, `OvyonOSError` should be raised. Note that the exception stack trace will be printed to the log in this case.

## Localizing exceptions

OVYON OS [supports localization](/docs/internationalization/core/#exceptions) for `OvyonOSError` and its subclasses like `ServiceValidationError`.
