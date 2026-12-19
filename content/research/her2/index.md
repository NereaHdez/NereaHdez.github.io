---
title: "Virtual staining for HER2"
summary: "Turning a routine H&E image into a virtual HER2 stain, and a scorer that checks whether the result makes clinical sense."
order: 5
---

HER2 status decides treatment in breast cancer, and it is measured with an extra immunohistochemistry (IHC) stain. I worked on generating that stain *virtually* from the routine H&E slide, and on checking the result with the same rules pathologists use.

- **A generator** that turns H&E images into virtual HER2 IHC, conditioned on a pathology foundation model and trained on paired H&E–IHC images.
- **A scorer** that judges it: it detects nuclei, measures the brown membrane staining around each one and applies the ASCO/CAP thresholds. On a public HER2 dataset its scores agree closely with the pathologists' classes.
- **Registration** of H&E and IHC slides with VALIS, including an automatic fix for slides with several tissue fragments that were being paired wrongly.

> Work in progress, not published yet.
