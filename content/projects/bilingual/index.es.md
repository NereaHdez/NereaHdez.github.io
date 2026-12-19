---
title: "Un editor de LaTeX bilingüe con un modelo de lenguaje local"
tech: "Python · Flask · Ollama (Qwen) · funciona entero en mi servidor"
order: 1
---

Escribo en español y publico en inglés, y mantener a mano dos versiones de un artículo es lento y propenso a errores. Así que construí un pequeño editor tipo Overleaf: edito el `.tex` en español y un modelo de lenguaje que corre en local actualiza **solo los párrafos en inglés que han cambiado**, sin tocar el resto del texto ya pulido. Nada sale del servidor. Antes de aceptar una traducción comprueba que las cifras, las citas y las referencias son las mismas en los dos lados. Una segunda vista muestra inglés y español en paralelo, con el scroll sincronizado párrafo a párrafo, para revisar la tesis.
