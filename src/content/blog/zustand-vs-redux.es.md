---
translationKey: "zustand-vs-redux"
title: "Zustand vs Redux: ¿cuál deberías usar?"
description: "Dos gestores de estado para React, dos formas muy distintas de plantear el intercambio, y cuándo elegiría cada uno."
tags: [React]
published: 2023-08-11
lang: es
---

Zustand y Redux resuelven el mismo problema de formas opuestas. Uno te da un store y se aparta del camino. El otro te da una estructura y te obliga a seguirla. Ninguno está mal. Depende de la app.

## Zustand

[Zustand](https://zustand-demo.pmnd.rs/) es un gestor de estado pequeño basado en hooks. Defines un store, lo usas, y esa es prácticamente toda la API.

```javascript
import create from "zustand";

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

Sin acciones, sin reducers, sin un provider envolviendo tu app. El bundle ronda 1KB, así que añadirlo no cuesta casi nada.

Está construido sobre `useState` y `useReducer`, y por eso se siente como React en vez de como algo atornillado encima. Si conoces los hooks, ya conoces casi todo Zustand. Los componentes se suscriben a la porción del estado que usan, así que un cambio solo vuelve a renderizar los componentes a los que les importa.

La otra diferencia es la mutación. Redux quiere actualizaciones inmutables, lo que normalmente significa hacer spread de objetos o añadir Immer. Zustand te deja mutar el estado directamente, aunque la inmutabilidad sigue siendo la costumbre más segura.

Esa es toda la propuesta: menos código, menos ceremonia, un bundle más pequeño.

## Redux

[Redux](https://redux.js.org/) es el que encontrarás en bases de código grandes, ofertas de empleo y tutoriales antiguos. Guarda el estado en un único store, lo actualiza mediante acciones y reducers, y exige un flujo de datos unidireccional.

La estructura es el punto. Cada cambio pasa por una acción, así que puedes registrarlo, reproducirlo y ver exactamente qué pasó. Redux DevTools te da reproducción de acciones, diferencias de estado y depuración con viaje en el tiempo. Cuando un bug depende de que cinco cosas ocurran en orden, merece la pena el código repetitivo.

Redux Toolkit (RTK) recortó buena parte del código repetitivo que la gente criticaba. El middleware se encarga de la lógica asíncrona: Thunk para los casos sencillos, Saga u Observable cuando necesitas más control.

```javascript
const store = createStore(rootReducer, applyMiddleware(thunk, logger));
```

También escala. El estado normalizado evita que los datos anidados se conviertan en un desastre, y el patrón acción/reducer sigue siendo legible cuando la app tiene docenas de funcionalidades en vez de tres.

El coste es el tamaño y la ceremonia. Redux con RTK ronda los 2KB, sigue siendo pequeño, pero escribes más código antes de que algo funcione. Para una app pequeña, es un mal intercambio.

## La comparación

| Característica | Zustand | Redux |
| --- | --- | --- |
| Código repetitivo | Mínimo | Más, pero RTK ayuda |
| Curva de aprendizaje | Fácil si conoces los hooks | Más empinada: acciones, reducers, middleware |
| Tamaño del bundle | ~1KB | ~2KB con RTK |
| Rendimiento | Re-renderizados selectivos | Algo más lento, pero optimizado |
| Depuración | Básica, hace falta middleware propio | Depuración con viaje en el tiempo |
| Ideal para | Apps pequeñas y medianas, prototipos | Apps grandes con estado complejo |

## Qué elegiría

Si estás empezando un proyecto pequeño o mediano, usa Zustand. Tendrás un store funcionando en diez líneas y no pasarás la tarde conectando providers.

Si la app es grande, o la lógica del estado es lo bastante compleja como para necesitar reproducir acciones para depurarla, usa Redux. La estructura se paga sola en cuanto más de una persona cambia el mismo estado.

El error es elegir Redux para una app de tareas porque es "el estándar", o elegir Zustand para un dashboard con veinte funcionalidades interdependientes porque tiene menos código. Ajusta la herramienta al tamaño del problema.

## Para seguir leyendo

- [Documentación de Zustand](https://zustand-demo.pmnd.rs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
