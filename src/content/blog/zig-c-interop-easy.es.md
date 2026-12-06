---
translationKey: "zig-c-interop-easy"
title: "Zig y la interoperabilidad con C"
published: 2025-12-20
draft: false
description: "Cómo usar bibliotecas de C directamente en tu código Zig."
series: "Zig Features"
tags: ["zig"]
lang: es
---

Zig puede leer archivos de cabecera de C directamente. Sin bindings, sin capa de envoltura, sin generador.

## Importar cabeceras de C

Puedes importar cabeceras de C usando la función incorporada `@cImport`.

```zig title="c_import.zig" {1, 7}
const c = @cImport({
    @cInclude("stdio.h");
    @cInclude("stdlib.h");
});

pub fn main() void {
    _ = c.printf("Hello from C!\n");
}
```

Zig analiza el archivo de cabecera y expone los tipos y funciones de C como si fueran código Zig.

## Zig también es un compilador de C

El compilador de Zig (`zig cc`) puede compilar código C y C++. Esto significa que puedes mezclar fácilmente archivos C en la compilación de tu proyecto Zig.

## Traducir C a Zig

Zig incluso incluye una herramienta para traducir código C a código Zig automáticamente.

```bash title="Translate C to Zig" frame="terminal"
zig translate-c main.c
```

Eso es útil para portar un código heredado o para ver cómo se traduce una construcción de C a Zig.

## Sin sobrecarga de FFI

Zig comparte el diseño de memoria y la ABI de C, así que llamar a una función de C es solo una llamada a función.

```zig title="ffi.zig"
// Calling a standard C function
const time = c.time(null);
```

Por eso Zig encaja bien para extender un proyecto C existente o reescribirlo pieza a pieza.
