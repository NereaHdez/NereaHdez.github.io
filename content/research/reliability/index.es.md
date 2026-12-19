---
title: "Poner a prueba los modelos donde fallan"
summary: "Cambios de escáner y tinción entre hospitales, y fugas de datos en benchmarks públicos."
order: 6
---

Un modelo que funciona en su propio test puede fallar en el siguiente hospital, y un benchmark puede hacer que un modelo parezca mejor de lo que es. Buena parte de mi doctorado ha consistido en comprobar las dos cosas.

- **Cambio entre hospitales.** Estudié cómo cambian las representaciones de los modelos fundacionales de patología de un hospital a otro, vi que el cambio viene de la tinción y de la adquisición de la imagen y no de las lesiones, y comparé formas de corregirlo, desde estandarizar por hospital hasta el entrenamiento adversario.
- **Fugas de datos.** Al construir conjuntos de prueba externos encontré fugas en benchmarks públicos de mama: solapamiento entre dos datasets públicos y una partición publicada en la que láminas de la misma paciente quedan a los dos lados. Desde entonces, todas mis particiones se hacen por paciente y se comprueban.
- **Incertidumbre.** Probé la predicción conformal ordinal (conjuntos de predicción con garantía de cobertura) entre un dataset público y nuestra cohorte del hospital, y vi cómo esa garantía se debilita al cambiar de hospital.

> Parte de este trabajo está en mi tesis y en preparación para publicar.
