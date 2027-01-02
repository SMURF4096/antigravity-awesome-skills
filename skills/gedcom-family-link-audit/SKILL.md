---
name: gedcom-family-link-audit
description: "Audit reciprocal individual and family links in GEDCOM 7 genealogy exports while preserving uncertain relationships and privacy."
category: research
technologies: ["gedcom"]
risk: safe
source: https://github.com/lukeramsden/gedcom-agent-skill/tree/266e5032ddc0a7ff526e0201050ff2cf7921a150/skills/gedcom
source_repo: lukeramsden/gedcom-agent-skill
source_type: community
upstream_commit: 266e5032ddc0a7ff526e0201050ff2cf7921a150
license: MIT
license_source: https://github.com/lukeramsden/gedcom-agent-skill/blob/266e5032ddc0a7ff526e0201050ff2cf7921a150/LICENSE
license_attribution: "Adapted from lukeramsden/gedcom-agent-skill by Luke Ramsden. See LICENSE for terms."
author: Luke Ramsden
date_added: "2027-01-02"
tags: [gedcom, family, link, audit]
---

# Audit GEDCOM family links

## When to Use

Check whether a family tree export preserved relationships after a migration. Separate broken pointers from unresolved historical evidence.

## Prerequisites

Use an authorized local GEDCOM 7 text export. Confirm the header version. Keep records private, use temporary aliases in reports and exclude names, locations, dates and notes. Do not open linked media, resolve remote identifiers or edit records.

## Procedure

1. Read records by level, preserving line numbers. Index level-zero INDI and FAM records by complete cross-reference ID. Quarantine duplicates. Stop interpretation for malformed hierarchy jumps until the parent is clear.
2. Collect direct family links only. An INDI.FAMC points toward a FAM containing the person as CHIL. An INDI.FAMS pairs with a FAM.HUSB or FAM.WIFE pointer. Keep nested event references separate. Preserve pedigree and status qualifiers.
3. For each non-void pointer distinguish missing ID, ambiguous ID and wrong record type. Keep explicit void placeholders separate from unresolved references. Do not turn a placeholder into a person.
4. Compare the two directions as sets of person, family and role. Also retain counts to expose repeated edges. Check from families back to individuals so a family-only link cannot escape detection. Defer disputed or exceptional claims for contextual review.
5. Return counts by defect, source line and masked endpoints. Identify the expected inverse without inferring which record is correct. Compare with the pre-migration export if available and rerun after an independently approved correction.

## Examples

I1 lists F1 as FAMC, but F1 lists only I2 as CHIL. If I2 has no FAMC, report two one-sided links. A second family for I1 may represent adoption and is not by itself a duplicate. A FAMS pointing to an INDI record is a type error.

## Limitations

A reciprocal link in [GEDCOM 7](https://gedcom.io/specifications/FamilySearchGEDCOMv7.html) establishes structural agreement. It cannot prove ancestry, parentage, gender or the truth of a claim. Earlier versions and vendor extensions require their own rules.

## Source and changes

Adapted from [lukeramsden/gedcom-agent-skill](https://github.com/lukeramsden/gedcom-agent-skill/tree/266e5032ddc0a7ff526e0201050ff2cf7921a150/skills/gedcom). Converted reciprocal link checks into a read-only graph review without the Perl editor.
