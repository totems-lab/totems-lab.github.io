---
title: When a fake face never meets the camera
date: 2026-12-31
topic: idea
summary: Some fakes are not held up to a camera at all. They are fed in behind it. Here is what an injection attack is, and why it needs its own defence.
art: devices
short: A presentation attack puts something in front of the camera, while an injection attack slips images in after it. | Checks for a live face can make injection harder, but they are not enough on their own. | Defences also have to ask where the video came from, and strict settings can turn real people away.
---

You are asked to prove who you are from home. You look into your phone, turn your head and blink when told. But how does the company at the other end know that its pictures came from your camera at all?

A fake can be shown to a camera, or it can be slipped in behind it.

## Two different doors

The first door is in front of the lens. Someone holds up a printed photo, plays a video on a screen or wears a mask. This is called a **presentation attack**, and the checks against it are called presentation attack detection, or PAD.

The second door is behind the lens. An **injection attack** places images or video into the system between the point where they are captured and the computer that judges them. The camera never sees the fake.

::: cards
print | In front of the camera | A photo, a screen or a mask. Light from it really does pass through the lens.
devices | Behind the camera | A digital picture takes the place of what the camera saw.
:::

The fed-in video is often a deepfake, a face made or changed by software. It doesn't have to be. The European Union's cyber security agency, ENISA, also describes replaying a genuine recording of a person from an earlier check.

## Why a live face check is not enough

Many systems ask for small actions, or look for signs of a real, three-dimensional face. These checks were designed around what happens in front of a camera. ENISA notes that injection aims to get past them.

They still help. The US National Institute of Standards and Technology, NIST, points out that an injected fake must then also beat whatever live checks are in place. But NIST adds that even these checks cannot cover every case. Neither can face matching, which only asks whether two faces look like the same person.

> A face can match, blink and turn, and still not have come from a camera.

So a good score against masks and photos says little about this second door.

## What defenders look at

NIST's guidelines for proving identity online ask for several layers. Among them:

::: cards
devices | The source | Look for signs that the video does not come from a real sensor, such as a virtual camera. That is software that acts like a webcam.
forty | The content | Check the pictures themselves for signs that they were generated or edited.
lights | The surprise | When a person is running the session, ask for unplanned actions, such as moving an object in front of the face.
:::

## Catching a pretend camera is harder than it sounds

One 2025 preprint, a paper not yet formally reviewed, tried the first of these. Its authors, at a company called Verigram, did not look at faces at all. They asked the camera to change its settings and recorded how it answered. A program then learned to tell real cameras from virtual ones, using 30,000 genuine sessions and 2,812 attacks.

It could often tell them apart. The trouble came when they made it stricter.

::: bars Real users wrongly turned away, percent
Lets 10% of virtual cameras through | 14.6
Lets 1% through | 68.3 | stricter
Lets 0.1% through | 91.7
:::

To stop all but one in a hundred virtual cameras, this system turned away more than two in three real users. The authors suggest using it as one layer among several, with a looser setting.

It covers only virtual cameras, and it is one team's data. Other systems may do better or worse.

::: note A young field
When ENISA reported in March 2024, there was no globally accepted standard for detecting injection attacks, unlike for presentation attacks.
:::

## What you can take away

When a company says its face check detects "liveness", ask two questions. What stops a fake held in front of the camera? And what stops one that never goes near it? A good answer covers both, and says how often real people are turned away.

## Sources

- Temoshok and colleagues, [NIST SP 800-63A-4: Identity Proofing and Enrollment](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63A-4.pdf), July 2025. Injection attacks, their limits and the defences are in Section 3.14.
- ENISA, [Remote ID Proofing Good Practices](https://www.enisa.europa.eu/sites/default/files/2024-11/Remote%20ID%20Proofing%20Good%20Practices_en_0.pdf), March 2024. See Sections 3.2.1 and 3.2.2 on injection, and Section 4.3 on detecting it.
- Kurmankhojayev and colleagues, [Virtual camera detection: Catching video injection attacks in remote biometric systems](https://arxiv.org/abs/2512.10653), arXiv preprint, December 2025. The method is in Section II, the session counts are in Table II, the error rates in Table VI and the limits in Section IV.
