---
title: "Demo: valida un modelo como un patólogo"
summary: "Una versión pública de VExAI con láminas reales de biopsias de mama y los mapas de LOCUS. Todo funciona en tu navegador."
---

Esta demo enseña cómo usan los patólogos [VExAI](../research/vexai/) para revisar un modelo. Se abre en el **cuestionario de validación**: en cada caso ves la lámina con el mapa de calor del modelo, superpuesto o en paralelo, respondes a tres preguntas y, si el mapa no encuentra la lesión, dibujas tú las regiones de interés. Al final puedes descargar tus respuestas en CSV y tus regiones en GeoJSON para QuPath.

 Tienes ocho láminas completas de biopsias de mama del dataset público BRACS: una por cada tipo de lesión y dos en las que el modelo se equivoca. Sobre cada lámina puedes encender los mapas de [LOCUS](../research/locus/):

- **dónde** busca el modelo una lesión, y
- **qué** evidencia encuentra ahí de tejido benigno, atípico o maligno.

En el modo de **revisión a ciegas**, la etiqueta, la respuesta del modelo y sus mapas permanecen ocultos hasta que das tu propio diagnóstico de la lámina; después se muestra todo. Así funcionan las sesiones de revisión con patólogos, para que nadie se deje llevar por la etiqueta.

<p><a class="btn" href="https://nereahdez.github.io/vexai-demo/">Abrir la demo</a></p>

No se sube nada y aquí no se ejecuta ningún modelo: los mapas están calculados de antemano y las láminas se sirven como teselas de imagen, así que funciona en cualquier ordenador.

<div class="note">

**No sirve para diagnosticar.** Es una demostración de investigación, no un producto sanitario.
Láminas del [dataset BRACS](https://www.bracs.icar.cnr.it/) (Brancati et al., *Database* 2022), con licencia [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) y mostradas aquí con fines no comerciales.
Representaciones calculadas con el modelo fundacional Virchow2 (Paige), cuya licencia no permite redistribuirlo: solo se muestran resultados precalculados.

</div>
