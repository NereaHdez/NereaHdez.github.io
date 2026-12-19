---
title: "Why AI struggles with atypical lesions"
summary: "Slide classifiers look good on average and fail exactly where surgery is decided. I took the problem apart step by step."
order: 2
---

Whether a ductal breast lesion is called atypical hyperplasia or low-grade carcinoma in situ increasingly decides whether a patient has surgery. Slide classifiers built on pathology foundation models report high overall metrics, but they do worst on precisely these lesions, and the reasons are rarely examined.

I evaluated each step of the problem (the label, the lesion, each diagnostic boundary and the hospital where the model is used) with four foundation models, hypotheses fixed in advance, causal probes and two external cohorts. Four findings explain the gap:

1. **The label.** Slides are labeled with their most severe lesion, so most slides with annotated atypical hyperplasia are not labeled as such.
2. **The lesion.** Attention finds the lesion far better than chance, but rarely puts it first.
3. **Each boundary fails according to its clinical definition.** Usual vs atypical hyperplasia depends on what cells look like, which the encoders seem to capture; atypical hyperplasia vs carcinoma in situ depends on the *size* of the lesion, which attention does not measure; flat epithelial atypia gets diluted by the rest of the slide.
4. **The hospital.** At two new sites a triage threshold kept its sensitivity but lost most of its specificity, and the drop was associated with how the images were acquired.

We released the folds, the per-boundary evaluation, the probes and case-level labels for a public archive.

[Read the preprint on arXiv](https://arxiv.org/abs/2611.19630) · under review at *Journal of Medical Systems*.
