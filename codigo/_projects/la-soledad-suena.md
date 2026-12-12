---
order: 10
title: La Soledad Suena
year: 2025
lines: [systems, body]
tag: "Immersive data"
tag_es: "Datos inmersivos"
subtitle: "Translating silence into sound"
subtitle_es: "Traducir el silencio en sonido"
media: [Installation, Sound, Code]
materials: [sensors, electronics]
solo: false
role: "Team; my role: visual programming in TouchDesigner, hardware setup, sound design"
role_es: "Colectiva; mi rol: programación visual en TouchDesigner, montaje de hardware, diseño sonoro"
team: Ian Sebastián (art direction), Mariana Díaz (spatial design), Daniela Reyes (graphic design, original poem; Universidad Nacional), Lorena Reyes (industrial design; UNAM), Paula Ojeda
team_es: "Ian Sebastián (dirección de arte), Mariana Díaz (diseño espacial), Daniela Reyes (diseño gráfico, poema original; Universidad Nacional), Lorena Reyes (diseño industrial; UNAM), Paula Ojeda"
place: Bogotá
context: "Cuerpos y artefactos digitales (ARQDIS, DISO 2431), Universidad de los Andes, 2025-1. Open showing on May 23, 2025."
context_es: "Cuerpos y artefactos digitales (ARQDIS, DISO 2431), Universidad de los Andes, 2025-1. Muestra abierta el 23 de mayo de 2025."
summary: >-
  Kinect and TouchDesigner turn a poem about loneliness into a room that reacts to the body.
summary_es: "Kinect y TouchDesigner convierten un poema sobre la soledad en un cuarto que reacciona al cuerpo."
question: >-
  Is loneliness silence, or a frequency you only hear when you move inside it?
question_es: "¿La soledad es silencio, o una frecuencia que solo se oye cuando te mueves dentro de ella?"
video: Jkfzf48_umk
system:
  - { label: Sensing, title: Kinect depth sensor, note: real-time skeletal and point-cloud tracking, label_es: "Sensado", title_es: "Sensor de profundidad Kinect", note_es: "seguimiento de esqueleto y nube de puntos en tiempo real" }
  - { label: Computation, title: TouchDesigner, note: GLSL shading and reactive visual logic, label_es: "Cómputo", note_es: "shaders GLSL y lógica visual reactiva" }
  - { label: Sound, title: Generative soundscape, note: field recordings of domestic noise and synthesis, label_es: "Sonido", title_es: "Paisaje sonoro generativo", note_es: "grabaciones de ruido doméstico y síntesis" }
cover: /assets/projects/la-soledad-suena/soledad-01-cama-y-poema.jpg
outputs:
  - { when: "May 23, 2025", what: "Open showing, Universidad de los Andes", when_es: "23 de mayo de 2025", what_es: "Muestra abierta, Universidad de los Andes" }
  - { when: 2025, what: "Project on Behance", url: "https://www.behance.net/gallery/227174533/La-soledad-suena", what_es: "Proyecto en Behance" }
gallery:
  - src: /assets/projects/la-soledad-suena/soledad-02-poema-libro.jpg
    caption: "The poem by Daniela Reyes that the installation starts from."
    caption_es: "El poema de Daniela Reyes del que parte la instalación."
  - clip: /assets/projects/la-soledad-suena/soledad-clip-01-cama.mp4
    caption: "The bed, the only lit object in the room."
    caption_es: "La cama, el único objeto iluminado del cuarto."
  - src: /assets/projects/la-soledad-suena/soledad-03-afiche-y-sala.jpg
    caption: "Poster and the room during the open showing."
    caption_es: "Afiche y sala durante la muestra abierta."
---

*La Soledad Suena* translates the poetic structure of loneliness into a reactive space. A Kinect captures the room's depth map and isolates the visitor; that data drives the opacity and distortion of the projection, leaving a ghostly latency between a person and their digital shadow.

The silence of the room is deceptive. As the body moves, it triggers layers of domestic noise, the hum of a fridge, the friction of fabric, so the visitor has to inhabit the soundscape of isolation. My role was to translate Daniela Reyes' poem into code, metaphors into algorithms.

<!-- es -->

*La Soledad Suena* traduce la estructura poética de la soledad a un espacio reactivo. Un Kinect capta el mapa de profundidad del cuarto y aísla a quien visita; esos datos controlan la opacidad y la distorsión de la proyección y dejan un retraso fantasmal entre la persona y su sombra digital.

El silencio del cuarto engaña. Cuando el cuerpo se mueve, activa capas de ruido doméstico, el zumbido de una nevera, el roce de la tela, y quien visita tiene que habitar el paisaje sonoro del aislamiento. Mi rol fue traducir el poema de Daniela Reyes a código, las metáforas a algoritmos.
