# Cómo agregar y cambiar cosas en tu portafolio

Todo se puede hacer desde la página de GitHub, sin instalar nada. Cada vez que guardas un cambio (commit) en la rama `main`, GitHub reconstruye el sitio solo, en uno o dos minutos: **https://pau-oj.github.io/pau_site/**

## Dos idiomas, un solo archivo

El sitio tiene un botón **Español / English** arriba a la derecha y recuerda la elección de cada visitante. Se abre en español si el navegador está en español, y en inglés para todos los demás (el comité del MIT). También puedes enlazar directo al español con `?lang=es`, por ejemplo `https://pau-oj.github.io/pau_site/?lang=es`.

No hay que duplicar nada. La regla es siempre la misma:

- **En los campos**, el inglés va en el campo normal y el español en el mismo nombre terminado en `_es`: `summary:` y `summary_es:`, `role:` y `role_es:`, `caption:` y `caption_es:`.
- **En el texto largo**, escribe primero en inglés, luego una línea que diga exactamente `<!-- es -->` y debajo el español.
- **Si falta el español**, se muestra el inglés. Puedes publicar una obra solo en inglés y traducirla después.
- Los textos fijos del sitio (menú, botones, títulos) están en `_data/i18n.yml`.

## El mapa del sitio

| Quieres cambiar… | Archivo |
|---|---|
| Una obra (texto, fotos, rol, video) | `_projects/nombre-de-la-obra.md` |
| Un boceto del Lab | `_lab/nombre.md` |
| Tu CV, publicaciones, charlas, exposiciones (salen en About) | `_data/cv.yml` |
| Trabajos de diseño (Aleph, Sintopía…), salen en About | `_data/practice.yml` |
| Las categorías del filtro de Works (Tangible Friction, Body Narratives, Living Systems, Lab) | `_data/lines.yml` |
| Tu correo, redes, descripción corta, imagen al compartir (`og_image`) | `_config.yml` |
| El texto de inicio (título y las 3 secciones del transecto) y los textos fijos | `_data/i18n.yml` (`hero_title`, `hero_sub`, `c1_text`, `c2_text`, `c3_text`…) |
| El texto de "Sobre mí" | `about.html` (bloque `data-l="en"` y bloque `data-l="es"`) |
| Colores y tipografías | `assets/css/site.css` (las primeras líneas) |

## Agregar una obra nueva (5 pasos)

1. **Sube las fotos.** En GitHub entra a `assets/projects/`, toca **Add file → Upload files**. En el nombre escribe primero la carpeta, por ejemplo `mi-obra/`, y arrastra las fotos. Usa JPG de máximo 2000 px de lado (pesan menos y el sitio carga rápido). Nombres sin espacios ni tildes: `mi-obra-1.jpg`.
2. **Copia la plantilla.** Abre `_projects/_plantilla.md`, copia todo el texto.
3. **Crea el archivo.** En `_projects/` toca **Add file → Create new file**, llámalo `mi-obra.md` (sin tildes, sin espacios, sin `_` al principio) y pega la plantilla.
4. **Llena los campos** entre las dos líneas `---`. Las reglas:
   - Lo que va después de `:` es el valor. Si tiene dos puntos o comillas dentro, ponlo entre comillas: `role: "Team; my role: code"`.
   - `lines:` son las categorías del filtro, entre corchetes; puede tener varias: `[tangible]`, `[body, systems]`. Opciones: `tangible` (Tangible Friction), `body` (Body Narratives), `systems` (Living Systems).
   - `tag:` y `tag_es:` es la etiqueta corta en naranja de la tarjeta, por ejemplo `Sound installation` / `Instalación sonora`.
   - `subtitle:` y `subtitle_es:` es la línea debajo del título en la tarjeta.
   - `featured: true` la muestra en "Selected Works" de la página de inicio (máximo 6).
   - `cover:` y `src:` empiezan con `/assets/projects/...`.
   - `video:` es solo el código del video de YouTube (lo que va después de `v=`).
   - Debajo del segundo `---` escribes el texto largo en inglés, luego `<!-- es -->` y el español. `## Título` hace un subtítulo; `*cursiva*`, `**negrita**`; una línea que empieza con `>` es una cita grande.
5. **Commit changes.** Espera 1–2 minutos y recarga el sitio. La obra aparece sola en Works, ordenada por año y dentro de sus categorías del filtro.

Si algo sale mal, GitHub te manda un correo diciendo "Page build failed" y la línea del error. Casi siempre es un `:` o una comilla sin cerrar.

## Agregar un boceto al Lab

Crea un archivo en `_lab/` copiando uno de los que ya están. Lleva `lines: [lab]`, título, año y, si tiene, `video:` de YouTube. Sale en Works dentro del filtro Lab / Sketches.

## Proceso e iteraciones de una obra

En cada obra puedes llenar `process:`: una lista de etapas con `stage`, `title`, `note`, y si aplica `failed` (qué falló), `decision` (qué cambiaste y por qué) e `img`. Mira Ladrilludo como ejemplo. Es lo que más le importa al comité: cómo piensas y cómo construyes, no solo la obra terminada.

## Portafolio en PDF

La página `/portfolio/` junta todas las obras, una por página. Ábrela, cambia el idioma si quieres, toca **Imprimir / guardar PDF** y elige "Guardar como PDF". El MIT acepta link o PDF.

## Lo que cada obra necesita para el MIT

Cada página tiene espacio para lo que el comité busca. Llénalo para cada obra importante:

- **question**: la pregunta de investigación en una frase.
- **role**: qué hiciste tú. En obras colectivas, sé específica.
- **system**: cómo funciona (entrada → proceso → salida).
- Un texto **Process** con prototipos, fallos y decisiones técnicas.
- **outputs**: a dónde llegó (paper, exposición, video, charla). Una obra sin salida es solo un proyecto de clase.

## Pendientes que dejé marcados

- Fotos de todas las obras menos Ladrilludo (las de la v1 nunca se subieron al repo).
- Centinela: qué construiste tú, dataset, modelo, fotos de Pabellón.
- Materialización de la Disonancia: la pregunta de investigación en una frase.
- Synthetic Ecosystems: año, equipo y tu rol.
- Revisa que cada video de YouTube sea el de su obra (los copié de la v1).
- CV en PDF: súbelo como `assets/cv/paula-ojeda-cv.pdf` y aparece el botón de descarga en About.

## Ver el sitio en tu computador (opcional)

Con Ruby instalado: `bundle install` y luego `bundle exec jekyll serve`, y abre http://localhost:4000/pau_site/

La versión anterior del sitio sigue en `v1/`.

## Versión 3 (rediseño)

- Inicio: el shader del transecto, las tres líneas de práctica (cada una con su sistema generativo, una obra clave y el enlace a sus obras), el mapa de conexiones por materiales y "Ahora". La obra clave de cada línea es la primera con `featured: true`.
- Obras (`/works/`): todas las obras con buscador y filtros por línea, material, medio y autoría. Se puede enlazar un filtro, por ejemplo `works/?mat=clay` o `works/?line=tangible`.
- Materiales: en cada obra `materials: [clay, fique]`. Las claves y sus nombres en inglés y español están en `_data/materials.yml`; si usas un material nuevo, agrégalo ahí. Los nombres de los medios en español están en `_data/media.yml`.
- El mapa de conexiones del inicio se arma solo con los materiales de cada obra.
- "Ahora" se edita en `_data/now.yml` (3 o 4 cosas puntuales).
- El shader está en `assets/js/field.js`; los tres sistemas generativos en `assets/js/gen.js`; los estilos en `assets/css/v3.css`.
- Las obras sin foto muestran estratos generados a partir del nombre de la obra.

### Red de conexiones (inicio) y colores

- Cada obra es un círculo con el color de su primera línea (`lines:`); si tiene una segunda línea aparece un anillo de ese color.
- Cada material es un cuadrado con el color de su familia. Las familias y sus colores están en `_data/material_cats.yml` (`color: "#a8552f"`). Para cambiar un color, edítalo ahí.
- Un material nuevo se agrega en `_data/materials.yml` con su campo `cat:` (una de las familias). Si no se le pone familia, queda en "Objetos encontrados".
- La red se dibuja sola a partir del campo `materials:` de cada obra: no hay que tocar código.
