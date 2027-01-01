# The Last Ticket · Lyric Studio (workflow templates)

`The_Last_Ticket_Director.html` is a single-file vertical (9:16) lyric studio.
Open it in a browser. No build step or server is needed.

## What the workflow templates do

The **Template** selector changes the whole scene: character, movement,
environment, lighting, camera framing, and caption colours.

| Template | Character | Movement | Environment / light |
| --- | --- | --- | --- |
| Train ride · Solo commuter | Coat, scarf, backpack, ticket | `window_gaze` (rail vibration sway) | Train carriage, golden hour |
| Beach holiday · Carefree traveler | Sun hat, sunglasses, breezy shirt | `breeze_stroll` (wide arm sway, hip bob) | Beach, bright sun |
| Neon dance party · Club dancer | Headphones, visor, neon-trimmed jacket | `beat_groove` (beat-driven knee bounce, arm pumps) | Neon city, strobe |
| College days · Notebook student | Hoodie, bag, notebook, pen | `desk_nod` (syllable head nod, pen tap) | Classroom, daylight |

Two optional overrides sit next to the Template selector:

- **Character**: Auto / Commuter / Vacationer / Dancer / Student
- **Movement**: Auto / Window Gaze / Breeze Stroll / Beat Groove / Desk Nod

`Auto` follows the selected template.

## Main functions

- `WORKFLOW_TEMPLATES` — the four presets.
- `buildCharacter(archetype, palette, props)` — builds the body rig, outfit, and props.
- `applyChoreography(style, t, bpm, beatEnergy, lyricActive)` — animates the rig.
- `applyWorkflowTemplate(templateKey)` — swaps character, movement, environment,
  lighting, and camera together.

## Unchanged features

Audio playback, waveform seeking, lyric sync and Edit/Sync dialogs, MP4/WebM
recording, and the responsive 9:16 layout stay the same. The embedded MP3 is
kept byte-for-byte.

`The_Last_Ticket_Director.html` is built by GitHub Actions from
`last-ticket-source/The_Last_Ticket_Fixed.html` plus `workflow_patch.js`
(see `apply_workflow_patch.py`).
