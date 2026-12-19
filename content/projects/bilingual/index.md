---
title: "A bilingual LaTeX editor with a local language model"
tech: "Python · Flask · Ollama (Qwen) · runs entirely on my own server"
order: 1
---

I write in Spanish and publish in English, and keeping two versions of a paper in sync by hand is slow and error-prone. So I built a small Overleaf-like editor: I edit the Spanish `.tex`, and a language model running locally updates **only the English paragraphs that changed**, leaving the rest of the polished text untouched. Nothing leaves the server. Before accepting a translation it checks that numbers, citations and references are the same on both sides. A second view shows English and Spanish side by side, scrolled together paragraph by paragraph, for reviewing the thesis.
