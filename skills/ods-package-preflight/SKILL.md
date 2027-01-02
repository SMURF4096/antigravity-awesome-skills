---
name: ods-package-preflight
description: "Inspect ODS spreadsheet ZIP layout, mimetype bytes, manifest entries and spreadsheet root before LibreOffice import."
category: spreadsheet-processing
technologies: ["ods", "zip", "xml"]
risk: safe
source: https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/opendocument
source_repo: ScaleDockHQ/scaledock-skills
source_type: community
upstream_commit: c19e46b24b84991a3a1100e353a31167d9646d1f
license: MIT
license_source: https://github.com/ScaleDockHQ/scaledock-skills/blob/c19e46b24b84991a3a1100e353a31167d9646d1f/LICENSE
license_attribution: "Adapted from ScaleDockHQ/scaledock-skills by ScaleDock. See LICENSE for terms."
author: ScaleDock
date_added: "2027-01-02"
tags: [ods, package, preflight]
---

# Inspect an ODS interchange package

## When to Use

Diagnose a spreadsheet rejected by a recipient before attempting a resave that might conceal the cause. This profile covers ordinary unencrypted ODF 1.3 spreadsheets.

## Prerequisites

Use a local ODS copy, a ZIP inspector showing local headers and a namespace-aware XML reader with external entities and network access disabled. Set member count, expanded size and compression ratio limits. Never launch macros, recalculate formulas or extract the archive to disk.

## Procedure

1. Inspect the archive directory and local headers. Stop on duplicate member names, unsafe paths, conflicting metadata or size limits. Report encrypted items as unsupported. Expect stored or deflated members.
2. Check the first local member is mimetype, stored without compression and without an extra field. Its exact bytes should be application/vnd.oasis.opendocument.spreadsheet with no BOM or trailing newline. File extension alone is insufficient.
3. Read META-INF/manifest.xml and index file-entry elements by full-path. Compare the root entry / media type with mimetype. For ordinary payload files outside META-INF/ except mimetype, compare names in both directions. Separate directory entries and embedded subdocuments before flagging unmatched paths.
4. Require content.xml for this interchange profile. Resolve namespace URIs independently of prefix spelling. Verify document-content contains body and spreadsheet in the office namespace. Record the version and the number of direct table elements in the table namespace without expanding repeated cells.
5. Report the first failing layer, observed member, expected property and evidence. Keep security stops separate from format discrepancies. Compare against a new export without modifying either file.

## Examples

An archive begins with compressed mimetype and has an otherwise readable sheet. Report a packaging defect. A stored first member with a final newline also fails the byte comparison. If the manifest lists Pictures/a.png but the file is absent, identify a missing resource even when the spreadsheet root passes.

## Limitations

This subset of [ODF package checks](https://docs.oasis-open.org/office/OpenDocument/v1.3/os/part2-packages/OpenDocument-v1.3-os-part2-packages.html) cannot establish formula accuracy, signature validity or rendering fidelity. Flat XML spreadsheets require another procedure.

## Source and changes

Adapted from [ScaleDockHQ/scaledock-skills](https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/opendocument). Specialized OpenDocument packaging checks for a local unencrypted ODS interchange profile.
