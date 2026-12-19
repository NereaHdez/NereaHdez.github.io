---
title: "Finding and explaining breast lesions"
summary: "LOCUS classifies breast lesions on whole-slide images and shows where they are. It matched the winner of an international challenge."
order: 1
---

A breast biopsy slide is a gigapixel image, and the lesion that decides the diagnosis can take up a tiny part of it. Most models only get one label per slide, so they learn to give an answer without ever being told where the lesion is.

**LOCUS** (*Lesion-Oriented Classification Using Subtype evidence*) uses both kinds of information we usually have: the label of the slide and, when there are any, a few regions annotated by pathologists. For each slide it gives a diagnosis, a map of where the lesion is and the handful of image patches that drove the decision, so a pathologist can check the answer instead of trusting it.

- On the blind test set of the **BRIGHT** challenge, scored by the organizers, LOCUS was on par with the winning method.
- On 118 slides from a hospital that never took part in training, it kept its performance without retraining.
- A second version, which I developed during my stay in Naples, learns **without manual annotations**, only from slide labels, and is almost as accurate as the annotated one.

I developed LOCUS with the AI-ISA group of ICAR-CNR (Naples), the group that created the BRACS dataset, and pathologists of the Fondazione Pascale reviewed its explanations slide by slide.

> The manuscript is in preparation for *Computer Methods and Programs in Biomedicine*. More details once it is published.
