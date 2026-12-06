---
translationKey: "zustand-vs-redux"
lang: en
title: "Zustand vs Redux: which one should you use?"
description: "Two React state managers, two very different trade-offs, and when I'd pick each."
tags: [React]
published: 2023-08-11
---

Zustand and Redux solve the same problem in opposite ways. One gives you a store and gets out of the way. The other gives you a structure and makes you follow it. Neither is wrong. It depends on the app.

## Zustand

[Zustand](https://zustand-demo.pmnd.rs/) is a small, hook-based state manager. You define a store, you use it, and that's most of the API.

```javascript
import create from "zustand";

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

No actions, no reducers, no provider wrapping your app. The bundle is around 1KB, so it costs almost nothing to add.

It's built on `useState` and `useReducer`, which is why it feels like React instead of something bolted onto it. If you know hooks, you already know most of Zustand. Components subscribe to the slice of state they use, so a change only re-renders the components that care about it.

The other difference is mutation. Redux wants immutable updates, which usually means spreading objects or adding Immer. Zustand lets you mutate state directly, though immutability is still the safer habit.

That's the whole pitch: less code, less ceremony, a smaller bundle.

## Redux

[Redux](https://redux.js.org/) is the one you'll find in large codebases, job listings and old tutorials. It keeps state in one store, updates it through actions and reducers, and enforces a one-way data flow.

The structure is the point. Every change goes through an action, so you can log it, replay it, and see exactly what happened. Redux DevTools gives you action replay, state diffing and time-travel debugging. When a bug depends on five things happening in order, that's worth the boilerplate.

Redux Toolkit (RTK) cut most of the boilerplate people complained about. Middleware handles async logic: Thunk for the simple cases, Saga or Observable when you need more control.

```javascript
const store = createStore(rootReducer, applyMiddleware(thunk, logger));
```

It also scales. Normalised state keeps nested data from turning into a mess, and the action/reducer pattern stays readable when the app has dozens of features instead of three.

The cost is size and ceremony. Redux with RTK is around 2KB, still small, but you write more code before anything works. For a small app that's a bad trade.

## The comparison

| Feature | Zustand | Redux |
| --- | --- | --- |
| Boilerplate | Minimal | More, but RTK helps |
| Learning curve | Easy if you know hooks | Steeper: actions, reducers, middleware |
| Bundle size | ~1KB | ~2KB with RTK |
| Performance | Selective re-renders | Slightly slower, but optimised |
| Debugging | Basic, custom middleware needed | Time-travel debugging |
| Best for | Small to medium apps, prototyping | Large apps with complex state |

## What I'd pick

If you're starting a small or medium project, use Zustand. You'll have a working store in ten lines and you won't spend the afternoon wiring providers.

If the app is large, or the state logic is complex enough that you need to replay actions to debug it, use Redux. The structure pays for itself once more than one person is changing the same state.

The mistake is picking Redux for a to-do app because it's "the standard", or picking Zustand for a dashboard with twenty interdependent features because it's less code. Match the tool to the size of the problem.

## Further reading

- [Zustand docs](https://zustand-demo.pmnd.rs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
