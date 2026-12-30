---
title: DFDC: deepfakes made with actors who said yes
date: 2026-12-30
topic: dataset
summary: Facebook filmed paid actors to build a very large deepfake collection, then held a contest. The winner's toughest exam was video from the internet.
art: crowd
short: DFDC is a very large deepfake dataset built from videos of paid actors who agreed to have their faces changed. | It is mostly fake, and its practice videos are cleaner than the ones used for testing. | The contest winner scored far worse on videos from the internet than on videos made like the dataset.
datasets: dfdc, faceforensics, celeb-df
---

If you want to teach a computer to spot a deepfake, a video where software has put one person's face on another, you need thousands of examples. Whose face do you use?

Many earlier collections took videos from the internet. The people in them were usually not asked. Some teams hired actors instead, and told them what would happen. In 2020, a team at Facebook described doing this on a very large scale. The result is the Deepfake Detection Challenge dataset, known as [DFDC](/datasets/dfdc/).

## How it was made

The team filmed 3,426 paid actors, indoors and outdoors, without professional lighting or make-up. All of them agreed that their faces could be altered by software.

Then software swapped the faces. Most of the fakes came from an autoencoder, a type of network that learns to redraw faces, so it can put one person's face on another's expressions. Other methods were mixed in, some deliberately less convincing, to copy low-effort fakes.

::: numbers
960 | actors who appear in the published dataset, out of those filmed
128,154 | videos in total, according to the paper
104,500 | of them are fakes
:::

## Three piles of video

The clips are ten seconds long and split into three groups. Different people appear in the training videos and in the test videos, so a model can't pass by remembering faces.

| Group | Clips | Share that are fake | What is different |
|---|---|---|---|
| Training | 119,154 | about 84% | No added distortions |
| Public test | 4,000 | half | One new faking method, and added distortions |
| Private test | 10,000 | half | Half of it is video from the internet |

The distortions are things that happen to real videos, such as blur, a changed frame rate, text on top or a playful face filter.

## The exam that mattered

In a public contest, 2,114 teams trained detectors on the data. Winners were chosen on the private test, which nobody had seen.

The score was log loss. It is a penalty, so lower is better, and confident wrong answers cost the most. Answering "50% likely fake" to every video scores about 0.69.

This is how the winning model did:

::: numbers
0.20 | log loss on private test videos made like the dataset
0.66 | log loss on private test videos from the internet
0.69 | roughly what you get by never deciding
:::

On familiar material the winner was strong. On internet video it was only a little better than never deciding.

The paper also gives a more hopeful view. By another measure, AUC, which asks how well fakes are ranked above real videos, the best models reached 73.4 out of 100, where 50 is a coin flip. So something learned from actors does carry over. It is just far from reliable.

The model that won had been only fourth on the public leaderboard, according to Meta, Facebook's owner.

## Traps to watch for

- **Mostly fake.** In the training group, calling every video fake would be right about 84% of the time. Balance the classes, or choose a score that this can't fool.
- **The released test is the easier half.** Of the private test, only the part made like the dataset was released. A high score on it says little about internet video.
- **Voices were changed too.** Some clips have a swapped voice, but the contest did not count a changed voice as a deepfake.
- **Two versions exist.** An early preview has about 5,000 videos and two faking methods. Check which one a paper used.
- **It shows its age.** The paper is from 2020, so newer ways of faking are not in it.

::: note Consent is part of the data
The paper argues that future face-swap datasets should ask the people in them for agreement. It is a fair question to put to any collection of faces: did these people know?
:::

## What to take from it

When you read that a detector was tested on DFDC, ask two things. Which videos was it tested on? And were any of them from outside the world the dataset was built in?

A detector can do well on thousands of clips made for the purpose and still stumble on the one that lands in your messages.

## Sources

- Dolhansky and colleagues, [The DeepFake Detection Challenge (DFDC) Dataset](https://arxiv.org/abs/2006.07397), arXiv, 2020. Earlier datasets and consent are in Section 2, filming and methods in Sections 3.1 and 3.2, the three groups in Section 3.5, distortions in Section 3.6, dataset totals in Table 1, the contest in Sections 6 and 6.1, internet-video results in Section 6.2 and Table 2, and the number of actors left out in Section 7.
- Meta, [Deepfake Detection Challenge Dataset](https://ai.meta.com/datasets/dfdc/). The two versions are described under Overview.
- Meta, [Deepfake Detection Challenge results](https://ai.meta.com/blog/deepfake-detection-challenge-results-an-open-initiative-to-advance-ai/), June 2020. The leaderboard change is under "Results and impact of the DFDC".
