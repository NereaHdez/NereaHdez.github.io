---
title: "Encontrar y explicar lesiones de mama"
summary: "LOCUS clasifica lesiones de mama en láminas completas y señala dónde están. El patólogo puede comprobar su respuesta en vez de fiarse."
order: 1
---

Una lámina de biopsia de mama es una imagen de miles de millones de píxeles, y la lesión que decide el diagnóstico puede ocupar una parte diminuta. La mayoría de los modelos solo reciben una etiqueta por lámina, así que aprenden a responder sin que nadie les diga nunca dónde está la lesión.

**LOCUS** (*Lesion-Oriented Classification Using Subtype evidence*) usa los dos tipos de información que solemos tener: la etiqueta de la lámina y, cuando las hay, unas pocas regiones anotadas por patólogos. Para cada lámina da un diagnóstico, un mapa de dónde está la lesión y los pocos parches de imagen que han decidido la respuesta, para que el patólogo pueda comprobarla en vez de fiarse.

- Para cada trozo de tejido se hace dos preguntas: **¿es parte de una lesión?** y, si lo es, **¿de qué tipo?** El diagnóstico de la lámina se construye con esa evidencia, y por eso LOCUS puede señalar la lesión en vez de limitarse a nombrarla.
- Puedes ver sus mapas sobre láminas reales en la [demo](../../demo/).

Desarrollé LOCUS con el grupo AI-ISA del ICAR-CNR (Nápoles), el que creó el dataset BRACS, y patólogas de la Fondazione Pascale revisaron sus explicaciones lámina a lámina.

## LOCUS-WS: sin regiones anotadas

Dibujar regiones sobre las láminas es la parte más lenta y cara de construir un dataset de patología, y la mayoría de los archivos de los hospitales no tienen ninguna: solo el diagnóstico de cada lámina. Durante la estancia en Nápoles desarrollé **LOCUS-WS** (*weak supervision*, supervisión débil), que mantiene la misma arquitectura pero aprende solo con las etiquetas de lámina. La pregunta de fondo es qué le enseñan de verdad las regiones anotadas a un modelo y cuánto de eso se puede recuperar a partir de las propias etiquetas.

> El artículo de LOCUS está en preparación para *Computer Methods and Programs in Biomedicine*. LOCUS-WS vendrá después. Más detalles cuando se publiquen.
