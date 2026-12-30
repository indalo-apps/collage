# Collage · Tus fotos en una sola imagen

© 2026 **Carlos Moreno Otto**. Todos los derechos reservados (ver [LICENSE](LICENSE)).

App para unir fotos en una sola imagen y compartirla: 76 plantillas de 1 a 12 fotos, separaciones que se arrastran, encuadre de cada foto, huecos que se dividen o se quitan, bordes, esquinas, textos y ocho formatos. Todo se queda en el dispositivo.

Se publica con GitHub Pages: https://indalo-apps.github.io/collage/

**Versión 1.5**: tipos de letra por categorías con favoritas, «Mis tipografías» (cada persona añade las suyas, que se quedan en su dispositivo), combinaciones de título y subtítulo y Montserrat.

**Versión 1.4**: usabilidad (los 16 puntos de la auditoría de la 1.3).

**Versión 1.3**: catorce estilos de texto y efectos.

**Versión 1.2**: alinear los textos con el collage.

**Versión 1.1**: «Sin recortar», con la imagen a la medida de las fotos.

**Versión 1.0**: primera versión.

## Archivos
`index.html` (la página), `app.css` (estilos), `motor.js` (plantillas, medidas y encuadre; también en node), `app.js` (pantallas, datos y dibujo), `sw.js` (sin conexión), `fuentes/`, `herramientas/` (sellado e iconos) y `tests/`.

Las mismas funciones pintan la pantalla, la miniatura y la imagen final. Cada foto se guarda en IndexedDB en dos tamaños: 2400 px para la imagen final y 1100 px para trabajar.

## Sacar una versión nueva
Subir `<meta name="app-version">` en `index.html`, añadir la entrada en `NOVEDADES` (`app.js`) y ejecutar `node herramientas/sellar.js`, que pone las huellas `?r=`, la caché de `sw.js` y `version.json`.

## Pruebas
```
npm i --no-save playwright axe-core
node tests/prueba.js
```
GitHub las pasa en cada cambio y solo publica la web si van bien (`.github/workflows/publicar.yml`).

## Fuentes
Tipos de letra: Bricolage Grotesque, Playfair Display, Caveat, Barlow Condensed y Montserrat, con licencia SIL Open Font License 1.1, y Special Elite, con Apache License 2.0 (textos en `fuentes/`).

El repositorio no lleva ninguna otra tipografía. Las que cada persona añade en Ajustes › Mis tipografías se guardan solo en su dispositivo (IndexedDB) y no se suben a ningún sitio. `tests/letras/` tiene una letra de prueba hecha a partir de Caveat (OFL).

## Aviso
Es una ayuda para componer fotos y puede contener errores. Las fotos originales no se tocan; consérvalas siempre.
