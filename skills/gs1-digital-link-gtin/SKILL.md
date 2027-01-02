---
name: gs1-digital-link-gtin
description: "Compare uncompressed GS1 Digital Link product URLs with catalog GTINs while retaining leading zeros and checking digit integrity."
category: supply-chain
technologies: ["gs1-digital-link"]
risk: safe
source: https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/gs1-digital-link
source_repo: ScaleDockHQ/scaledock-skills
source_type: community
upstream_commit: c19e46b24b84991a3a1100e353a31167d9646d1f
license: MIT
license_source: https://github.com/ScaleDockHQ/scaledock-skills/blob/c19e46b24b84991a3a1100e353a31167d9646d1f/LICENSE
license_attribution: "Adapted from ScaleDockHQ/scaledock-skills by ScaleDock. See LICENSE for terms."
author: ScaleDock
date_added: "2027-01-02"
tags: [gs1, digital, link, gtin]
---

# Reconcile product GTINs in GS1 Digital Link URLs

## When to Use

Compare decoded retail QR URLs with a product master before a label review. Scope the comparison to uncompressed numeric application identifier 01 in the path.

## Prerequisites

Use local decoded URI strings and a catalog export retaining identifiers as text. Confirm the expected URI syntax version and product packaging level. Do not visit URLs, follow redirects, change listings or print labels.

## Procedure

1. Parse each absolute web URI offline. Separate path, query and fragment before examining values. Locate the product key after any known resolver stem. Require one unambiguous 01 path segment and following value. Quarantine ambiguous stems, encoded separators and compressed syntax.
2. For the current 14-digit profile require exactly 14 ASCII digits in the URI value. Flag shorter legacy forms separately. Do not silently repair malformed links. Accept catalog strings of length 8, 12, 13 or 14 and left-pad with zeroes to 14. Reject floats, scientific notation and lost precision.
3. Check each identifier independently. Exclude the last digit, then multiply payload digits from right to left by alternating weights 3 and 1 starting with 3. The expected last digit is (10 minus the sum modulo 10) modulo 10.
4. Compare valid normalized strings at the same packaging level. Preserve other qualifiers separately. Different lots can share a GTIN. A serial, lot or query parameter cannot replace the primary key.
5. Report row number, syntax status, digit status, normalized match and catalog multiplicity. Mask unrelated serials and query values. Route multiple product matches to master-data review.

## Examples

The catalog value 4006381333931 normalizes to 04006381333931. A path /01/04006381333931 matches. Changing its final digit to 2 fails the check. A query containing 01 without a product path fails this profile even when the number is valid.

## Limitations

[GS1 Digital Link URI syntax](https://ref.gs1.org/standards/digital-link/uri-syntax/) includes other identification keys. Correct digits cannot verify brand ownership, product authenticity, resolver availability or QR print quality.

## Source and changes

Adapted from [ScaleDockHQ/scaledock-skills](https://github.com/ScaleDockHQ/scaledock-skills/tree/c19e46b24b84991a3a1100e353a31167d9646d1f/skills/gs1-digital-link). Focused the URI review on product identity reconciliation with an offline check digit example.
