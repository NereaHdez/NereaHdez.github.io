---
title: "Encontrar y explicar lesiones de mama"
summary: "LOCUS clasifica lesiones de mama en láminas completas y señala dónde están. Quedó a la altura del ganador de un reto internacional."
order: 1
---

Una lámina de biopsia de mama es una imagen de miles de millones de píxeles, y la lesión que decide el diagnóstico puede ocupar una parte diminuta. La mayoría de los modelos solo reciben una etiqueta por lámina, así que aprenden a responder sin que nadie les diga nunca dónde está la lesión.

**LOCUS** (*Lesion-Oriented Classification Using Subtype evidence*) usa los dos tipos de información que solemos tener: la etiqueta de la lámina y, cuando las hay, unas pocas regiones anotadas por patólogos. Para cada lámina da un diagnóstico, un mapa de dónde está la lesión y los pocos parches de imagen que han decidido la respuesta, para que el patólogo pueda comprobarla en vez de fiarse.

- En el test ciego del reto **BRIGHT**, evaluado por los organizadores, LOCUS quedó a la altura del método ganador.
- En 118 láminas de un hospital que no participó en el entrenamiento mantuvo su rendimiento sin reentrenar.
- Una segunda versión, que desarrollé durante la estancia en Nápoles, aprende **sin anotaciones manuales**, solo con las etiquetas de lámina, y es casi igual de precisa.

Desarrollé LOCUS con el grupo AI-ISA del ICAR-CNR (Nápoles), el que creó el dataset BRACS, y patólogas de la Fondazione Pascale revisaron sus explicaciones lámina a lámina.

> El artículo está en preparación para *Computer Methods and Programs in Biomedicine*. Más detalles cuando se publique.
