---
translationKey: "zig-error-handling-is-awesome"
lang: en
title: "Zig error handling is awesome"
published: 2025-12-02
draft: false
description: "Why Zig error handling is safer and cleaner than exceptions."
series: "Zig Features"
tags: ["zig"]
---

One of the first things you notice in Zig is that there are no exceptions. Errors are values, with enough syntax to keep handling them from turning into a chore.

## Errors are values

In Zig, an error is just a member of an error set. You can define them like enums:

```zig title="errors.zig"
const FileError = error{
    AccessDenied,
    FileNotFound,
    DiskQuota,
};
```

When a function might fail, its return type is prefixed with `!`. This is an **Error Union**.

```zig title="error_union.zig" {1}
fn openFile(path: []const u8) !void {
    if (path.len == 0) return FileError.FileNotFound;
    // ... logic ...
}
```

## The `try` keyword

`try` propagates the error up the stack with one word.

```zig title="try_usage.zig" {3}
fn loadConfig() !void {
    // If openFile fails, the error is returned immediately
    try openFile("config.json");
}
```

This is equivalent to checking the error and returning it if present, but much cleaner.

## Catching errors

If you want to handle the error, you use `catch`. You can provide a default value or run a block of code.

```zig title="catch_usage.zig" {2, 5}
// Provide a default value
const value = tryParse("123") catch 0;

// Run a block (payload capturing)
openFile("data.txt") catch |err| {
    std.debug.print("Failed to open file: {}", .{err});
    return;
};
```

You have to acknowledge that an error can happen, which is the point.
