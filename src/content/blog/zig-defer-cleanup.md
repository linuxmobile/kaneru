---
translationKey: "zig-defer-cleanup"
lang: en
title: "Zig defer"
published: 2025-12-14
draft: false
description: "How defer cleans up resources without the usual C bookkeeping."
series: "Zig Features"
tags: ["zig"]
---

Resource management is hard in C. You have to remember to free memory, close files, and release locks. If you return early from a function, it's easy to forget a cleanup step. Zig solves this with `defer`.

## How defer works

The `defer` statement schedules a block of code to run when the current scope exits. It runs whether the scope ends with `return`, by reaching the end, or by breaking out of a loop.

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

## Memory management

`defer` is especially useful with allocators. You can allocate memory and immediately schedule its release.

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

## Stack-like execution

If you have multiple `defer` statements, they run in reverse order of definition (LIFO).

```zig title="lifo_defer.zig" {2-3}
{
    defer std.debug.print("First\n", .{});
    defer std.debug.print("Second\n", .{});
    // Prints:
    // Second
    // First
}
```

That removes a whole category of leak bugs, and you don't have to remember a cleanup label for every early return.
