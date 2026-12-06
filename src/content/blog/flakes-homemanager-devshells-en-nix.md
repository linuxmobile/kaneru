---
title: "Nix flakes, home-manager and devshells in practice"
description: "How flakes, home-manager and devshells solve the 'works on my machine' problem."
tags: [Linux, DevOps, Development]
draft: false
published: 2024-03-12
---

Nix is a package manager, but calling it that undersells it. It solves the "works on my machine" problem properly: every dependency is pinned, every build is the same, and if an upgrade breaks something you roll back.

NixOS applies the same idea to the whole system. You describe what you want in a config file, and the system matches it. No drift, no half-applied updates.

That sounds abstract until you use it. Here's how the three pieces fit together.

## Flakes

A flake is a complete description of a project's environment in a `flake.nix` file. It pins your packages, your versions and the build process, so anyone using it gets the same result.

Here's a Rust and Leptos devshell:

```nix
{
  description = "Basic Rust devshell for NixOS users developing Leptos";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    rust-overlay.url = "github:oxalica/rust-overlay";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, rust-overlay, flake-utils, ... }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        overlays = [ (import rust-overlay) ];
        pkgs = import nixpkgs {
          inherit system overlays;
        };
      in
      with pkgs;
      {
        devShells.default = mkShell {
          buildInputs = [
            openssl
            pkg-config
            cacert
            cargo-make
            trunk
            (rust-bin.selectLatestNightlyWith( toolchain: toolchain.default.override {
              extensions = [ "rust-src" "rust-analyzer" ];
              targets = [ "wasm32-unknown-unknown" ];
            }))
          ] ++ pkgs.lib.optionals pkg.stdenv.isDarwin [
            darwin.apple_sdk.frameworks.SystemConfiguration
          ];

          shellHook = ''
            echo "Development environment ready"
          '';
        };
      }
    );
}
```

That environment is identical whether you're in Buenos Aires, Barcelona or Bangkok. Not "similar". Identical.

The useful part is sharing it. Instead of writing setup docs that go stale, you point people at the flake:

```bash
nix develop github:linuxmobile/kaku#rust
```

One command and they're working. No install instructions, no version mismatches.

## Home-manager

Home-manager does the same thing for your user environment. Dotfiles, shell config, editor plugins, git settings: all in one `home.nix`, all version-controlled.

```nix
{ config, pkgs, ... }:

{
  programs.zsh.enable = true;

  programs.vim = {
    enable = true;
    defaultEditor = true;
    plugins = with pkgs.vimPlugins; [
      youcompleteme
      vim-airline
    ];
  };

  programs.git = {
    enable = true;
    userName = "Your Name";
    userEmail = "you@example.com";
    extraConfig = {
      core = {
        editor = "vim";
      };
    };
  };
}
```

Keep that file in git, run home-manager on a new machine, and your setup is back. No copying hidden folders from an old laptop and hoping you remembered everything.

## Devshells

A devshell is the project-level version. `nix develop` drops you into an isolated environment with exactly the tools that project needs.

Here's a Python one:

```nix
{
  description = "Python development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils, ... }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs {
          inherit system;
        };
      in {
        devShells.default = pkgs.mkShell {
          buildInputs = [
            pkgs.python3
            pkgs.python3Packages.virtualenv
          ];
          shellHook = ''
            echo "Python environment ready"
          '';
        };
      });
}
```

Everyone on the team gets the same Python, the same virtualenv, the same shell hook. If someone's environment is broken, it's broken for everyone, which means it gets fixed.

The alternative is the usual mess: one person on Node 14, another on Node 20, a global package that only works on one machine, and a README nobody updated. A devshell makes that impossible.

```nix
{
  devShells = {
    my-project = pkgs.mkShell {
      buildInputs = [ pkgs.nodejs-14_x pkgs.nodePackages.yarn ];
    };
  };
}
```

## What you get

Flakes pin the environment, home-manager owns your user config, and devshells handle each project. Together they remove a whole category of bugs: the ones that only exist because two machines are slightly different.

Once it's set up, `nix develop` is the only setup step anyone needs.
