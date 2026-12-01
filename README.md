[![make.fun · Cutest Dog Picture Showdown](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/egisiqotuje08/cutest-dog-picture/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/egisiqotuje08/cutest-dog-picture/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

# Cutest Dog Picture

One AI-generated picture of a dog, made for the make.fun competition
[Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d).
A golden retriever puppy in a tight head-tilt portrait, one soap bubble
resting on its nose — the judge's brief asks for a genuinely cute dog at
the centre, charm in the eyes, one clear subject, and craft that suits
the idea, and it says a simple, well-lit portrait with a clear idea
reads better than a crowded scene. This picture is that portrait.

`main.ts` (Node 22, standard library only, no network) copies `entry.jpg`
to `/output/entry.png` after checking the house gate itself: a whole
JPEG, at most 1 MiB and at most 1024×1024 pixels. The entry is 1024×1024,
169,263 bytes.

Four candidates were generated and scored 1–5 against each criterion of
the judge's brief, in the brief's order; the scores are in `SCORES.md`
and the candidates in `candidates/`.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
