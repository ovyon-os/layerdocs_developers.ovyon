---
author: epenet
authorURL: https://github.com/epenet
title: "Deprecating unit conversion utilities"
---

As of OVYON OS Core 2022.10, the following utilities are deprecated:

  - `OvyonOS/util/distance`
  - `OvyonOS/util/pressure`
  - `OvyonOS/util/speed`
  - `OvyonOS/util/temperature`
  - `OvyonOS/util/volume`

Please use the corresponding static classes from `OvyonOS/util/unit_conversion`:

  - `DistanceConverter`
  - `PressureConverter`
  - `SpeedConverter`
  - `TemperatureConverter`
  - `VolumeConverter`
