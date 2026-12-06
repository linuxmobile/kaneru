---
translationKey: "zig-c-interop-easy"
lang: en
title: "Zig and C interop"
published: 2025-12-20
draft: false
description: "How to use C libraries directly in your Zig code."
series: "Zig Features"
tags: ["zig"]
---

Zig can read C header files directly. No bindings, no wrapper layer, no generator.

## Importing C headers

You can import C headers using the built-in `@cImport` function.

```zig title="c_import.zig" {1, 7}
const c = @cImport({
    @cInclude("stdio.h");
    @cInclude("stdlib.h");
});

pub fn main() void {
    _ = c.printf("Hello from C!\n");
}
```

Zig parses the header file and exposes the C types and functions as if they were Zig code.

## Zig is also a C compiler

The Zig compiler (`zig cc`) can compile C and C++ code. This means you can easily mix C files into your Zig project build.

## Translating C to Zig

Zig even includes a tool to translate C code into Zig code automatically.

```bash title="Translate C to Zig" frame="terminal"
zig translate-c main.c
```

That's useful for porting a legacy codebase or seeing how one C construct maps to Zig.

## No FFI overhead

Zig shares C's memory layout and ABI, so calling a C function is just a function call.

```zig title="ffi.zig"
// Calling a standard C function
const time = c.time(null);
```

That's why Zig is a good fit for extending an existing C project or rewriting it piece by piece.
