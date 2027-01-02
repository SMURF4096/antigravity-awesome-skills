---
name: qti-answer-key-audit
description: "Compare a QTI 2.1 single-choice export with its approved question bank to detect scoring drift before LMS import."
category: education
technologies: ["qti", "xml"]
risk: safe
source: https://github.com/andreums/qti-question-bank-generator-skill/tree/d05bc73b4f164b510521ec369b0c59b2850852a3
source_repo: andreums/qti-question-bank-generator-skill
source_type: community
upstream_commit: d05bc73b4f164b510521ec369b0c59b2850852a3
license: Apache-2.0
license_source: https://github.com/andreums/qti-question-bank-generator-skill/blob/d05bc73b4f164b510521ec369b0c59b2850852a3/LICENSE
license_attribution: "Adapted from andreums/qti-question-bank-generator-skill by andreums. See LICENSE for terms."
author: andreums
date_added: "2027-01-02"
tags: [qti, answer, key, audit]
---

# Compare a QTI answer key with its source bank

## When to Use

Review a single-choice quiz export after shuffling options, converting a bank or changing LMS. Identify a changed correct answer even when every XML file parses.

## Prerequisites

Use an approved bank with item IDs, stable choice IDs, correct choices and expected scores, plus local QTI 2.1 assessmentItem XML and an export ID map if identifiers changed. Disable external entities and network resolution. Keep answer keys private. Do not upload or publish the quiz.

## Procedure

1. Index items on both sides. Report duplicate IDs before joining. List omissions and additions separately. Require a reviewed crosswalk for regenerated IDs. Display order and option letters are unreliable.
2. Match each choiceInteraction responseIdentifier to exactly one responseDeclaration. For this profile require single cardinality, identifier base type, maxChoices of one and one correctResponse value. Route other profiles to separate review.
3. Build the set of unique simpleChoice identifiers in the interaction. Confirm the declared key resolves once. Compare the mapped ID and visible choice content to the approved answer. Flag reordered content under unchanged IDs. Defer media or math that cannot be compared reliably.
4. Inspect responseProcessing. For the standard match_correct template trace a correct and an incorrect selection to the expected binary scores. With custom processing, mapping or missing rules, report scoring unverified until evaluated independently.
5. Return counts of matched, changed, missing and unsupported items. Include restricted item IDs and the first failing stage. Keep pedagogical correctness and actual LMS behavior as separate review outcomes.

## Examples

Bank Q7 assigns blue to B and red to A. XML presents B before A and selects B. Order alone is fine. If B now labels red, flag content drift even though the key still resolves. A key C with only A and B is a dangling identifier. A partial-credit item is outside this profile.

## Limitations

The [QTI 2.1 implementation guide](https://www.imsglobal.org/question/qtiv2p1/imsqti_implv2p1.html) covers interactions beyond this comparison. Passing this check does not demonstrate package validity or a successful LMS import.

## Source and changes

Adapted from [andreums/qti-question-bank-generator-skill](https://github.com/andreums/qti-question-bank-generator-skill/tree/d05bc73b4f164b510521ec369b0c59b2850852a3). Adapted bank traceability into an independent answer key comparison without the upstream generator.
