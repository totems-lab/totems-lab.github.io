---
title: Catching fake faces by looking for depth and a pulse
date: 2026-12-29
topic: paper
summary: A 2018 paper asked a network for evidence, not only a verdict: the shape of the face and the beat of the heart.
art: pulse
short: A printed photo is flat and has no heartbeat, so the network was trained to look for both. | Asking for a depth map helped far more than a plain real or fake answer did. | It still struggled when trained on one older dataset and tested on another.
datasets: oulu-npu, casia-fasd, replay-attack
---

Hold a printed photo of yourself up to your phone. You know it is paper. A camera only gets a flat grid of coloured dots, and it has to work that out.

The usual approach was to show a neural network, a program that learns from examples, many real and fake faces. For each one it was told a single thing: real or fake. In 2018, Yaojie Liu, Amin Jourabloo and Xiaoming Liu of Michigan State University argued that this is too little.

## The problem with yes or no

If the only goal is to separate two piles, any difference will do. The network might notice the dark edge of a phone screen instead of anything about the face. When that edge is missing, it is lost.

So the authors asked their network for two kinds of evidence. Depth had been tried before. Using it together with a heartbeat over time was one of the new steps.

::: cards
live | A depth map | How near each part of the face is to the camera. A real nose sticks out. Paper and screens are flat.
pulse | A heartbeat | Skin changes colour very slightly as blood flows. A camera can pick this up. It is called remote photoplethysmography, or rPPG.
:::

For real faces, the network learned to draw a face-shaped depth map and to produce a pulse signal. For printed photos and replayed videos, it was taught to answer with a flat map and no pulse. That second instruction matters, because a replayed video of a real person may still carry their pulse.

A final score adds up how strong the pulse and the depth are.

## Which part helped?

The authors built four versions and trained each on videos of 20 people from their own new collection. Then they tested them on a different dataset, [OULU-NPU](/datasets/oulu-npu/).

The measure below is the true detection rate at a 1% false detection rate. Roughly, it is the share of fakes caught while only one real face in 100 is wrongly flagged. Higher is better.

::: bars Fakes caught at a 1% false detection rate, percent
Real or fake only | 8.5
Depth map | 40.2
Depth and pulse, faces not aligned | 39.4
Depth and pulse, faces aligned | 45.8 | full method
:::

Most of the gain came from depth. Adding the pulse helped only when the face was also lined up from frame to frame, so that the network followed the same patch of skin over time.

On OULU-NPU itself, trained and tested within that dataset, the method had the lowest average error on three of its four test plans.

## How well did it travel?

A tougher check is to train on one dataset and test on another. The authors did this with [CASIA-FASD](/datasets/casia-fasd/), which the paper calls CASIA-MFSD, and [Replay-Attack](/datasets/replay-attack/). The score is the average of the two kinds of mistake: fakes let in and real people turned away. Lower is better.

| Trained on, tested on | Best earlier method in their table | This paper |
|---|---|---|
| CASIA-FASD, then Replay-Attack | 30.3% | 27.6% |
| Replay-Attack, then CASIA-FASD | 37.7% | 28.4% |

Both rows improved. Yet an error above 27% is far too high to guard a door or a bank account.

## Where to be careful

- **The answers it learned from are estimates.** The depth maps came from software that fits a 3D face to a picture. The pulse came from one steady video of each person, not from a medical sensor.
- **It was built for flat fakes.** The flat-surface idea fits paper and screens. A 3D mask has real depth, and these tests had none.
- **The pulse may add less than it seems.** The step from depth alone to the full method is small, and the full method changes more than one thing.
- **The new collection is their own.** It is called SiW, with 165 people. The paper reports only its own method's scores on it.

## What to take from it

The lasting idea is simple. Don't only tell a model the answer. Tell it what evidence to look for, and you can also check that evidence when it fails.

The authors did this. On one OULU-NPU test they found 31 mistakes. Depth alone would have failed on 29 of them, the pulse alone on 13, and both on 11.

So when a company says its system detects fake faces, ask what it looks for, and which fakes that clue cannot catch.

## Sources

- Liu, Jourabloo and Liu, [Learning Deep Models for Face Anti-Spoofing: Binary or Auxiliary Supervision](https://arxiv.org/abs/1803.11097), CVPR 2018. The method is in Section 3 and the new dataset in Section 4. Earlier work on depth is in Section 2. The four versions are compared in Table 2, the OULU-NPU results are in Table 4, the cross-dataset errors are in Table 6, and the 31 mistakes are in Section 5.2.4.
