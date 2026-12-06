---
translationKey: "dear-opensource"
title: "Queridos proyectos de código abierto"
description: "Contribuir es difícil por razones que no tienen nada que ver con el código."
tags: [Linux]
draft: false
published: 2025-02-06
lang: es
---

Pasas horas en un parche. Lo pruebas, escribes la descripción, revisas el diff dos veces y entonces pulsas "Submit pull request". Después de años haciendo esto, todavía me pongo nervioso en ese momento.

Después llega el feedback. A veces es útil. A veces no.

Sigo contribuyendo igual, porque las buenas interacciones valen la pena. Pero hay un lado del código abierto que nadie pone en las charlas de conferencias.

## Proyectos grandes

Conseguir que fusionen un parche en un proyecto importante requiere paciencia. He visto pull requests quedarse durante meses en nixpkgs, enterrados poco a poco bajo otros nuevos. Eso no es un problema de Nix. Pasa en el kernel de Linux, en React, en cualquier cosa con muchos contribuidores.

Un proyecto grande no es difícil solo porque el código sea difícil. La documentación suele estar desactualizada. Preparar el entorno de desarrollo puede llevar días. El código base da por sentado conocimientos que todavía no tienes. Y aunque tu parche sea bueno, puede que no encaje con el rumbo que los mantenedores quieren darle al proyecto.

Después está el tiempo. La mayoría de los mantenedores principales tienen un trabajo a tiempo completo. Revisan contribuciones alrededor de eso, y las correcciones de seguridad van antes que tu pequeña mejora. Es razonable, pero significa que alguien que recién empieza puede esperar mucho por una primera respuesta.

## La parte emocional

Antes de pulsar enviar, leo mi propio código con más cuidado que el de cualquier otra persona. No solo por bugs. Porque sé que va a ser público.

He ensayado explicaciones de decisiones de diseño antes de publicarlas. Me he preparado para preguntas que al final nadie hizo. Es una sensación extraña, como si cada línea estuviera sobre un escenario.

El síndrome del impostor golpea fuerte aquí. Me he preguntado si tenía derecho a sugerir cambios en un proyecto que usan miles de personas. ¿Y si se me escapa algo obvio? ¿Y si los mantenedores piensan que soy un aficionado? Quizá debería esperar a saber más.

La cosa es que los desarrolladores con experiencia también lo sienten. Cuando un mantenedor cuestiona tu enfoque delante de todos, es difícil no tomarlo como algo personal. Una revisión de código se trata del código, pero no siempre se siente así.

He visto a gente alejarse de una contribución después de una mala revisión. El trabajo estaba bien. El tono no.

Compara estas dos:

```diff
- "This implementation is completely wrong and shows a lack of understanding of basic principles."
+ "While this approach is creative, here's why a different pattern might work better in this context..."
```

La información es la misma. El efecto es muy distinto. Kubernetes tiene guías de experiencia para contribuidores justamente por esto. Los proyectos sostenibles tienen que pensar en las personas, no solo en el código.

Aprender a separar la crítica de tu propio valor lleva tiempo. Está bien tomarte un descanso. Está bien pedir ayuda. Está bien elegir proyectos donde la gente se trata bien.

Detrás de cada pull request hay alguien que decidió gastar su tiempo libre en mejorar tu software. Los proyectos que lo recuerdan son los que duran.

## Los proyectos pequeños son mejores

Después de un proyecto grande, uno pequeño se siente como otro mundo.

Cuando un proyecto tiene menos de cien estrellas, normalmente estás hablando con la persona que lo escribió. Me han respondido mantenedores en horas, me han explicado el diseño por Discord y me han agradecido un arreglo. Eso no pasa seguido en un proyecto con diez mil issues abiertos.

El código base es lo suficientemente pequeño como para entenderlo en una tarde. La documentación es corta pero suele estar al día. Hay menos dependencias, así que la configuración no te come el fin de semana. Y tu cambio importa: un arreglo de bug puede representar un porcentaje real del proyecto.

También recibes feedback en días en vez de meses. Las discusiones se sienten como conversaciones, no como evaluaciones. El mantenedor sabe tu nombre. Hay espacio para intentar algo y equivocarte.

Una respuesta típica:

```diff
+ Maintainer: "Hey, thanks for this PR! This is exactly what we needed.
+ I have a couple of small suggestions, but overall this is great work!
+ Would you be interested in helping maintain this feature going forward?"
```

Así es como un contribuidor se convierte en mantenedor.

## Cómo encontrarlos

Busca proyectos con entre 50 y 500 estrellas. Fíjate en que estén activos pero no desbordados. Lee algunos PR recientes y mira cómo habla el mantenedor con la gente. Empieza por algo que uses de verdad.

Algunos que recomendaría: [tldr-pages](https://github.com/tldr-pages/tldr) para páginas de manual, [carbon](https://github.com/carbon-app/carbon) para capturas de código, [zx](https://github.com/google/zx) para scripting.

Una primera contribución a menudo se convierte en más. La gente se vuelve mantenedora, arranca sus propios proyectos o simplemente hace amigos. Esos proyectos pequeños son la base de todo el ecosistema. No reciben la atención que reciben Linux o Kubernetes, y muchas veces son donde contribuir es realmente divertido.
