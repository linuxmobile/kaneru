---
translationKey: "zig-comptime-magic"
title: "Zig comptime"
published: 2025-12-08
draft: false
description: "Entender la ejecución de código en tiempo de compilación en Zig."
series: "Zig Features"
tags: ["zig"]
lang: es
---

Zig no tiene un sistema de macros tradicional ni una sintaxis de plantillas compleja como C++. En su lugar, te permite ejecutar código Zig durante la compilación. Esta característica se llama `comptime`.

## Ejecutar código en tiempo de compilación

Puedes usar la palabra clave `comptime` para forzar que un bloque de código se ejecute mientras tu programa se está compilando.

```zig title="comptime_block.zig" {1}
const result = comptime {
    var sum = 0;
    var i = 0;
    while (i < 10) : (i += 1) {
        sum += i;
    }
    return sum;
};
```

Como `result` se calcula en tiempo de compilación, en el binario final es simplemente una constante `45`.

## Tipos genéricos

`comptime` también es la forma en que Zig maneja los genéricos. Un tipo genérico no es más que una función que devuelve un `type` en tiempo de compilación.

```zig title="generics.zig" {1}
fn List(comptime T: type) type {
    return struct {
        items: []T,
        len: usize,
    };
}

const IntList = List(i32);
const FloatList = List(f64);
```

Es potente porque usa la misma sintaxis que ya conoces en lugar de un lenguaje de plantillas aparte.

## Bucles inline

Incluso puedes usar `inline for` para desenrollar bucles en tiempo de compilación:

```zig title="inline_loop.zig" {1}
inline for (.{ "hello", "world" }) |word| {
    // This code is generated twice, once for "hello" and once for "world"
    std.debug.print("{s}\n", .{word});
}
```

El resultado es que la metaprogramación se parece a Zig normal.
