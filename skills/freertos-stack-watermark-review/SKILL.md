---
name: freertos-stack-watermark-review
description: "Interpret FreeRTOS task stack high-water marks from existing traces, reconcile byte and word units and flag untested workloads."
category: embedded-systems
technologies: ["freertos"]
risk: safe
source: https://github.com/mohitmishra786/low-level-dev-skills/tree/92ded2dd7e5bd291ad798571dfca5b226b229a2c/skills/embedded/freertos
source_repo: mohitmishra786/low-level-dev-skills
source_type: community
upstream_commit: 92ded2dd7e5bd291ad798571dfca5b226b229a2c
license: MIT
license_source: https://github.com/mohitmishra786/low-level-dev-skills/blob/92ded2dd7e5bd291ad798571dfca5b226b229a2c/LICENSE
license_attribution: "Adapted from mohitmishra786/low-level-dev-skills by chessMan. See LICENSE for terms."
author: chessMan
date_added: "2027-01-02"
tags: [freertos, stack, watermark, review]
---

# Interpret FreeRTOS stack headroom

## When to Use

Review an existing task watermark report before a memory budget discussion. Use separate diagnostics for heap exhaustion or an interrupt stack.

## Prerequisites

Obtain the exact kernel port, build identifier, allocation API, stack depth, size of StackType_t, sampling API, trace units and workload notes. Use only supplied logs and source excerpts. Do not connect to a device, flash firmware or resize stacks.

## Procedure

1. Match each sample to one task lifetime using handle, creation event and build. Restarts and reused handles start separate series. Separate per-task stack storage from control block memory.
2. Check the port documentation for allocation units and measurement units independently. Standard FreeRTOS watermarks report the smallest observed unused stack in stack elements. A wrapper may already emit bytes. Record the conversion basis for each field. Without it, report raw values only.
3. Normalize both values to bytes. Reject negative readings and minima above capacity. Check the return type for truncation. For the same lifetime an increasing historical minimum warrants checking the logger or task identity.
4. Report the lowest free reading, estimated touched bytes (capacity minus minimum), remaining percentage and workload at observation. Compare with a supplied project threshold only. Flag zero or reports of overflow for engineering review.
5. List unobserved paths such as startup, deepest call chains, error recovery and logging bursts. Compare equivalent workloads across builds. Preserve a separate row for each task even when names match.

## Examples

A depth of 512 elements at four bytes each gives 2048 bytes. Samples of 96 and 64 elements yield 256 bytes minimum free, 1792 bytes touched and 12.5% headroom. If the logger already reports 64 bytes, the headroom is 3.125%. With unknown units neither interpretation is confirmed.

## Limitations

A [FreeRTOS high-water mark](https://www.freertos.org/Documentation/02-Kernel/04-API-references/03-Task-utilities/04-uxTaskGetStackHighWaterMark) depends on observed execution and fill patterns. Untouched reserved storage may hide demand. These estimates cannot establish a safe minimum allocation.

## Source and changes

Adapted from [mohitmishra786/low-level-dev-skills](https://github.com/mohitmishra786/low-level-dev-skills/tree/92ded2dd7e5bd291ad798571dfca5b226b229a2c/skills/embedded/freertos). Isolated task stack analysis from the firmware tutorial and replaced target operations with an offline trace review.
