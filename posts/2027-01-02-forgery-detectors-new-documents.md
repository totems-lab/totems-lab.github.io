---
title: Forgery detectors struggle with documents they never saw
date: 2027-01-02
topic: paper
summary: A 2026 preprint ran 14 forgery detectors on eight sets of documents without retraining them. None held up across most of the sets.
art: cardtext
short: A detector that does very well on one set of forged documents can fail almost completely on another. | Forged parts are often tiny, and a detector's standard cut-off can be badly suited to finding them. | Changing the cut-off helps in some cases, but it does not fix the problem.
---

Someone changes one number on a photographed receipt. The rest of the picture is untouched. Can software find the few dots that were altered, on a kind of document it has never practised on?

A preprint, a paper not yet formally reviewed, put that to the test. It is called [DocForge-Bench](https://arxiv.org/abs/2603.01433v3), and this post follows its third version, from October 2026. Several of its authors, including the contact author, are at Scam.ai, a company.

## What they tried

The authors took 14 detectors that others had already built and trained. Seven were made for edited pictures in general, and seven for documents. Each was run on eight sets of forged images, including receipts, street signs and made-up identity cards.

Nothing was retrained or adjusted, much like using a bought detector on your paperwork the same day.

The main score, called pixel-F1, asks how well the area a detector marks matches the area that was really changed. We show it out of 100. Zero means no overlap and 100 means a perfect match.

## Brilliant at home, lost elsewhere

One document detector was trained on part of a large collection called DocTamper. On DocTamper's own test images it did very well. Then came the other seven sets.

::: bars One detector trained on DocTamper, pixel-F1 out of 100
DocTamper | 91.4 | where it learned
MixTamper, mixed kinds of editing | 60.4
FSTS-1.5k, edited text | 47.5
Tampered-IC13, signs and street text | 18.5
FantasyID, made-up identity cards | 10.7
T-SROIE, receipts | 4.5
RealTextManipulation, edited text found online | 3.5
Receipt Forgery, photographed receipts | 1.5
:::

Other detectors had different strong and weak spots. The authors set a modest bar for reliability: at least 30 out of 100 on six of the eight sets. None of the 14 cleared it.

Being built for documents was no guarantee either. Averaged over all the sets, the best document detector and the best general one both scored about 34.

## A needle in a very large page

Part of the trouble is size. The paper gives the typical changed area for six sets. It runs from 0.27% to 4.17% of the pixels, the tiny dots that make up a picture.

A detector gives every pixel a suspicion score. A cut-off, called a threshold, then decides which pixels get marked. A detector may often score changed pixels higher than untouched ones, yet still mark the wrong ones at the usual halfway cut-off.

So the authors tried setting a new cut-off using a few examples of the new kind of document. In one case, a detector on the T-SROIE receipts rose from 4.3 to 10.2. That is more than double, and still poor.

## Where to be careful

The authors say the cut-off, not what the detectors have learned, is the main obstacle. We would put it more cautiously.

Their own tables show that many scores stay low even when the best cut-off is picked for each image using the right answers, help no real user would have. Some detectors also rank pixels little better than chance on several sets.

Some details do not line up. A few starting scores in the cut-off experiment differ from those in the main results table for what looks like the same detector and set.

There are other limits:

- The scores leave out genuine images, so they do not show how often an honest document would be flagged.
- The paper does not yet test the simple yes or no question: has this document been changed?
- One receipt set has only 35 forged test images.
- The identity cards are invented designs, not real ones.

## What you can take away

If someone offers you a document forgery detector, ask for a trial on your own kind of documents, with both genuine and altered examples. Ask what share of forgeries it misses and how many genuine papers it flags.

A high score on someone else's collection is a reason to test it, not to trust it. The same lesson appears with faces in [A perfect score can still be a dream](/blog/a-perfect-score-can-still-be-a-dream/).

## Sources

- Zhao and colleagues, [DocForge-Bench: A Comprehensive Benchmark for Document Forgery Detection and Analysis](https://arxiv.org/abs/2603.01433v3), arXiv preprint, version 3, October 2026. The datasets, detectors and setup are in Sections 4 to 6, the reliability bar in Section 8, the averages in Table 3, the scores by set in Table 4, the best cut-off and ranking scores in Table 5, and the forged areas and cut-off experiment in Section 9.1.
