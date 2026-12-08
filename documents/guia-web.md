# Carpintelab — guía para la web

Documento de referencia para el agente que va a construir la web de la aplicación.

## Qué es Carpintelab

Carpintelab es una app para carpinteros de aluminio: configurás una abertura, la app calcula
materiales y precio, y te deja un presupuesto listo para enviar en PDF.

Resuelve el trabajo más lento del oficio: sacar a mano cortes de perfiles, vidrios, accesorios y
costos para cada ventana o puerta. Está pensada para talleres chicos y carpinteros independientes
que presupuestan en obra o en el taller, desde el celular o la computadora.

## Qué hace y cómo se usa

El uso gira en un flujo de cuatro pasos, siempre en el mismo orden:

1. **Configurar la abertura**: tipo, línea/serie de perfiles, medidas, vidrio, color y accesorios.
2. **Calcular**: la app saca cortes de perfiles, vidrios, accesorios y el precio final.
3. **Guardar el presupuesto**: con cliente y varias aberturas por presupuesto.
4. **Exportar a PDF**: listo para mandar al cliente, con formato configurable (logo y datos de la empresa).

**Aberturas soportadas:** ventana corrediza, batiente, proyectante, proyectante deslizante,
oscilobatiente, paño fijo, banderola, puerta, mampara, mosquitero y cortinas.

**Otras funciones:**

- Catálogo propio editable: perfiles, accesorios, vidrios y precios.
- Detalle de materiales usados por abertura (cortes y cantidades).
- Cuenta de usuario con inicio de sesión y sincronización en la nube: los presupuestos se ven en todos tus equipos.
- Funciona sin conexión; sincroniza cuando vuelve la red.

**Plataformas:** Android (teléfono y tablet) y escritorio (Windows con instalador; también Linux).

## Estilo visual

Sobrio y técnico: azul marino como color de marca, fondos gris claro, tarjetas blancas
redondeadas y un verde esmeralda reservado para la acción principal. Material 3, siempre en modo
claro (no sigue el modo oscuro del sistema).

### Paleta

| Color               | Hex                   | Uso en la app                                                   |
|---------------------|-----------------------|-----------------------------------------------------------------|
| Azul marino (marca) | `#1E3A8A`             | Barras superiores, botones principales, encabezados, selección |
| Verde esmeralda     | `#10B981`             | Acción destacada (Ingresar, Registrarse), confirmaciones        |
| Gris fondo          | `#EBEDEF`             | Fondo general de las pantallas                                  |
| Blanco              | `#FFFFFF` / `#FFFBFE` | Tarjetas, modales, campos de texto                              |
| Gris pizarra        | `#334155`             | Texto principal sobre fondos claros                             |
| Blanco (texto)      | `#FFFFFF`             | Texto e íconos sobre azul o verde                               |

Fuente: `shared/src/commonMain/kotlin/com/grupo6/carpintelab/ui/theme/Theme.kt` y `Color.kt`.

### Tipografía

- Fuente del sistema (Roboto en Android); no hay tipografía propia. Para la web: **Roboto** o **Inter**.
- Texto base 16 px, interlineado 24 px. Títulos en semibold/bold, sin mayúsculas forzadas.

### Formas y componentes

- Esquinas redondeadas en todo: 12 px en tarjetas y botones, 14–16 px en campos de texto,
  20–24 px en modales y tarjetas de perfil.
- Tarjetas blancas sobre fondo gris, con sombra suave o sin sombra. Sin degradados.
- Barra superior azul con título blanco; navegación inferior con cuatro pestañas:
  Inicio, Presupuestos, Configuración y Usuario.
- Botones llenos (azul o verde) con texto blanco; los secundarios, contorneados.

### Logo e iconografía

- **Logo:** dibujo lineal blanco de un marco de ventana de dos hojas con marcas de regla en el
  borde (medición + abertura). Se usa sobre fondo azul.
  Archivo: `shared/src/commonMain/composeResources/drawable/carpintelabblanco.png`.
- **Pictogramas:** cada tipo de abertura tiene un ícono negro, plano y de trazo grueso
  (`corrediza_ventana.png`, `ventana_batiente.png`, `puerta.png`, `mampara.png`,
  `mosquitero.png`, `banderola.png`, `pa_o_fijo.png`, `oscilobatiente_ventana.png`,
  `proyectante_des.png`, `cortinas.png`) en la misma carpeta `drawable/`. Sirven tal cual para la web.

## Tono de los textos

Español rioplatense, con voseo y lenguaje del oficio: directo, práctico, sin tecnicismos de software.

- Voseo: «configurá tu abertura», «exportá el presupuesto».
- Vocabulario del carpintero: abertura, perfil, serie/línea, hoja, marco, paño, vidrio, accesorios, cortes, presupuesto.
- Frases cortas sobre tiempo ahorrado y presupuestos sin errores, no sobre tecnología.

## Indicaciones para la web

La web es una landing de presentación y descarga; debe verse como una extensión de la app, con la
misma paleta, formas y tono.

**Secciones sugeridas, en orden:**

1. **Portada:** fondo azul marino, logo blanco, una frase de valor
   (p. ej. «Presupuestá aberturas de aluminio en minutos») y botones de descarga en verde.
2. **Cómo funciona:** los cuatro pasos (configurar → calcular → guardar → PDF), un ícono cada uno.
3. **Aberturas soportadas:** grilla de tarjetas blancas con el pictograma de cada tipo.
4. **Funciones:** catálogo editable, materiales usados, PDF personalizable, sincronización y uso sin conexión.
5. **Capturas:** celular y escritorio.
6. **Descarga:** Android y Windows.
7. **Pie:** contacto y datos del proyecto.

**Evitar:** degradados, colores fuera de la paleta, ilustraciones 3D, fotos de stock genéricas y
lenguaje técnico (KMP, Firebase, sync).

**Pendiente de definir:** enlaces de descarga, capturas reales y datos de contacto.
