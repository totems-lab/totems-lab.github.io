---
title: A perfect score can still be a dream
date: 2026-12-29
topic: idea
summary: A detector can score 99.7 on one set of deepfakes and 65.3 on another. Here is why that happens, and how to read a score without being fooled by it.
art: scores
short: A detector can look almost perfect on the data it learned from and struggle everywhere else. | It often learns accidents of the recording, such as the camera or the room, instead of the fake itself. | Trust a score more when it was earned on data from somewhere new.
datasets: faceforensics, celeb-df, oulu-npu, casia-fasd, replay-attack
---

Suppose a deepfake detector scores 99.7 out of 100. It sounds finished. Then someone gives it videos from a different collection, and the score falls to 65.3. Nobody touched the model. Only the videos changed.

Those are real numbers, and they point to one of the most important habits in this field: before you trust a score, ask where it was earned.

## One detector, four sets of videos

In 2020, the team behind the Celeb-DF dataset ran a group of published detectors on several deepfake collections. One of them, called Xception-c23, had been trained on FaceForensics++. This is how it did:

::: bars Xception-c23 on four sets of deepfakes, AUC score out of 100 | 50 is a coin flip
FaceForensics++ | 99.7 | where it learned
DeepFakeDetection | 85.9
DFDC | 72.2
Celeb-DF | 65.3
:::

AUC measures how well a detector ranks fakes above real videos. A perfect detector gets 100, and one that flips a coin gets about 50. So on Celeb-DF, a detector that looked almost perfect at home was closer to guessing than to perfect.

## The same thing happens with printed photos

Face anti-spoofing has the same problem. A 2020 paper introduced a model called CDCN++. On the first test of the OULU-NPU dataset, it was almost never wrong. The authors then did something harder: they trained it on one dataset and tested it on another.

::: numbers
0.2% | average error on OULU-NPU, trained and tested on the same dataset
6.5% | average error when it learned from CASIA-FASD and was tested on Replay-Attack
29.8% | average error the other way round
:::

These tests are not identical, so the numbers can't be compared exactly. The direction is still clear, and the last two are worth a second look. It is the same model and the same two datasets, and swapping them made the error more than four times larger.

> What a model learns from matters as much as how it is built.

## Why it happens

A model isn't told what a fake is. It gets examples, and it finds whatever separates them. Sometimes that is a real clue, such as the texture of paper. Sometimes it is an accident of how the data was made:

::: cards
devices | The camera | If every video comes from the same few devices, their noise and colour become part of the answer.
lights | The room | Light and background can differ between the real and fake recordings without anyone noticing.
forty | The method | Deepfakes made by one program share its mistakes. A better program doesn’t make them.
:::

Inside the dataset, these shortcuts work perfectly. That is why the score looks so good, and why it disappears when the setting changes.

## How to read a score

When you see an impressive number, four questions help:

1. **Was it tested somewhere new?** Look for the words "cross-dataset" or "unseen". If they are missing, assume the test was at home.
2. **How far did it fall?** A model that goes from 95 to 85 may be more useful than one that goes from 99 to 65.
3. **Were the people kept apart?** If the same faces appear in training and testing, the model may simply remember them.
4. **Which mistakes does it make?** One average can hide a detector that accepts many fakes, or one that rejects many real people.

## The totem test

In *Inception*, a totem only helps because it behaves differently in a dream and in reality. A model that has been tested only on its own dataset is a top that has never been spun outside the dream. It may be a good one. We just don't know yet.

A lower score earned on strange data tells you more than a perfect one earned at home.

## Sources

- Li and colleagues, [Celeb-DF: A Large-scale Challenging Dataset for DeepFake Forensics](https://arxiv.org/abs/1909.12962), CVPR 2020. The deepfake scores are in Table 4.
- Yu and colleagues, [Searching Central Difference Convolutional Networks for Face Anti-Spoofing](https://arxiv.org/abs/2003.04092), CVPR 2020. The error rates are in Tables 4 and 7.
