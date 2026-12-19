---
title: "Demo: review a model like a pathologist"
summary: "A public version of VExAI with real breast biopsy slides and the maps of LOCUS. Everything runs in your browser."
---

This demo shows how pathologists use [VExAI](../research/vexai/) to review a model. You get eight whole-slide images of breast biopsies from the public BRACS dataset: one for each type of lesion, plus two where the model is wrong. Over each slide you can turn on the maps of [LOCUS](../research/locus/):

- **where** the model looks for a lesion, and
- **what** evidence it finds there for benign, atypical or malignant tissue.

In **blind review** mode the label, the model's answer and its maps stay hidden until you make your own call on the slide; then everything is revealed. That is how the review sessions with pathologists work, so that nobody is biased by the label.

<p><a class="btn" href="https://nereahdez.github.io/vexai-demo/">Open the demo</a></p>

Nothing is uploaded and no model runs here: the maps were computed in advance and the slides are served as image tiles, so it works on any computer.

<div class="note">

**Not for diagnosis.** A research demonstration, not a medical device.
Slides from the [BRACS dataset](https://www.bracs.icar.cnr.it/) (Brancati et al., *Database* 2022), licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) and shown here for non-commercial use.
Features computed with the Virchow2 foundation model (Paige), whose license does not allow redistributing it: only precomputed results are shown.

</div>
