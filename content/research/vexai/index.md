---
title: "Tools for pathologists"
summary: "VExAI, a web application where pathologists validate what the models see: a questionnaire on each heatmap and the regions the model missed."
order: 4
---

An explanation map is only useful if a pathologist can look at it in their own terms. I built **VExAI** so that pathologists can review the maps of our models on whole slides, in the browser, without installing anything.

- A **validation questionnaire** for explanation maps, which I designed: for each case the pathologist sees the slide with the model's heatmap, as an overlay or side by side, answers three questions (does the map highlight the regions of interest, does it mark irrelevant areas, roughly what share of them did it find) and outlines the regions the model missed.
- A **blind review mode**: the pathologist judges the slide before seeing the label or what the model predicted.
- An 18-class tissue map and nuclear IHC quantification (Ki-67, ER, PR), with Ki-67 percentages close to reference counts.
- Case worklist, structured reports, PDF export and side-by-side comparison of slides, in Spanish, English and Italian.
- Anonymization of scanner files on upload, automatic backups and service monitoring.

It was piloted with a pathologist of the Granada unit, and its blind review mode was used with pathologists of the Fondazione Pascale in Naples.

[Try the public demo →](../../demo/)

> VExAI is a research tool, not a medical device. The code is not public yet.
