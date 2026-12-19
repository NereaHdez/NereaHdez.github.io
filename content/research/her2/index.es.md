---
title: "Tinción virtual de HER2"
summary: "Convertir una imagen H&E de rutina en una tinción virtual de HER2, y un evaluador que comprueba si el resultado tiene sentido clínico."
order: 5
---

El estado de HER2 decide el tratamiento en el cáncer de mama, y se mide con una tinción de inmunohistoquímica (IHC) adicional. Trabajé en generar esa tinción de forma *virtual* a partir de la lámina H&E de rutina, y en comprobar el resultado con las mismas reglas que usan los patólogos.

- **Un generador** que convierte imágenes H&E en IHC de HER2 virtual, condicionado por un modelo fundacional de patología y entrenado con pares H&E–IHC.
- **Un evaluador** que lo juzga: detecta los núcleos, mide la tinción marrón de la membrana alrededor de cada uno y aplica los umbrales de ASCO/CAP. En un dataset público de HER2 sus puntuaciones coinciden mucho con las clases de los patólogos.
- **Registro** de láminas H&E e IHC con VALIS, con un arreglo automático para láminas con varios fragmentos de tejido que se emparejaban mal.

> Trabajo en curso, todavía sin publicar.
