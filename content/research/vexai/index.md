---
title: "Tools for pathologists"
summary: "VExAI, a web application where pathologists review what the models see, blind to what the model predicted."
order: 4
---

An explanation map is only useful if a pathologist can look at it in their own terms. I built **VExAI** so that pathologists can review the maps of our models on whole slides, in the browser, without installing anything.

- A slide viewer with the model's heatmaps on top, and a **blind review mode**: the pathologist judges the map before seeing what the model predicted.
- An 18-class tissue map and nuclear IHC quantification (Ki-67, ER, PR), with Ki-67 percentages close to reference counts.
- Case worklist, structured reports, PDF export and side-by-side comparison of slides, in Spanish, English and Italian.
- Anonymization of scanner files on upload, automatic backups and service monitoring.

It was piloted with a pathologist of the Granada unit, and its blind review mode was used with pathologists of the Fondazione Pascale in Naples.

[Try the public demo →](../../demo/)

> VExAI is a research tool, not a medical device. The code is not public yet.
