---
name: ro-crate-inventory
description: "Reconcile an RO-Crate 1.2 metadata graph with a local research dataset inventory and separate missing files from external references."
category: research
technologies: ["ro-crate", "json-ld"]
risk: safe
source: https://github.com/stain/ro-crate-skills/tree/05219a20c5d206c89952ddbce09fb748fd1d5af2/skills/ro-crate-consume
source_repo: stain/ro-crate-skills
source_type: community
upstream_commit: 05219a20c5d206c89952ddbce09fb748fd1d5af2
license: Apache-2.0
license_source: https://github.com/stain/ro-crate-skills/blob/05219a20c5d206c89952ddbce09fb748fd1d5af2/LICENSE
license_attribution: "Adapted from stain/ro-crate-skills by Stian Soiland-Reyes and contributors. See LICENSE for terms."
author: Stian Soiland-Reyes and contributors
date_added: "2027-01-02"
tags: [ro, crate, inventory]
---

# Reconcile an RO-Crate inventory

## When to Use

Check a research handoff for missing payloads, unlisted data and references that require separate access before analysis.

## Prerequisites

Use a local RO-Crate 1.2 metadata descriptor and an authorized relative file inventory. Parse JSON without fetching contexts. Do not open payloads, follow symlinks, execute workflows or resolve remote resources.

## Procedure

1. Inspect the declared context and profile. Scope this procedure to compact JSON-LD using standard RO-Crate terms. Index graph nodes by @id, recording collisions before any lookup. Unknown aliases need context-aware review.
2. Locate the ro-crate-metadata.json descriptor. Follow its about reference to a uniquely identified Dataset. Record the dataset name and declared license. An absolute root needs a verified mapping to the local inventory.
3. Traverse hasPart from the root using a visited set. Preserve each parent edge even when a file is shared. Distinguish a missing graph node from a described file missing on disk. Keep contextual entities such as authors outside the file count.
4. Partition identifiers into safe relative files, nested datasets, external resources and unresolved values. Resolve URI encoding once per path component. Quarantine traversal, encoded separators, ambiguous mappings and links outside the root. Preserve case.
5. Compare distinct local file IDs with inventory entries. Separate the descriptor and preview from payloads. Report listed and present, missing locally, unlisted, external and unresolved counts. Show a parent path for each discrepancy.

## Examples

The root links to data/ and a remote dataset. The nested dataset lists a.csv and b.csv under data/. Disk contains data/a.csv and data/c.csv. Report one present, one missing, one unlisted and one external. A second edge to data/a.csv does not increase the payload count.

## Limitations

[RO-Crate root metadata](https://www.researchobject.org/ro-crate/specification/1.2/root-data-entity.html) can describe resources outside the package. Unlisted files warrant investigation. This inventory does not verify fixity, licensing or scientific reproducibility.

## Source and changes

Adapted from [stain/ro-crate-skills](https://github.com/stain/ro-crate-skills/tree/05219a20c5d206c89952ddbce09fb748fd1d5af2/skills/ro-crate-consume). Focused crate consumption on local inventory reconciliation. Upstream background documents, icon and software are excluded.
