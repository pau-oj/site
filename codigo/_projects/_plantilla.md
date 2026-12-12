---
# ─── PLANTILLA ─────────────────────────────────────────────────────────
# 1. Copia este archivo y renómbralo con el nombre de la obra, sin espacios
#    ni tildes, por ejemplo: mi-obra-nueva.md  (NO empiece con _ )
# 2. Llena los campos. Lo que no sepas, bórralo o déjalo vacío.
#    Los campos que terminan en _es son el español. Si faltan, se ve el inglés.
# 3. Sube las fotos a  assets/projects/mi-obra-nueva/
# Este archivo empieza con _ y por eso no aparece en el sitio.
# ───────────────────────────────────────────────────────────────────────
title: Nombre de la obra
order: 14             # posición en la página de Obras (1 = primera)
year: 2026
lines: [tangible]      # una o varias: tangible, body, systems (ver _data/lines.yml)
tag: "Public inquiry"    # la etiqueta corta [ EN CORCHETES ] de la tarjeta
tag_es: "Indagación pública"
subtitle: "One short line under the title"
subtitle_es: "Una línea corta bajo el título"
media: [Installation, Sound]   # medios, en inglés y con mayúscula
materials: [clay, textile]   # materiales: usa las claves de _data/materials.yml (agrega nuevas allí)
solo: true              # true si es individual, false si es colectiva
role: Solo              # o "Team; my role: electronics and code"
team: ""                # nombres de colaboradores
place: Bogotá
context: ""             # curso, residencia, festival, beca
status: ""              # "In progress", "Paper in progress"... vacío si está terminada
question: "The research question of the work, in one sentence."
question_es: "La pregunta de investigación de la obra, en una frase."
summary: "One or two sentences for the card in the index."
summary_es: "Una o dos frases para la tarjeta del índice."
role_es: Individual       # el rol en español (si lo dejas vacío, se ve el inglés)
status_es: ""
context_es: ""
cover: /assets/projects/mi-obra-nueva/portada.jpg   # vacío = portada generada
gallery:
  - src: /assets/projects/mi-obra-nueva/foto-1.jpg
    caption: Caption in English.
    caption_es: Pie de foto en español.
video: ""               # solo el código del video de YouTube, ej. ulWG0LUPL2g
system:                 # cómo funciona: entrada, proceso, salida
  - { label: Input, title: Sensor, note: what it senses, label_es: Entrada, note_es: qué capta }
  - { label: Process, title: Code, note: what it does, label_es: Proceso, title_es: Código, note_es: qué hace }
  - { label: Output, title: Sound, note: what it makes, label_es: Salida, title_es: Sonido, note_es: qué produce }
process:                # proceso e iteraciones: prototipos, fallos y decisiones
  - stage: Prototype 1
    stage_es: Prototipo 1
    title: What you built first
    title_es: Lo primero que construiste
    note: What it did.
    note_es: Qué hacía.
    failed: What did not work.          # opcional
    failed_es: Qué no funcionó.
    decision: What you changed and why. # opcional
    decision_es: Qué cambiaste y por qué.
    img: /assets/projects/mi-obra-nueva/prototipo-1.jpg   # opcional
outputs:                # a dónde llegó: paper, expo, video, charla
  - { when: 2026, what: "Exhibition at ...", what_es: "Exposición en ...", url: "" }
featured: false         # true para que salga marcada en el inicio
---

The long text of the work, in English, in normal paragraphs.

## Why

Why this work exists.

## Process

How you made it, what failed, what you learned.

<!-- es -->

Aquí va el mismo texto en español. Todo lo que está debajo de la línea
<!-- es --> se muestra cuando el sitio está en español.

## Por qué

## Proceso
