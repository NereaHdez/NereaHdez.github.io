---
title: "Por qué a la IA se le resisten las lesiones atípicas"
summary: "Los clasificadores de lámina parecen buenos en promedio y fallan justo donde se decide la cirugía. Desmonté el problema paso a paso."
order: 2
---

Que una lesión ductal de mama se llame hiperplasia atípica o carcinoma in situ de bajo grado decide cada vez más si la paciente se opera. Los clasificadores de lámina construidos sobre modelos fundacionales de patología dan métricas globales altas, pero fallan justo en estas lesiones, y casi nunca se estudia por qué.

Evalué cada paso del problema (la etiqueta, la lesión, cada frontera diagnóstica y el hospital donde se usa el modelo) con cuatro modelos fundacionales, hipótesis fijadas de antemano, sondas causales y dos cohortes externas. Cuatro hallazgos explican la diferencia:

1. **La etiqueta.** Cada lámina se etiqueta con su lesión más grave, así que la mayoría de las láminas con hiperplasia atípica anotada no llevan esa etiqueta.
2. **La lesión.** La atención encuentra la lesión mucho mejor que el azar, pero casi nunca la pone la primera.
3. **Cada frontera falla según su definición clínica.** Hiperplasia usual frente a atípica depende del aspecto de las células, que los codificadores parecen captar; hiperplasia atípica frente a carcinoma in situ depende del *tamaño* de la lesión, que la atención no mide; la atipia plana se diluye en el resto de la lámina.
4. **El hospital.** En dos centros nuevos, un umbral de triaje mantuvo la sensibilidad pero perdió casi toda la especificidad, y la caída se asoció a cómo se adquirieron las imágenes.

Publicamos las particiones, la evaluación por frontera, las sondas y etiquetas por caso para un archivo público.

[Leer el preprint en arXiv](https://arxiv.org/abs/2611.19630) · en revisión en *Journal of Medical Systems*.
