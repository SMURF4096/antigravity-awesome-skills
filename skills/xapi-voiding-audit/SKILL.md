---
name: xapi-voiding-audit
description: "Reconstruct which xAPI 1.0.3 learning statements remain countable after voiding, replayed IDs and partial exports."
category: education
technologies: ["xapi", "json"]
risk: safe
source: https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/xapi
source_repo: ScaleDockHQ/scaledock-skills
source_type: community
upstream_commit: c19e46b24b84991a3a1100e353a31167d9646d1f
license: MIT
license_source: https://github.com/ScaleDockHQ/scaledock-skills/blob/c19e46b24b84991a3a1100e353a31167d9646d1f/LICENSE
license_attribution: "Adapted from ScaleDockHQ/scaledock-skills by ScaleDock. See LICENSE for terms."
author: ScaleDock
date_added: "2027-01-02"
tags: [xapi, voiding, audit]
---

# Reconcile voided xAPI statements

## When to Use

Investigate why a learning dashboard counts a completion that was later withdrawn or why replayed exports inflate totals.

## Prerequisites

Use a local xAPI 1.0.3 statement export with IDs, an export window, pagination evidence and the exact verb IRIs used for the metric. Exclude learner identifiers from reports. Do not submit statements or follow external links.

## Procedure

1. Record filters and whether the export includes voided targets. A normal statement query may omit them. Parse JSON with duplicate-key detection. Isolate records with absent IDs or malformed structures.
2. Index by statement UUID. Collapse exact replays for counting while preserving occurrence counts. Quarantine differing payloads under the same ID until server-added fields and provenance are understood.
3. Identify voiding statements by the exact verb id http://adlnet.gov/expapi/verbs/voided regardless of localized display. Require an object of type StatementRef and a target UUID. Collect these edges before changing any counts.
4. Resolve against the complete index, including later rows. Separate unavailable targets, conflicts and references to other voiding statements. A voiding statement cannot itself be voided. Multiple valid edges to one ordinary target remove it once.
5. Apply the metric's exact verb and activity filters to distinct ordinary statements. Report eligible before exclusions, known voided, retained, unresolved and duplicate rows. Keep voiding events out of completion counts. Mark totals provisional for partial exports.

## Examples

Using aliases for UUIDs, rows V→A, A, B and a replay of B contain two distinct completions. V voids A, leaving one. Another valid void of A leaves the same count. V→Z with Z outside the export is unresolved and must not subtract an unrelated completion.

## Limitations

The [xAPI data model](https://github.com/adlnet/xAPI-Spec/blob/master/xAPI-Data.md) does not determine an organization's completion policy. This analysis counts statements, not distinct learners, and cannot restore missing history.

## Source and changes

Adapted from [ScaleDockHQ/scaledock-skills](https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/xapi). Adapted statement identity and voiding checks to a local two-pass reconciliation.
