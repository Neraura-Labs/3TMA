# 3TMA — Horror Audio Library Catalog

This catalog is a sourcing and production guide. It does **not** contain, mirror, or redistribute third-party audio files.

The audio direction for 3TMA is grounded in real recordings and human performances. Do not add generated speech, synthetic horror effects, oscillator/noise-based substitutes, or unverified "AI-free" claims to the production library.

## Source libraries

### 1. Sonniss — GDC Game Audio Bundles

- 2026 bundle: https://gdc.sonniss.com/
- Previous bundle archive: https://sonniss.com/gameaudiogdc/
- Current bundle licence: https://sonniss.com/gdc-bundle-license/

**Use for:** recorded and professionally designed game SFX, environmental beds, Foley, impacts, doors, movement, creature textures, weather, machinery, and other production effects. Inspect individual track descriptions; the bundle is multi-vendor and not every sound should automatically be described as a raw field recording.

**Important licence handling:**
- The GDC bundle licence permits personal and commercial projects, including games and interactive projects, subject to its terms.
- Do not publish, redistribute, sublicense, or supply raw sounds as a sound library, pack, template, or SDK.
- Keep the downloaded archive and applicable licence version with private production records.
- The licence version in force on the download date governs that download. Re-check the official licence before each new download/release.
- The licence prohibits using these sounds for AI training.
- Do not commit Sonniss source WAVs/archives to this public repository. Package only as permitted within the finished game build.

### 2. Alesia-Davina — Free Sound Library

- Library: https://alesiadavina.com/

**Candidate use:** human vocal material, whispers, breaths, ghost/witch/possessed-character performances, cries, and other character-led sounds.

Before selecting any file, inspect its individual download page and current licence. Confirm commercial game use, modification rights, redistribution-in-project conditions, attribution requirements, and whether the recording is a human performance. Do not rely on a general homepage claim as a substitute for the applicable licence.

### 3. Mixkit — Horror Sound Effects

- Horror category: https://mixkit.co/free-sound-effects/horror/
- Licence information: https://mixkit.co/license/

**Candidate use:** supplementary ambience and transitional effects only, after checking the licence for the specific asset and confirming it meets the project's real-recording requirement. Do not assume every item is a raw recording or human performance.

## Production taxonomy

Use these categories when reviewing source track lists and selecting files. These are target categories, not claims that every category has already been sourced.

| Category | Target material |
| --- | --- |
| Atmosphere | Real room tone, empty-building ambience, wind, rain, thunder, distant city/night ambience |
| Apartment / house Foley | Door handles, hinges, locks, keys, knocks, window movement, furniture, floor creaks |
| Movement | Footsteps by surface, slow approach, retreat, running, dragging, stairs |
| Human presence | Close/far breathing, whispers, sobbing, gasps, restrained screams, natural vocal reactions |
| Entity / apparition | Human-performed vocalisations, distant calls, layered but non-synthetic performances |
| Ritual / curse | Human murmurs, spoken ritual phrases, objects handled on a surface, fire and room ambience |
| Radio / recording | Real radio tuning, static recordings, interference, playback clicks, degraded recorded speech |
| Body / tension | Recorded heartbeat, breathing, pulse-like physical Foley, cloth and movement |
| Impact / scare | Real object impacts, door slams, sudden knocks, falls, glass/object movement |
| Transitions | Natural room-tone changes, electrical switch clicks, silence/dropouts captured or edited from recordings |

## Suggested private project layout

Keep licensed source archives outside the public repository. After selection and licence review, place approved, optimized game-ready files in a private asset location or approved deployment storage.

~~~text
assets/audio/
├── README.md                 # Voice direction and recording requirements
└── library/
    └── CATALOG.md            # This catalog; no third-party audio files

private-audio-library/        # Keep outside public Git
├── source-archives/
├── reviewed/
│   ├── ambience/
│   ├── apartment-foley/
│   ├── movement/
│   ├── human-voices/
│   ├── entities/
│   ├── ritual/
│   ├── radio/
│   ├── body/
│   └── impacts/
└── manifests/
    └── audio-licences.csv
~~~

Do not create empty audio files or placeholders. A category becomes an in-game asset only after a real file has been selected, checked, converted if needed, and tested in the browser.

## Required asset manifest

Record one row per selected sound:

| Field | Meaning |
| --- | --- |
| asset_id | Stable internal name |
| filename | Exact selected filename |
| category | One taxonomy category above |
| source_url | Original source/download page |
| creator | Recording creator / library publisher |
| licence_name | Exact licence name |
| licence_url | URL to the applicable licence |
| download_date | Date the file was obtained |
| commercial_use | Confirmed / not confirmed |
| modification | Confirmed / not confirmed |
| attribution | Required text, or "not required" |
| human_recording_verified | Yes / no / unclear |
| notes | Restrictions, edit history, and implementation notes |

If any required permission is unclear, mark the asset **HOLD — DO NOT SHIP** until verified.

## 3TMA recording and integration rules

1. Prefer dry, isolated WAV masters where available; preserve the untouched source master.
2. Create optimized OGG/MP3 derivatives only after approval, and record conversion settings.
3. Use real Egyptian Arabic performers for all Operator dialogue. Maintain one consistent performer and character identity.
4. Do not use audio taken from Sijjin or any other film. Use independent, properly licensed recordings.
5. No synthetic voice fallback. If a required human recording is missing, keep that line silent or block the scene from release until recorded.
6. Avoid random playback. Trigger each sound from a deliberate story event, player choice, proximity cue, or authored timing.
7. Test playback and unlock behavior on desktop and mobile browsers, including slow connections and missing-file failure.
8. Keep dialogue intelligible; mix effects below speech and avoid excessive loudness or clipping.
9. Never mark an asset "real recorded" until its source and recording nature have been checked.

## Current sourcing status

- Sonniss GDC: source library identified; individual tracks still need selection and licence-record capture.
- Alesia-Davina: candidate source identified; individual files and licence terms still need verification.
- Mixkit: optional candidate source; individual files and licence terms still need verification.
- Egyptian Arabic Operator recordings: pending human performer recording.
- No new audio files are included by this catalog commit.


## First-wave candidate shortlist

These are specific source entries identified from the publishers' own pages/track list. They are **candidates, not yet approved in-game assets**: listen to the full WAV after download, reject anything that sounds synthetic or unsuitable, and record the download date and licence version before integration.

### Alesia-Davina — human-performed horror recordings

The publisher states that every file is recorded, performed, and produced by Alesia-Davina, with no AI-generated audio or voice cloning. The library offers WAV at 44.1 kHz / 16-bit. Its licence allows commercial game use and shipping audio inside the finished game, but forbids redistributing the audio files as a library/pack and forbids AI training or voice cloning.

| Candidate | Duration | Intended use | Source |
| --- | ---: | --- | --- |
| Agitated Ghost Breath Sound Effect — Sharp Eerie Inhale | 0:17 | Presence close behind the participant; short proximity event | https://alesiadavina.com/category/ghostly-breaths/ |
| Deep Ghostly Breath Sound Effect Female Ghost Audio | 0:17 | Distant breath response in a quiet room | https://alesiadavina.com/category/ghostly-breaths/ |
| Ghostly Exhalations at Intervals — Female Ghost Breath SFX | 0:15 | Sparse breath pattern behind a door | https://alesiadavina.com/category/ghostly-breaths/ |
| Ghostly Breath Sound Effect, Slowly Building Breath | 0:12 | Gradual tension rise before a story reveal | https://alesiadavina.com/category/ghostly-breaths/ |
| Beast Breathing — Dark Monster Ambience SFX | 0:39 | Low-level nonverbal entity presence; use sparingly | https://alesiadavina.com/sound/beast-breathing-dark-monster-ambience-sfx/ |
| Agitated Female Ghost Wail — Paranormal Sound Effect | 0:05 | One-shot apparition reveal; not a constant ambience | https://alesiadavina.com/sound/agitated-female-ghost-wail-paranormal-sound-effect/ |

**Important:** the beast-breathing entry is described by its publisher as a processed monster sound. It is human-made/produced, but it is not a raw field recording. Keep it separate from the raw-Foley collection and use only if its sound matches the game's grounded audio direction.

Licence: https://alesiadavina.com/license/

### Sonniss GDC 2026 — Foley and horror-oriented candidates

The official 2026 track list identifies these exact sample filenames and their source libraries. These are professionally produced library assets; inspect the files and descriptions before deciding whether each is raw Foley or designed/processed sound.

| Candidate filename | Library | Suggested role | Source library |
| --- | --- | --- | --- |
| `PAPRMisc_Antique Books Slow Page Turns 6_344 Audio_Antiques - Books.wav` | Antique Books | Handling a discovered note/book | https://sonniss.com/sound-effects/antique-books/ |
| `METLMvmt_Tinkering Antique Lock_344 Audio_Antique Small Metals.wav` | Antique Small Metals | Close-up lock/ritual object Foley | https://sonniss.com/sound-effects/antique-small-metals/ |
| `COMTelph_Antique Telephone Pick Up & Drop Ear Piece_344 Audio_Antiques - Telephone_05.wav` | Antique Telephone | Receiver movement in the apartment | https://sonniss.com/sound-effects/antique-telephone/ |
| `WOODImpt_Wooden Hit, Dark, Heavy Hit, Vampire's Prison_344 Audio_Haunting Ambiences Vol 3.wav` | Haunting Ambiences Vol. 3 | Heavy wooden impact / door event | https://sonniss.com/sound-effects/haunting-ambiences-vol-3/ |
| `METLImpt_Metal Bangs, Metal Hits, Banging On Doors_344 Audio_Haunting Ambiences Vol 3.wav` | Haunting Ambiences Vol. 3 | Metal/door impact layer | https://sonniss.com/sound-effects/haunting-ambiences-vol-3/ |
| `FIRECrkl_Fire Crackling, Popping, Witch's Cauldron_344 Audio_Haunting Ambiences Vol 5.wav` | Haunting Ambiences Vol. 5 | Ritual/fire texture, only if natural-sounding | https://sonniss.com/sound-effects/haunting-ambiences-vol-5/ |
| `HMNBrth_Respirator, Specimen Breathing, Mad Scientist Lab_344 Audio_Haunting Ambiences Vol 5.wav` | Haunting Ambiences Vol. 5 | Breathing/respiration layer; audition for artificial design | https://sonniss.com/sound-effects/haunting-ambiences-vol-5/ |
| `AMBSubn_Electricity Hum, Lightbulb, Coil Pickup 01_344 Audio_East Coast America.wav` | East Coast America Vol. 1 | Electrical room tone / failing light | https://sonniss.com/sound-effects/east-coast-america-vol-1/ |

Official bundle track list: https://docs.google.com/spreadsheets/d/1MkoGwA6FfgNXhye9wLnY0gNLvjEp4H2iYXM1YxMI6Qs/edit?usp=sharing

Official bundle page and licence: https://gdc.sonniss.com/

## Acquisition status — first wave

- [ ] Download candidate WAVs from the source pages/bundles.
- [ ] Listen to every complete file; confirm recording character and reject synthetic/design-heavy items where they violate the brief.
- [ ] Save the applicable licence and download date in the private manifest.
- [ ] Keep source archives and raw WAVs outside this public Git repository.
- [ ] Only after approval, create optimized derivatives and map them to chapter events.
