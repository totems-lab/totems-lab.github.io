---
title: Europe's ID wallets are late. Why they still matter
date: 2026-12-29
topic: news
summary: EU countries had until 24 December to offer a digital ID wallet. None is certified yet. Here is what that could change about spotting forged documents.
art: card
short: EU countries were due to offer a digital identity wallet by 24 December 2026, and on 29 December the EU listed none as certified. | A wallet can share signed data, which software can check for changes, instead of a photo that someone has to judge. | A valid signature does not prove that the person holding the phone is the rightful owner.
---

You want to open an account online, and you are asked to photograph your identity card. At the other end, someone or something has to decide whether that picture shows a real, unchanged card.

Europe has a plan that would let you skip the photo. Its first big deadline has just passed, and the plan is not ready.

## What was due

A 2024 EU law says each member state must provide at least one European Digital Identity Wallet. This is a phone app that holds your identity data and other credentials, such as proofs of facts about you. The date worked out as 24 December 2026.

On 29 December, the EU's official list of certified wallets was still empty. Certified means checked and formally recognised as meeting the rules.

::: numbers
0 | wallets on the EU's certified list on 29 December
4 | countries on the list of candidate wallets, which are still in development: Croatia, Finland, Luxembourg and Spain
:::

That does not mean there is nothing to use. Italy opened its national IT-Wallet to all citizens and residents on 23 November. Germany dates the start of its wallet to 2 January 2027. The European Commission's own page now speaks of countries rolling out wallets throughout 2027.

On 28 December, the news site heise reported a talk by Bianca Kastl, chair of the Innovation Network for Public Health. By Kastl's account, some features still lack shared rules or finished versions, and testing has been split into groups so that the most important parts come first.

## Why it matters for forgery

Many forgery detectors look at a picture and hunt for signs of editing. That is getting harder. A preprint from 10 December, not yet formally reviewed, tested twelve models on receipts, invoices, forms and technical documents altered by generative AI, software that can make or change images. The models had no extra training for the task. Detectors built to examine images were close to guessing whether a page had been altered. Even the best of the twelve raised a false alarm on 33% of genuine pages.

A wallet takes a different route. It passes on data, and the law's top tier of credential, called qualified, must carry the issuer's electronic signature or seal. A digital signature is a piece of mathematics attached to data. If the data is altered afterwards, the check fails.

> Instead of asking whether a picture looks genuine, you can ask whether the signature holds.

The law also says the wallet must let you share only some of your details, rather than everything on a card. Using it is free for individuals and voluntary.

## What a signature cannot tell you

::: cards
cardtext | Was it changed? | A signature check can answer this for the signed data.
card | Was it right to begin with? | If the issuer signs a mistake, or is fooled, the signature still checks out.
live | Who is holding the phone? | A signature on a credential does not answer this by itself.
:::

The first set-up matters most. The law allows people to be signed up with a strong existing electronic ID, or with a somewhat weaker one plus extra remote checks. Wherever a face or a card is judged through a camera, faked faces and forged documents could still try to get in.

Photos of documents will not vanish either. The wallet is optional, and the law says other ways of proving who you are must remain.

::: note What to watch
The first wallet on the certified list. Then December 2027: by then, many private businesses that must use strong login checks, such as banks, have to accept the wallet if a user asks. Very small and small firms are excepted.
:::

## What you can take away

When someone says a document has been "verified", ask what was checked. A picture that looks right, data with a valid signature, and a live person who matches it are three different things. A good system knows which of the three it has tested.

## Sources

- European Union, [Regulation (EU) 2024/1183 on a European Digital Identity Framework](https://eur-lex.europa.eu/eli/reg/2024/1183/oj), April 2024. See Articles 5a and 5f, recitals 73 and 135, and Annex V.
- European Commission, eIDAS Dashboard: [certified wallets](https://eidas.ec.europa.eu/efda/wallet) and [candidate wallets](https://eidas.ec.europa.eu/efda/wallet-candidate), read on 29 December 2026.
- European Commission, [European Digital Identity Regulation](https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation), updated 21 December 2026.
- Zota, heise online, [40C3: Why EU countries missed the EUDI Wallet deadline](https://www.heise.de/en/news/40C3-Why-EU-countries-missed-the-EUDI-Wallet-deadline-11572296.html), 28 December 2026.
- Italian Department for Digital Transformation, [IT-Wallet opens to the public](https://innovazione.gov.it/notizie/articoli/it-wallet-al-via-il-portafoglio-pubblico-con-nuovi-documenti-digitali-e-maggiore-sicurezza/) (in Italian), 23 November 2026.
- German Federal Ministry for Digital and State Modernisation, [EUDI-Wallet d-you](https://bmds.bund.de/themen/digitaler-staat/digitale-identitaeten/eudi-wallet) (in German).
- US National Institute of Standards and Technology, [FIPS 186-5: Digital Signature Standard](https://csrc.nist.gov/pubs/fips/186-5/final). The summary explains what a signature detects.
- Yan and colleagues, [DocTwin: A Paired, Factorized Dataset for Generative Document Forgery Detection](https://arxiv.org/abs/2612.17277), arXiv preprint, December 2026. The findings used here are in the abstract.
