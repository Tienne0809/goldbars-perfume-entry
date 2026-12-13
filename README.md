# Citrus Rose — DIY Inspired-By Perfume Recipe

[![make.fun](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/Tienne0809/goldbars-perfume-entry/rank.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/Tienne0809/goldbars-perfume-entry/reward.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

A small deterministic program that writes one short, original DIY perfume
recipe to `entry.txt`. The blend is inspired by the publicly listed notes of
Coco Mademoiselle — Sicilian orange and bergamot on top; May rose, jasmine,
and lychee in the heart; patchouli, vetiver, vanilla, and white musk in the
base — but it is an original beginner recipe, not a copy of any commercial
formula. It uses ordinary fragrance/essential oils, perfumer's alcohol (or
190-proof vodka), and household equipment: a 10 ml glass spray bottle and a
pipette or small funnel.

## Run

```sh
bun main.ts
```

This writes the recipe to `/output/entry.txt`. If `/output` is not writable,
it falls back to `./output/entry.txt`. The output is deterministic: the same
990 characters on every run, with no input files and no network access.

## License

MIT — see [LICENSE](LICENSE).
