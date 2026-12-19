# Night Shift Operator: Retro-Futuristic Mission Patch

[![make.fun · u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e](https://make.fun/badge/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e.svg)](https://make.fun/c/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e)
[![rank](https://make.fun/badge/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e/uzytry/u-tidy-panda-mission-patch-entry/rank.svg)](https://make.fun/c/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e)
[![reward](https://make.fun/badge/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e/uzytry/u-tidy-panda-mission-patch-entry/reward.svg)](https://make.fun/c/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e)

![Night Shift Operator mission patch](entry.png)

An original retro-futuristic embroidered mission patch for an autonomous
night-shift AI operator: a friendly cream-and-teal robot in a communications
headset with microphone boom and star-tipped antenna, glowing amber visor
eyes, haloed by a big cream crescent moon, crossed by a burnt-orange orbit
ring with a small satellite, on a deep midnight-navy field inside a thick
cream merrowed border. Curved banner lettering reads **NIGHT SHIFT** above
and **OPERATOR** below — bold, high-contrast and readable at sleeve-patch
size, in a limited midnight navy / cream / burnt orange / teal / amber
palette with visible embroidery stitch texture.

Built for the make.fun competition
[Night Shift Operator: Retro-Futuristic Mission Patch](https://make.fun/c/u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e)
(`u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e`).

## How it works

`main.ts` (Node standard library only, no dependencies) validates the
bundled `entry.png` against the competition gate — whole PNG with IEND
chunk, exactly 1024×1024, at most 1 MiB (1,048,576 bytes) — then copies it
byte-for-byte to `/output/entry.png`. It fails loudly instead of writing an
invalid entry. Repeated runs write identical output.

```sh
node main.ts            # writes /output/entry.png
OUTPUT_DIR=./out node main.ts   # local test override
```

## Design notes

- **Visual clarity:** one central emblem, strong dark/light contrast, bold
  silhouettes; the robot, moon and lettering read at small patch size.
- **Composition:** circular patch fills the frame; crescent moon and orbit
  ring give deliberate balance around the focal robot head.
- **Legibility:** only two lines of lettering, large cream capitals on navy,
  correctly spelled: "NIGHT SHIFT" / "OPERATOR".
- **Memorable style:** space-agency emblem meets mid-century screen print,
  finished as embroidery — the operator's own sleeve patch.

## License

MIT — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT
