---
translationKey: "zig-defer-cleanup"
title: "Zig defer"
published: 2025-12-14
draft: false
description: "Cómo defer limpia recursos sin la contabilidad habitual de C."
series: "Zig Features"
tags: ["zig"]
lang: es
---

La gestión de recursos es difícil en C. Tienes que acordarte de liberar memoria, cerrar archivos y liberar bloqueos. Si regresas antes de tiempo de una función, es fácil olvidar un paso de limpieza. Zig resuelve esto con `defer`.

## Cómo funciona defer

La sentencia `defer` programa un bloque de código para ejecutarse cuando el ámbito actual termina. Se ejecuta tanto si el ámbito termina con `return`, como si llega al final, o si se sale de un bucle.

```zig title="defer_basic.zig" {4}
fn processFile() !void {
    var file = try std.fs.cwd().openFile("data.txt", .{});
    // This will run when the function returns, no matter what
    defer file.close();

    var buffer: [1024]u8 = undefined;
    const bytes_read = try file.readAll(&buffer);
    // ... process data ...
}
```

## Gestión de memoria

`defer` es especialmente útil con los allocators. Puedes reservar memoria y programar su liberación de inmediato.

```zig title="memory_management.zig" {3}
fn heavyComputation(allocator: std.mem.Allocator) !void {
    const data = try allocator.alloc(u8, 1024);
    defer allocator.free(data);

    // Use 'data' safely knowing it will be freed
    // even if an error occurs later
    try performStep1(data);
    try performStep2(data);
}
```

## Ejecución en orden de pila

Si tienes varias sentencias `defer`, se ejecutan en orden inverso al de definición (LIFO).

```zig title="lifo_defer.zig" {2-3}
{
    defer std.debug.print("First\n", .{});
    defer std.debug.print("Second\n", .{});
    // Prints:
    // Second
    // First
}
```

Eso elimina toda una categoría de bugs de fugas, y no tienes que recordar una etiqueta de limpieza para cada retorno anticipado.
