---
title: "Finding and explaining breast lesions"
summary: "LOCUS classifies breast lesions on whole-slide images and shows where they are. A pathologist can check its answer instead of trusting it."
order: 1
---

A breast biopsy slide is a gigapixel image, and the lesion that decides the diagnosis can take up a tiny part of it. Most models only get one label per slide, so they learn to give an answer without ever being told where the lesion is.

**LOCUS** (*Lesion-Oriented Classification Using Subtype evidence*) uses both kinds of information we usually have: the label of the slide and, when there are any, a few regions annotated by pathologists. For each slide it gives a diagnosis, a map of where the lesion is and the handful of image patches that drove the decision, so a pathologist can check the answer instead of trusting it.

- For every patch of tissue it asks two questions: **is this part of a lesion**, and if so, **what kind of lesion is it**. The diagnosis of the slide is built from that evidence, which is why LOCUS can point at the lesion instead of only naming it.
- You can look at its maps on real slides in the [demo](../../demo/).

I developed LOCUS with the AI-ISA group of ICAR-CNR (Naples), the group that created the BRACS dataset, and pathologists of the Fondazione Pascale reviewed its explanations slide by slide.

## LOCUS-WS: without annotated regions

Drawing regions on slides is the slowest and most expensive part of building a pathology dataset, and most hospital archives have none: only the diagnosis of each slide. During my stay in Naples I developed **LOCUS-WS** (*weak supervision*), which keeps the same architecture but learns from slide labels alone. The question behind it is what annotated regions actually teach a model, and how much of that can be recovered from the labels themselves.

> The LOCUS manuscript is in preparation for *Computer Methods and Programs in Biomedicine*. LOCUS-WS will follow. More details once they are published.
