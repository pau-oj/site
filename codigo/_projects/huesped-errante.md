---
order: 5
title: Huésped Errante
year: 2024
lines: [body, systems]
tag: "Bio-interaction"
tag_es: "Biointeracción"
subtitle: "Circuits mimicking biological decay"
subtitle_es: "Circuitos que imitan la descomposición biológica"
media: [Electronics, Sculpture, Code, Materials]
materials: [thermochromic, electronics]
solo: false
role: "Team; my role: electronics design, prototyping and code"
role_es: "Colectiva; mi rol: diseño electrónico, prototipado y código"
team: Natalia Salamanca (material research), Carolina Rodríguez (fabrication), Melany Aponte (concept), Paula Ojeda
team_es: "Natalia Salamanca (investigación de materiales), Carolina Rodríguez (fabricación), Melany Aponte (concepto), Paula Ojeda"
place: Bogotá
context: "CBU Arte y Ciencias, Universidad de los Andes, 2024-2"
context_es: "CBU Arte y Ciencias, Universidad de los Andes, 2024-2"
question: >-
  Can a surface behave like an intrusive thought: dormant, then spreading, then fading?
question_es: "¿Puede una superficie comportarse como un pensamiento intrusivo: dormida, luego expandiéndose, luego desvaneciéndose?"
summary: >-
  Aluminium, thermosensitive pigment and a circuit: two drawings that appear and vanish like a parasite.
summary_es: "Aluminio, pigmento termosensible y un circuito: dos dibujos que aparecen y se esfuman como un parásito."
system:
  - { label: Chemistry, title: Leuco dye, note: custom mix that shifts grey to white at 31 °C, label_es: "Química", title_es: "Pigmento leuco", note_es: "mezcla propia que cambia de gris a blanco a 31 °C" }
  - { label: Circuit, title: Resistive heating, note: two 110 V resistors under an aluminium disc, switched by relays, label_es: "Circuito", title_es: "Calentamiento resistivo", note_es: "dos resistencias a 110 V bajo un disco de aluminio, controladas con relés" }
  - { label: Logic, title: Arduino, note: two drawings appear and disappear in complementary 3-minute cycles, label_es: "Lógica", note_es: "dos dibujos aparecen y desaparecen en ciclos complementarios de 3 minutos" }
video: r6FxHO6_pq8
featured: true
cover: /assets/projects/huesped-errante/huesped-01-dibujo-termico.jpg
process:
  - stage: Research
    stage_es: Investigación
    title: Chemistry as a medium
    title_es: La química como medio
    note: "Starting from Adriana Marmorek's Máquinas Deseantes, we asked how principles of chemistry and physics change both the artwork and the viewer's experience."
    note_es: "A partir de Máquinas Deseantes de Adriana Marmorek, preguntamos cómo los principios de la química y la física transforman la obra y la experiencia de quien la mira."
  - stage: Material test
    stage_es: Prueba de material
    title: Leuco pigment, three ways
    title_es: Pigmento leuco, de tres formas
    note: "Leuco dyes turn transparent when heated because the solvent loses density and separates the colour from the acid."
    note_es: "Los pigmentos leuco se vuelven transparentes con el calor porque el solvente pierde densidad y separa el color del ácido."
    failed: "Mixed into varnish, the pigment did not change colour at all."
    failed_es: "Mezclado en barniz, el pigmento no cambió de color."
    decision: "Use it dry and granular: it turns grey to white instead of transparent, which fit the idea of an infection better."
    decision_es: "Usarlo seco y granular: pasa de gris a blanco en vez de volverse transparente, lo que encajó mejor con la idea de infección."
    img: /assets/projects/huesped-errante/huesped-proceso-03-prueba-calor.jpg
  - stage: Circuit
    stage_es: Circuito
    title: Heating wire drawn as the image
    title_es: El cable de calor dibuja la imagen
    note: "The heating wire was bent into each drawing and fixed under the aluminium disc; two resistors at 110 V, each on a relay controlled by an Arduino."
    note_es: "El cable de calor se dobló con la forma de cada dibujo y se fijó bajo el disco de aluminio; dos resistencias a 110 V, cada una en un relé controlado por un Arduino."
    img: /assets/projects/huesped-errante/huesped-proceso-01-resistencias.jpg
  - stage: Open questions
    stage_es: Preguntas abiertas
    title: What else can the pigment do?
    title_es: ¿Qué más puede hacer el pigmento?
    note: "Dissolved in water or oil? Under ultraviolet light? The material still has room to be explored."
    note_es: "¿Disuelto en agua o aceite? ¿Bajo luz ultravioleta? El material todavía tiene mucho por explorar."
gallery:
  - src: /assets/projects/huesped-errante/huesped-02-segundo-dibujo.jpg
    caption: "The second drawing appears as the first fades."
    caption_es: "El segundo dibujo aparece mientras el primero se desvanece."
  - src: /assets/projects/huesped-errante/huesped-03-pieza-en-reposo.jpg
    caption: "The piece at rest: the drawing is a faint memory in the grey."
    caption_es: "La pieza en reposo: el dibujo es un recuerdo tenue en el gris."
  - src: /assets/projects/huesped-errante/huesped-04-pigmento-granular.jpg
    caption: "Granular thermochromic pigment, close up."
    caption_es: "Pigmento termocromático granular, de cerca."
  - src: /assets/projects/huesped-errante/huesped-proceso-02-cable-y-pigmento.jpg
    caption: "Heating cable and pigment tests on the aluminium."
    caption_es: "Cable de calor y pruebas de pigmento sobre el aluminio."
  - src: /assets/projects/huesped-errante/huesped-proceso-04-conexion.jpg
    caption: "Wiring the piece."
    caption_es: "Conectando la pieza."
  - src: /assets/projects/huesped-errante/huesped-proceso-05-montaje.jpg
    caption: "Installing the piece in the room."
    caption_es: "Instalando la pieza en la sala."
---

*Huésped Errante* (Wandering Guest) is a living sculpture about the physical shape of intrusive thoughts. Its chemically responsive skin "breathes" in cycles of heat and cold: it stays dormant and invisible until heat makes it appear, bleaching the surface in mutating patterns before fading back into grey.

## Engineering material behaviour

The challenge was not changing colour but controlling **hysteresis**, the lag between heating and cooling. The circuit had to push 110 V through the resistors without burning the pigment layer.

Unlike a pixel, this material has memory: heat dissipates slowly, so the image lingers like a ghost. Under the aluminium disc, two resistors are switched by relays from an Arduino. Two drawings appear and disappear in complementary three-minute cycles: while one blooms, the other fades, so the surface is never at rest.

<!-- es -->

*Huésped Errante* es una escultura viva sobre la forma física de los pensamientos intrusivos. Su piel químicamente sensible "respira" en ciclos de calor y frío: permanece dormida e invisible hasta que el calor la hace aparecer, blanqueando la superficie en patrones que mutan antes de volver al gris.

## Diseñar el comportamiento del material

El reto no era cambiar de color sino controlar la **histéresis**, el desfase entre calentar y enfriar. El circuito tenía que llevar 110 V por las resistencias sin quemar la capa de pigmento.

A diferencia de un píxel, este material tiene memoria: el calor se disipa lento y la imagen se queda como un fantasma. Bajo el disco de aluminio, dos resistencias se activan con relés desde un Arduino. Dos dibujos aparecen y desaparecen en ciclos complementarios de tres minutos: mientras uno florece, el otro se apaga, y la superficie nunca está en reposo.
