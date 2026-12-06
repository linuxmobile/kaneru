---
translationKey: "bugbounty-roadmap"
title: "Bug bounty en 2025: lo que le diría a alguien que recién empieza"
description: "Las expectativas, las herramientas, el método y el dinero del bug bounty, sin la fantasía de YouTube."
tags: [Programming]
published: 2025-03-30
draft: false
lang: es
---

El contenido de bug bounty en YouTube vendió una historia que no tiene nada que ver con el trabajo real. Instalas Burp, pasas un escáner y aparece un bug de $10K. Así no funcionan las cosas en 2025. La mayor parte del dinero se la llevan quienes eligieron un área y la aprendieron a fondo; el resto es leer documentación y probar lógica de negocio.

He pasado suficientes horas en programas sin salida como para saber qué consejos vale la pena repetir. Esta es la versión que me habría gustado tener.

## Primero, ajusta las expectativas

Las capturas de pagos de $20K son el 0,1%. Entre una y otra hay semanas mirando código que no se rompe. El trabajo es metódico: lees la documentación, entiendes la lógica de negocio y pruebas los casos límite.

Si empiezas de cero, calcula entre 6 y 12 meses antes de un pago que valga la pena. Eso con 15 o 20 horas por semana. El camino más rápido es aprender a fondo una clase de vulnerabilidad, no pasar por encima de diez.

También vas a enviar cosas que estás seguro de que son críticas y te van a responder "duplicado". O "comportamiento esperado". Esa es la experiencia normal, no una señal de que seas malo en esto. Arma un ritmo que puedas sostener, documenta lo que aprendes y busca gente a la que le importe el trabajo y no solo los pagos.

Y no dejes tu trabajo. Los bounties no deberían ser tu ingreso principal hasta que tengas un año de resultados constantes. Si piensas dedicarte a tiempo completo, ten seis meses de gastos cubiertos. He visto a buenos cazadores dejar el campo porque no aguantaron una mala racha, no porque no supieran encontrar bugs.

## Las bases que no puedes saltarte

Necesitas saber HTML, CSS y JavaScript mejor que la mayoría de los desarrolladores frontend. No las definiciones. Cómo se comporta de verdad la Same-Origin Policy, dónde tiene agujeros una Content Security Policy, qué es el DOM clobbering, cómo los frameworks modernos filtran datos a través del estado.

WebAssembly y Web Components son superficies de ataque que casi todo el mundo ignora. Vale la pena dedicarles tiempo porque los bounties son más altos y la competencia es menor.

Las redes también importan. Deberías poder construir a mano un payload de HTTP request smuggling. Correr un escáner no alcanza. Saber cómo se pueden abusar los proxies inversos, cómo funciona el DNS rebinding, dónde se rompen los WebSockets. HTTP/3 abrió vectores que las herramientas todavía no cubren, así que las pruebas manuales siguen rindiendo. Aprende Wireshark. El tráfico crudo muestra cosas que los escáneres se pierden.

Después, código. Rust, Go y Python son los útiles. Necesitas leer Rust lo suficientemente bien como para ver cuándo se rompió la seguridad de memoria, y Go como para detectar una condición de carrera. Más importante todavía: necesitas escribir tus propias herramientas. Todo el mundo corre los escáneres públicos y encuentra los mismos bugs. Quienes ganan de forma constante escriben scripts para el objetivo que tienen delante.

Para aprender, sáltate la mayoría de los canales de YouTube. Lee papers de conferencias como CCS y USENIX, avisos de seguridad de GitHub y reportes divulgados de HackerOne y Bugcrowd. Estudia la metodología detrás del bug. La Web Security Academy de PortSwigger sigue siendo buena. Los retos de RealWorld CTF se parecen más a aplicaciones reales. Las comunidades pequeñas de Discord son mejores que las grandes, porque la gente habla de lo que usa ahora y no de lo que funcionaba hace tres años.

## Herramientas

No necesitas un equipo de $3000. He visto principiantes comprar de todo antes de encontrar un solo bug. Empieza con Burp Suite Community, Amass, Subfinder y Nuclei. Con eso alcanza para probar una aplicación web.

Burp Professional cuesta $399 al año. Vale la pena después de tres a cinco meses de caza seria, no el primer día. De todos modos, el mejor retorno no es una suscripción: son las wordlists y los payloads personalizados para el stack que estás probando.

El recon cambió. Ya no se trata tanto de "encontrar cada activo" sino de "encontrar el activo que todos olvidaron": registros DNS viejos, vínculos de la cadena de suministro, pipelines de CI/CD que nadie vigila. Quienes encuentran buenos bugs no usan mejores escáneres. Correlacionan mejor los datos.

Automatiza el descubrimiento, no la explotación. Pon puntos de verificación en el flujo de trabajo y revisa la salida antes de escalar cualquier cosa. Cinco pistas que entiendes valen más que 500 alertas que no puedes evaluar.

## Dónde buscar

Los bugs de alto valor en 2025 son cadenas, no hallazgos aislados. SSRF que llega a credenciales de la nube, prototype pollution en serverless, recursión en GraphQL. Los bugs que cruzan un límite de confianza pagan varias veces más que un XSS aislado.

Las áreas saturadas son las aplicaciones web públicas. Los bypasses de autenticación ahí son una lotería. El análisis de firmware, los grafos de dependencias de la cadena de suministro, la integridad de CI/CD y el envenenamiento de modelos de ML tienen muchos menos duplicados. Pregúntate qué queda entre las responsabilidades de dos equipos. Esa brecha normalmente no tiene dueño y nadie la prueba.

Las adquisiciones son un buen terreno de caza por la misma razón. Cuando una empresa compra otra, las costuras de la integración quedan ásperas: permisos inconsistentes, endpoints huérfanos, aislamiento de tenants que nunca se diseñó para dos productos. Algunas empresas pagan multiplicadores por bugs en sistemas recién adquiridos porque saben que los puntos ciegos están ahí.

## Método

El debate entre sistemático e intuitivo es falso. Necesitas un proceso repetible para que tu intuición tenga dónde trabajar.

El mío es: mapear cada punto de entrada antes de probar ninguno, agrupar los objetivos por stack y función de negocio, y después probar primero los activos de alto valor. El proceso tiene que ser lo bastante flexible para distintos objetivos y lo bastante rígido para que no te saltes un vector porque te entusiasmó un endpoint.

Escribe bien los reportes. La mayoría falla en la comunicación, no en la validez. Di cuál es el impacto, muéstralo con un video, da el contexto de negocio y escribe pasos de reproducción que un ingeniero junior pueda seguir. Los buenos cazadores dedican cerca del 30% de su tiempo a documentar. Un bug medio bien explicado paga mejor que uno crítico que nadie entiende.

Protege tu tiempo. Si un camino no muestra nada después de una hora, anótalo y cambia. Trabaja en bloques de dos o tres horas con un objetivo. Mantén una cola de cosas para revisitar. Registra qué partes de tu método producen resultados de verdad.

Y especialízate. Elige una clase de vulnerabilidad, un stack o una industria, profundiza y después amplía. Un perfil en forma de T te permite ver conexiones que tanto un generalista como un especialista puro se pierden.

## Gente

El bug bounty es un campo más social de lo que parece. Un círculo pequeño de gente con habilidades complementarias encuentra cadenas que nunca encontrarías solo. Comparte métodos, mantén privados los objetivos.

Los mentores no salen de mensajes en frío que dicen "enséñame". Salen de preguntas concretas que demuestran que hiciste el trabajo: "Estoy atascado en la parte de DNS rebinding del bypass de SSRF que describiste, ¿me puedes explicar cómo funciona ese paso?". Búscalos entre ingenieros de seguridad, program managers y desarrolladores que conocen el sistema.

La reputación no son los totales de bounty. Es cómo manejas la divulgación, cómo respondes preguntas y si sigues presente durante la remediación. Los programas se acuerdan de eso.

El rechazo duele, y es la razón principal por la que la gente abandona. Documenta lo que aprendiste de cada duplicado. Espera 24 horas antes de responderle a un triager despectivo. Un reporte rechazado no es una persona rechazada.

## Dinero

Los ingresos por bounty llegan a rachas. Trátalos como trabajo freelance irregular, no como un salario.

Ten ahorrados seis meses de gastos. El reparto 40/30/30 es un modelo común: 40% para vivir, 30% para impuestos y 30% de vuelta a herramientas y aprendizaje. Págate un "salario" mensual con esas sumas grandes. Si tres meses seguidos quedan por debajo de tu mínimo, cambia la estrategia.

Las plataformas se quedan entre el 10 y el 25%, y los plazos de pago van de 30 a 90 días. La calidad de los reportes afecta tu acceso a programas privados más que la cantidad de envíos. Para quienes ganan de forma constante, las relaciones directas con los equipos de seguridad valen más que los bounties de plataforma.

No dependas de un solo ingreso. La consultoría, las herramientas, los writeups aprobados y la enseñanza usan el mismo conocimiento. Los cazadores más estables que conozco sacan entre el 40 y el 60% de sus ingresos de los bounties y el resto del trabajo que los rodea.

Aparta entre el 25 y el 35% para impuestos y administración. Lleva un registro de gastos. Tu laboratorio, los dispositivos de prueba y las herramientas son deducibles en muchos lugares. Si lo haces a escala, habla con un contador antes de necesitarlo.

## Ética y ley

Los documentos de alcance nunca son tan completos como dicen. Cuando algo es ambiguo, escribe tu razonamiento, respeta la intención del permiso y pregunta antes de probar. "¿Una persona razonable pensaría que esto está permitido?" es una buena prueba.

Los bugs de lógica de negocio son los peligrosos. Una prueba de concepto que interrumpe las operaciones puede terminar con una carrera aunque el bug sea real.

Respeta la confidencialidad. Da plazos de remediación realistas. Escala si la seguridad pública está en riesgo de verdad. Tacha los datos de las capturas, incluso en reportes privados. La paciencia durante la remediación construye confianza que después se convierte en invitaciones privadas.

Consigue la autorización por escrito. La CFAA y sus equivalentes varían según el país, y la ley de protección de datos agrega otra capa. El escaneo intenso sin límites de velocidad ha causado problemas legales dentro de programas autorizados. Si pruebas a través de fronteras, lee primero la ley local.

## Lo que viene

La IA está cambiando el descubrimiento, pero no encontrando los bugs por ti. Los LLM son buenos para leer un código base, mapear relaciones entre APIs y generar casos de prueba. Son malos para el abuso creativo de lógica de negocio, que es lo que más paga. Úsalos para escalar las partes aburridas y quédate tú con el pensamiento de explotación.

La vida media del conocimiento en seguridad es corta. Aprende principios fundamentales, no botones de herramientas. Dedica un trimestre a lo que esté a punto de volverse mainstream, antes de que se sature.

La regulación avanza hacia la divulgación obligatoria en sectores críticos y protecciones estándar para investigadores. Eso probablemente va a dividir el mercado entre industrias reguladas con programas estructurados y todo lo demás. El conocimiento de la industria va a importar más que otro escáner.

El juego a largo plazo no es encontrar más bugs. Es convertir la habilidad en algo más amplio: construir herramientas, asesorar en arquitectura, enseñar. Cazar, construir y enseñar se refuerzan entre sí. Esa es la parte que sigue en pie después de 2030.
