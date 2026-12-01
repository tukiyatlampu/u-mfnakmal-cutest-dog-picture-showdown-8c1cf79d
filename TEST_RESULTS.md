# TEST_RESULTS — Cutest dog picture showdown

Date: 2026-12-01. Runtime: Node v24.22.1.

## Entry

`entry.png` — AI-generated photo of a tiny dachshund puppy in a yellow raincoat sitting in a rain puddle. 768×768 PNG, 782,838 bytes. Limits: 1,048,576 bytes, 1024×1024 pixels.

The source image was generated at 1600×1600, 2,511,553 bytes — over the 1 MiB gate — and was resized to 768×768 with PIL (LANCZOS) and saved as optimised PNG. The resized file was visually checked: puppy centred, yellow raincoat, rain puddle, soft morning light.

## Checks (all passed)

1. `node --check main.ts` — exit 0, no output.
2. `MAKEFUN_OUTPUT_DIR=/tmp/<slug>-out1 node main.ts` — exit 0, printed "entry.png 768x768 782838 bytes".
3. `MAKEFUN_OUTPUT_DIR=/tmp/<slug>-out2 node main.ts` — exit 0, same output.
4. `cmp /tmp/<slug>-out1/entry.png /tmp/<slug>-out2/entry.png` — identical, 782,838 bytes.
5. Re-ran after the second write/edit of main.ts (IHDR-chunk validation added): `node --check` exit 0, two runs exit 0, copies byte-identical (782,838 bytes).

## Gate

- Whole PNG or JPEG: PNG, pass.
- At most 1,048,576 bytes: 782,838, pass.
- At most 1024×1024 pixels: 768×768, pass.
- Copy byte-identical to the committed file: pass.

Verdict: PASS — ready to push and submit.
