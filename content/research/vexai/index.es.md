---
title: "Herramientas para patólogos"
summary: "VExAI, una aplicación web en la que los patólogos validan lo que ven los modelos: un cuestionario sobre cada mapa de calor y las regiones que el modelo no ha visto."
order: 4
---

Un mapa de explicación solo sirve si un patólogo puede leerlo en sus propios términos. Construí **VExAI** para que los patólogos revisen los mapas de nuestros modelos sobre láminas completas, en el navegador y sin instalar nada.

- Un **cuestionario de validación** de mapas de explicación, que diseñé yo: en cada caso el patólogo ve la lámina con el mapa de calor del modelo, superpuesto o en paralelo, responde a tres preguntas (¿resalta las regiones de interés?, ¿marca zonas irrelevantes?, ¿qué parte de ellas ha encontrado?) y dibuja las regiones que el modelo no ha visto.
- Un **modo de revisión a ciegas**: el patólogo juzga la lámina antes de ver la etiqueta o lo que ha predicho el modelo.
- Un mapa de 18 tejidos y cuantificación de IHC nuclear (Ki-67, RE, RP), con porcentajes de Ki-67 cercanos a los recuentos de referencia.
- Lista de casos, informes estructurados, exportación a PDF y comparación de láminas lado a lado, en español, inglés e italiano.
- Anonimización de los archivos del escáner al subirlos, copias automáticas y vigilancia del servicio.

La probó un patólogo de la unidad de Granada, y su modo de revisión a ciegas se usó con patólogas de la Fondazione Pascale en Nápoles.

[Probar la demo pública →](../../demo/)

> VExAI es una herramienta de investigación, no un producto sanitario. El código todavía no es público.
