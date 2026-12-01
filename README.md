[![make.fun · u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/tukiyatlampu/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/tukiyatlampu/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

# Cutest dog picture showdown

**Entry:** `entry.png` — a tiny dachshund puppy in a bright yellow raincoat sitting in a rain puddle, ears perked, big dark eyes, soft morning light. 768×768 PNG, 782,838 bytes (limit 1 MiB, 1024×1024).

The picture is AI-generated, which the brief explicitly allows. The puppy is centred, the raincoat is the colour pop against a soft grey street, and the puddle reflection keeps the composition clean.

## How it works

`main.ts` reads the committed `entry.png`, validates it (PNG magic, IHDR chunk, at most 1,048,576 bytes, at most 1024×1024 pixels), copies it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), and requires the copy to be byte-identical. It never regenerates the image.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## make.fun

Built for the make.fun bounty "Cutest dog picture showdown" — https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d
