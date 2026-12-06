---
translationKey: "zig-error-handling-is-awesome"
title: "El manejo de errores de Zig es genial"
published: 2025-12-02
draft: false
description: "Por qué el manejo de errores de Zig es más seguro y más limpio que las excepciones."
series: "Zig Features"
tags: ["zig"]
lang: es
---

Una de las primeras cosas que notas en Zig es que no hay excepciones. Los errores son valores, con la sintaxis suficiente para que manejarlos no se convierta en una carga.

## Los errores son valores

En Zig, un error es simplemente un miembro de un conjunto de errores. Puedes definirlos como enums:

```zig title="errors.zig"
const FileError = error{
    AccessDenied,
    FileNotFound,
    DiskQuota,
};
```

Cuando una función puede fallar, su tipo de retorno lleva el prefijo `!`. Esto es una **Error Union**.

```zig title="error_union.zig" {1}
fn openFile(path: []const u8) !void {
    if (path.len == 0) return FileError.FileNotFound;
    // ... logic ...
}
```

## La palabra clave `try`

`try` propaga el error hacia arriba en la pila con una sola palabra.

```zig title="try_usage.zig" {3}
fn loadConfig() !void {
    // If openFile fails, the error is returned immediately
    try openFile("config.json");
}
```

Esto equivale a comprobar el error y devolverlo si está presente, pero mucho más limpio.

## Capturar errores

Si quieres manejar el error, usas `catch`. Puedes proporcionar un valor por defecto o ejecutar un bloque de código.

```zig title="catch_usage.zig" {2, 5}
// Provide a default value
const value = tryParse("123") catch 0;

// Run a block (payload capturing)
openFile("data.txt") catch |err| {
    std.debug.print("Failed to open file: {}", .{err});
    return;
};
```

Tienes que reconocer que un error puede ocurrir, y eso es precisamente lo importante.
