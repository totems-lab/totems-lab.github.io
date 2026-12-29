# Writing a blog post

One post is one file: `posts/YYYY-MM-DD-short-title.md`. Copy the shape of `posts/2026-12-29-a-perfect-score-can-still-be-a-dream.md`. Run `node build.mjs`: it stops with a message if something is wrong.

## Who it is for
A curious person who knows nothing about the field. A researcher should also find nothing wrong in it.

## The four kinds
- `paper`: one published paper. What they tried, what they found, where it is weak.
- `dataset`: one dataset. How it was made, what it teaches, its traps. Prefer datasets on this site.
- `idea`: one concept, explained from the start.
- `news`: a recent event, study, tool or rule about faked faces, spoofing or forged documents, and what it means.

## Rules for facts
- Open and read every source. Never write from memory or from a search result alone.
- Every number, date, name and quote must be in a source listed at the end. Say which table or section it came from when it is a paper.
- Prefer the paper itself, the official page or the original report. For news, use two independent sources.
- If a source can't be opened, don't use it. If a fact can't be confirmed, leave it out.
- Say when results can't be compared directly. Name the weak points as clearly as the strong ones.
- Quote at most one short sentence per source. Explain in your own words. Never copy figures or images.

## Never
- Instructions that would help someone fool a face system, make a deepfake of a real person or forge a document.
- Private people's names in stories about crime or abuse, or accusations no court or official body has made.
- Real faces, or anything a dataset's licence forbids.
- The founder's employer, private work, unpublished research, or which datasets the founder holds.
- Invented members, results or partners of Totems Lab.

## Style
- 500 to 800 words, British spelling, short sentences, one idea per paragraph. Explain each technical word the first time.
- Start with a scene or a question, not with a definition. End with something the reader can use.
- A clear title in plain words, at most 60 characters. No hype, no exclamation marks, no em dashes.
- A link to *Inception* is welcome when it helps, but not in every post.

## Settings at the top
`title`, `date` (same as the file name), `topic` (paper, dataset, idea or news), `summary` (one or two sentences, up to 160 characters), `short` (three points separated by `|`), and if useful `art` (a drawing in `art.mjs`) and `datasets` (ids from `datasets.mjs`, separated by commas).

## Parts you can use
Use two to four of these where they make the text clearer, never as decoration. No empty lines inside a block.

    ::: bars Title | what the line at 50 means (optional)
    Label | value from 0 to 100 | note for the highlighted bar (optional)
    :::

    ::: numbers
    29.8% | what the number means
    :::

    ::: cards
    drawing | Title | One or two sentences.
    :::

    ::: note Title
    A short aside.
    :::

Also: `## headings`, `- ` and `1. ` lists, tables, `**bold**`, `*italic*`, `[links](https://...)`, and `> ` for one key sentence.

The post ends with `## Sources`, a list with a link to each source.
