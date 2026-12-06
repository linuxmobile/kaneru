---
translationKey: "flakes-homemanager-devshells-en-nix"
title: "Flakes de Nix, home-manager y devshells en la práctica"
description: "Cómo los flakes, home-manager y los devshells resuelven el problema de 'funciona en mi máquina'."
lang: es
tags: [Linux, DevOps, Development]
draft: false
published: 2024-03-12
---

Nix es un gestor de paquetes, pero llamarlo así se queda corto. Resuelve el problema de "funciona en mi máquina" de verdad: cada dependencia está fijada, cada build es el mismo, y si una actualización rompe algo, haces rollback.

NixOS aplica la misma idea a todo el sistema. Describes lo que quieres en un archivo de configuración y el sistema se ajusta a ello. Sin drift, sin actualizaciones a medio aplicar.

Las tres piezas encajan así.

## Flakes

Un flake es una descripción completa del entorno de un proyecto en un archivo `flake.nix`. Fija tus paquetes, tus versiones y el proceso de build, así que cualquiera que lo use obtiene el mismo resultado.

Aquí tienes un devshell de Rust y Leptos:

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

Ese entorno es idéntico estés en Buenos Aires, Barcelona o Bangkok.

Lo útil es compartirlo. En lugar de escribir docs de instalación que se quedan obsoletas, mandas a la gente al flake:

```bash
nix develop github:linuxmobile/kaku#rust
```

Un comando y están trabajando. Sin instrucciones de instalación, sin desajustes de versiones.

## Home-manager

Home-manager hace lo mismo para tu entorno de usuario. Dotfiles, config del shell, plugins del editor, ajustes de git: todo en un `home.nix`, todo versionado.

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

Mantén ese archivo en git, ejecuta home-manager en una máquina nueva y tu setup vuelve. Sin copiar carpetas ocultas de un portátil viejo y esperar acordarte de todo.

## Devshells

Un devshell es la versión a nivel de proyecto. `nix develop` te deja en un entorno aislado con exactamente las herramientas que ese proyecto necesita.

Aquí tienes uno de Python:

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

Todo el equipo tiene el mismo Python, el mismo virtualenv, el mismo shell hook. Si el entorno de alguien está roto, está roto para todos, lo que significa que se arregla.

La alternativa es el desastre de siempre: uno con Node 14, otro con Node 20, un paquete global que solo funciona en una máquina y un README que nadie actualizó. Un devshell hace que eso sea imposible.

```nix
{
  devShells = {
    my-project = pkgs.mkShell {
      buildInputs = [ pkgs.nodejs-14_x pkgs.nodePackages.yarn ];
    };
  };
}
```

## Qué consigues

Los flakes fijan el entorno, home-manager se encarga de tu config de usuario y los devshells gestionan cada proyecto. Juntos eliminan toda una categoría de bugs: los que solo existen porque dos máquinas son ligeramente distintas.

Una vez montado, `nix develop` es el único paso de instalación que cualquiera necesita.
