# Exploradores de México

Juego educativo para repasar tercero y entrar a cuarto de primaria. Con el colibrí Huitzi además de tablas relámpago, un diario y un plan de cada día, se recorren nueve misiones: números grandes, multiplicación, división, comprensión lectora, fracciones, palabras y ortografía, ecosistemas, figuras y medidas, y los mayas. Cada una tiene Aprende, Juega y Reto, con pistas y ejemplos simples.

## Archivos
- `src/contenido.js`: misiones, lecturas, preguntas y estampas.
- `src/lecciones.js`: sección «Porqués», con la explicación de cada tema.
- `src/dibujos.js`, `src/estilo.css`, `src/app.js`: dibujos, diseño y funcionamiento.
- `audio/`: voz de Huitzi y sonidos.
- `mapa.json`: contornos de los estados.
- `index.html` y `sw.js` se generan: después de cualquier cambio ejecuta `node armar.mjs`.

El avance se guarda solo en el navegador de quien juega.

## Créditos
- Voz y sonidos creados con [ElevenLabs](https://elevenlabs.io) (elevenlabs.io), plan gratuito, para uso no comercial.
- Mapa: [@svg-maps/mexico](https://github.com/VictorCazanave/svg-maps), de Victor Cazanave, licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), con nombres, colores y sombra modificados.
