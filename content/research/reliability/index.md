---
title: "Testing models where they break"
summary: "Scanner and staining shifts between hospitals, and data leakage in public benchmarks."
order: 6
---

A model that works on its own test set can still fail on the next hospital, and a benchmark can make a model look better than it is. A good part of my PhD has gone into checking both.

- **Shift between hospitals.** I studied how the features of pathology foundation models change from one hospital to another, found that the change comes from staining and image acquisition rather than from the lesions, and compared ways of correcting it, from per-hospital standardization to adversarial training.
- **Data leakage.** While building external test sets I found leakage in public breast benchmarks: overlap between two public datasets, and a published train/test split where slides of the same patient end up on both sides. Since then, every split I use is made at patient level and checked.
- **Uncertainty.** I tested ordinal conformal prediction (prediction sets with a coverage guarantee) between a public dataset and our hospital cohort, and saw how that guarantee weakens when the hospital changes.

> Parts of this work are in my thesis and in preparation for publication.
