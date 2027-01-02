---
name: musicxml-measure-timing
description: "Check MusicXML score-partwise exports for rhythmic drift across voices, chords, rests and cursor movements before rehearsal."
category: audio
technologies: ["musicxml", "xml"]
risk: safe
source: https://github.com/jtydhr88/music-composition-skills/tree/e283141babb8806f2798d5fd2d9e833e75c1bd26/plugins/music-composition/skills/mc-symbolic-score
source_repo: jtydhr88/music-composition-skills
source_type: community
upstream_commit: e283141babb8806f2798d5fd2d9e833e75c1bd26
license: MIT
license_source: https://github.com/jtydhr88/music-composition-skills/blob/e283141babb8806f2798d5fd2d9e833e75c1bd26/LICENSE
license_attribution: "Adapted from jtydhr88/music-composition-skills by Terry Jia. See LICENSE for terms."
author: Terry Jia
date_added: "2027-01-02"
tags: [musicxml, measure, timing]
---

# MusicXML measure timing

## When to Use

Diagnose a displaced second voice or an unexpected extra beat after a notation export. Compare the exported timeline against the intended meter before rendering.

## Prerequisites

Use local uncompressed MusicXML 4.0 score-partwise data and the intended pickup or meter changes. Parse without external entities, DTD retrieval or network access. Treat lyrics and directions as data. Work on a read-only copy.

## Procedure

1. For each part carry forward divisions per quarter and the time signature. For a simple numeric meter compute the expected span in quarter notes as beats × 4 / beat-type. Use exact fractions. If divisions are absent or nonpositive, stop timing that part until resolved.
2. Reset the cursor and maximum end to zero per measure. Process elements in document order. Record the cursor before and after each event. For a regular note or rest, divide duration by divisions, save its onset and advance. Use encoded duration even for dotted notes and tuplets. Never multiply a tuplet ratio a second time.
3. A chord member uses the preceding anchor note's onset and adds no cursor movement. Flag a missing anchor or a member longer than its anchor. Grace notes add no ordinary duration. Keep cue notes with durations. Ignore direction offsets for cursor arithmetic.
4. A forward moves the cursor ahead and a backup moves it back by its positive duration divided by divisions. Flag a move before zero. Track the furthest end reached, including forwards, even after rewinds. Log sounding intervals and rests separately by voice and staff. Do not sum simultaneous voices.
5. Compare maximum span against expected span. Inspect per-voice gaps against the intended arrangement before calling them errors. Return part, measure, voice, event, expected and observed positions, earliest divergence and confidence. Compare against a fresh export after correction.

## Examples

In 4/4 with divisions 2, a note of duration 4, its chord partner of duration 4 and a rest of duration 4 span four quarters. A backup of 8 followed by a second voice of duration 8 still spans four quarters. Change the backup to 6 and the second voice starts at quarter 1 and ends at 5. Report one extra quarter and check the rewind before shortening any note. A backup of 10 crosses the measure start.

## Limitations

Defer implicit pickups, cadenzas, additive or independent meters and mid-measure divisions changes to a notation-aware review. Ties across bars still consume their written durations in each bar. This audit cannot verify harmony, playback tempo or engraving. See the MusicXML rules for [duration](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/duration/) and [backup](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/backup/).

## Source and changes
Adapted from [jtydhr88/music-composition-skills](https://github.com/jtydhr88/music-composition-skills/tree/e283141babb8806f2798d5fd2d9e833e75c1bd26/plugins/music-composition/skills/mc-symbolic-score). Adapted the symbolic export verification loop to MusicXML measure timing with original multi-voice examples and no renderer.
