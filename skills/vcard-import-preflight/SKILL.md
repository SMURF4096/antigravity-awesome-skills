---
name: vcard-import-preflight
description: "Inspect vCard 4.0 contact exports for folding, required properties and UID collisions before an address book migration."
category: productivity
technologies: ["vcard"]
risk: safe
source: https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/vcard
source_repo: ScaleDockHQ/scaledock-skills
source_type: community
upstream_commit: c19e46b24b84991a3a1100e353a31167d9646d1f
license: MIT
license_source: https://github.com/ScaleDockHQ/scaledock-skills/blob/c19e46b24b84991a3a1100e353a31167d9646d1f/LICENSE
license_attribution: "Adapted from ScaleDockHQ/scaledock-skills by ScaleDock. See LICENSE for terms."
author: ScaleDock
date_added: "2027-01-02"
tags: [vcard, import, preflight]
---

# Inspect a vCard export before migration

## When to Use

Diagnose lost names, split notes or duplicate contacts in a vCard 4.0 export before importing it into a new address book.

## Prerequisites

Use an authorized local byte stream. Avoid uploading records or following PHOTO and URL properties. Refer to cards by ordinal and return only property names, positions and aggregate counts. Never import, merge or delete contacts during review.

## Procedure

1. Check CRLF boundaries and measure physical lines in octets excluding the terminator. Flag lines over 75 octets as a portability warning. Preserve line offsets for diagnostics.
2. Unfold before decoding values by removing CRLF and exactly one following space or tab on continuation lines. Report orphan continuations. Decode as UTF-8 and flag split multi-byte characters at fold boundaries even if unfolding recovers them.
3. Parse content lines with a vCard-aware reader. Respect quoted parameters, group prefixes and escaped delimiters. Separate cards with BEGIN:VCARD and END:VCARD. Detect nested or incomplete cards. Require VERSION:4.0 immediately after BEGIN and at least one FN. Do not substitute N for FN.
4. Compare parsed UID values across cards without lowercasing opaque identifiers. Report repeated UIDs as review candidates. A missing UID is allowed. Equal formatted names alone do not identify a person. Keep unknown extensions intact.
5. Reconcile card counts, malformed records, version mismatches, fold warnings and duplicate groups. For an authorized round-trip export compare decoded fields and record counts independently of folding.

## Examples

A physical line ending in FN:Mar followed by a line beginning with one space and ia yields Maria. Two leading spaces preserve one space in the value. Two cards named Maria with distinct UIDs remain separate. A 76-octet note is a warning, while an absent FN is a required-field issue.

## Limitations

[RFC 6350](https://www.rfc-editor.org/rfc/rfc6350) describes version 4.0. Separate earlier versions before applying these rules. Vendor deduplication and extension support vary.

## Source and changes

Adapted from [ScaleDockHQ/scaledock-skills](https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/vcard). Narrowed the format review to offline contact migration and added redacted duplicate handling.
