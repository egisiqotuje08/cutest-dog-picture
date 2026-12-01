# Candidate scores — Cutest Dog Picture Showdown

Four AI-generated candidates were scored 1–5 against each criterion of the
house judge's brief (z-ai/glm-5.3-flash, pairwise), in the brief's order,
most important first:

1. It puts a genuinely cute dog at the centre.
2. Charm of the dog itself: an expression, pose or eyes that make someone smile.
3. Composition: one clear subject, an intentional framing, nothing distracting.
4. Craft of the image: light, colour, texture and finish that suit the idea.
5. Originality: a fresh idea or setting rather than a stock cute-dog image.

| Candidate | 1 Centre | 2 Charm | 3 Composition | 4 Craft | 5 Originality | Total |
|---|---|---|---|---|---|---|
| dog-bubble-nose (golden puppy, bubble on nose) | 5 | 5 | 5 | 5 | 4 | **24** |
| dog-corgi-boot (corgi in a yellow rain boot) | 5 | 5 | 4 | 5 | 3 | 22 |
| dog-blanket-burrito (dachshund in a knit blanket) | 5 | 4 | 4 | 5 | 3 | 21 |
| dog-duck-herder (border collie, three rubber ducks) | 4 | 4 | 3 | 4 | 5 | 20 |

## Winner: dog-bubble-nose

A golden retriever puppy fills the frame in a tight head-tilt portrait, one
iridescent soap bubble resting on its nose, on a plain pale-blue ground.
It is the brief's own winning shape — "a simple, well-lit portrait with a
clear idea reads better than a crowded scene": one subject, nothing to
compete with the dog, and the charm carried by the eyes, the tilt, and the
bubble. Fur texture, whiskers, and the bubble's rainbow rim are cleanly
rendered with no anatomy defects: symmetrical eyes and ears, a plausible
bubble-to-nose contact. The bubble is what lifts it past a stock puppy
portrait on originality without costing anything on composition.

## Runner-up: dog-corgi-boot

A corgi puppy grinning, tongue out, from inside an oversized yellow rain
boot. Charm is maximal (the smile, the ears) and the warm window light is
beautifully made, with no defects. It loses on composition — the boot
takes the lower half of the frame, so the dog itself is smaller in frame
than the winner's — and on originality: puppy-in-a-boot is a well-worn
cute-dog concept.

## The others

- **dog-blanket-burrito**: a sleepy dachshund swaddled in a chunky knit
  blanket, one paw out. Craft is superb (knit texture, golden light), but
  the near-closed eyes give back charm — criterion 2 rewards eyes that
  make someone smile — and the blanket dominates the lower frame.
- **dog-duck-herder**: a border collie puppy behind three rubber ducks.
  The most original idea of the four, but the ducks form a second subject
  and the garden scene is the crowded frame the brief warns against; the
  blotchy pink-and-black nose and a hind paw showing between the front
  legs also muddy the read.

## Processing

All candidates were generated at 1600×1600 PNG (1.88–3.25 MB). Each was
resized to 1024×1024 (Lanczos) into `candidates/` for review. The winner
was then encoded for the gate (whole PNG or JPEG, ≤1,048,576 bytes,
≤1024×1024; ties go to the smaller file):

| Encoding | Bytes |
|---|---|
| PNG, lossless, optimized | 984,129 |
| PNG, 256-colour quantized | 370,873 |
| JPEG quality 95 | 228,960 |
| **JPEG quality 92 (shipped as `entry.jpg`)** | **169,263** |
| JPEG quality 88 | 135,890 |

Quality 92 was checked visually against the lossless render: no visible
blocking, fur and whisker detail intact. It ships at 1024×1024,
169,263 bytes — inside the gate with the tie-break's smaller-file edge
kept, and no craft surrendered to get it.
