---
translationKey: "the-art-of-nix"
title: "NixOS para desarrolladores"
description: "Configuración declarativa, rollbacks y entornos de desarrollo reproducibles, explicados con la config que uso."
draft: false
tags: [Linux]
published: 2024-01-26
lang: es
---

**Nix** es un gestor de paquetes declarativo. Describes el estado que quieres en un archivo de configuración y Nix lo construye. No es "ejecuta estos comandos y reza", ni "instala esto y luego arregla la dependencia rota". Escribes lo que quieres y el resultado es el mismo siempre.

**NixOS** es una distribución Linux construida sobre ese gestor de paquetes. Configuración declarativa, sistemas reproducibles y actualizaciones que puedes deshacer.

## Cómo funciona NixOS

Todo el sistema vive en archivos de configuración bajo control de versiones. Cambias el archivo, reconstruyes y el sistema se ajusta a él. Si el cambio está mal, arrancas la generación anterior y ya estás de vuelta.

Los flakes se encargan de la reproducibilidad. Si has usado `package-lock.json` en Node, `flake.lock` hace lo mismo para todo tu sistema: versiones exactas, fuentes, hashes y el grafo de dependencias. Dos máquinas con el mismo lock file construyen lo mismo.

Cambiar de entorno de escritorio es un buen ejemplo. En la mayoría de distribuciones instalas GNOME encima de KDE y acabas con los dos más los restos. En NixOS es una línea:

```nix title="configuration.nix" del={4} ins={5}
# replace plasma5 with gnome
xserver = {
  enable = true;
  desktopManager.plasma5 = {
  desktopManager.gnome = {
    enable = true;
  };
}
```

## Rollbacks

Cada reconstrucción crea una generación nueva. GRUB las lista todas, así que puedes arrancar una más antigua si una actualización rompe algo. Sin USB en vivo, sin modo rescate. Solo eliges la entrada anterior.

```bash title="GRUB Menu"
# GNU GRUB VERSION 2.02
*NixOS - Configuration 129 (2024-01-23)
*NixOS - Configuration 128 (2024-01-16)
*NixOS - Configuration 127 (2023-11-28)
```

## Dependencias

Los gestores de paquetes suelen romperse cuando dos paquetes quieren versiones distintas de la misma librería. Nix lo evita porque cada paquete vive en su propia ruta del store, con un nombre basado en el hash de sus entradas.

Eso significa que dos versiones del mismo paquete pueden convivir. Actualizar un proyecto no toca otro. Nada se comparte a menos que Nix diga que sí.

## Comunidad

nixpkgs es el repositorio de paquetes, y se mantiene con contribuciones. La gente comparte sus configs en GitHub, Discord y Telegram, así que cuando te atascas normalmente hay alguien que ya lo resolvió.

## Entornos de desarrollo con Nix

Nix no es solo para el sistema operativo. Puedes definir un entorno de desarrollo que fija cada herramienta que necesita un proyecto, y cualquiera con el flake obtiene el mismo.

Los flakes te dan builds deterministas, un lock file, dependencias aisladas y una config que puedes compartir. Este es un entorno de JavaScript:

```nix title="flake.nix"
{
  description = "Example JavaScript development environment";

  # Flake inputs
  inputs = {
    nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.2305.491812.tar.gz";
  };

  # Flake outputs
  outputs = { self, nixpkgs }:
    let
      # Systems supported
      allSystems = [
        "x86_64-linux" # 64-bit Intel/AMD Linux
        "aarch64-linux" # 64-bit ARM Linux
        "x86_64-darwin" # 64-bit Intel macOS
        "aarch64-darwin" # 64-bit ARM macOS
      ];

      # Helper to provide system-specific attributes
      forAllSystems = f: nixpkgs.lib.genAttrs allSystems (system: f {
        pkgs = import nixpkgs { inherit system; };
      });
    in
    {
      # Development environment output
      devShells = forAllSystems ({ pkgs }: {
        default = pkgs.mkShell {
          # The Nix packages provided in the environment
          packages = with pkgs; [
            nodejs_18 # Node.js 18, plus npm, npx, and corepack
          ];
        };
      });
    };
}
```

Ejecútalo desde el repo y aterrizas en el shell:

```bash
# Initialize a JavaScript development environment from a GitHub repository
nix develop "github:linuxmobile/dotfiles#javascript"
```

```bash
(nix:linuxmobile-env) bash-5.1$
```

`type node` muestra de dónde viene:

```bash
# Check Node.js installation path
type node

# Output shows isolated installation
node is /nix/store/i88kh2fd03f5fsd3a948s19gliggd2wd-nodejs-18.12.1/bin/node
```

El mismo patrón funciona para Rust, Go, Haskell, Python y cualquier otra cosa que empaquete nixpkgs. También puedes ejecutar Node 18 en un proyecto y Node 22 en otro sin tocar ninguno.

## Flutter y Godot

Los flakes también sirven fuera de la web. Este es un entorno de Flutter con el SDK de Android y un emulador:

```nix title="flake.nix"
{
  description = "Flutter development environment with Android Emulator";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    systems.url = "github:nix-systems/default-linux";
    flake-parts.url = "github:hercules-ci/flake-parts";
    flake-parts.inputs.nixpkgs-lib.follows = "nixpkgs";
  };

  outputs = {flake-parts, ...} @ inputs:
    flake-parts.lib.mkFlake {inherit inputs;} {
      systems = import inputs.systems;
      perSystem = {
        pkgs,
        system,
        ...
      }: let
        emulatorScripts = with pkgs; {
          startEmulator = writeShellScriptBin "start-emulator" ''
            export QT_QPA_PLATFORM=xcb
            export QT_WAYLAND_DISABLE_WINDOWDECORATION=1
            export ANDROID_EMULATOR_USE_SYSTEM_LIBS=1
            export LIBGL_ALWAYS_SOFTWARE=1

            GPU_MODE=''${1:-swiftshader_indirect}
            echo "Starting emulator with GPU mode: $GPU_MODE"

            pkill -9 emulator-x86_64 2>/dev/null

            $ANDROID_HOME/emulator/emulator -avd flutter_emulator \
              -gpu $GPU_MODE \
              -accel on \
              -memory 8192 \
              -cores 4 \
              -no-boot-anim \
              -qemu -smp 4,threads=1 \
              -enable-kvm
          '';
        };
        pkgs = import inputs.nixpkgs {
          inherit system;
          config = {
            allowUnfree = true;
            android_sdk.accept_license = true;
          };
        };

        androidComposition = pkgs.androidenv.composeAndroidPackages {
          cmdLineToolsVersion = "9.0";
          platformToolsVersion = "34.0.4";
          buildToolsVersions = ["34.0.0"];
          platformVersions = ["34"];
          abiVersions = ["x86_64"];
          systemImageTypes = ["google_apis"];
          includeEmulator = true;
          includeSystemImages = true;
          includeNDK = false;
        };
        androidSdk = androidComposition.androidsdk;
      in {
        devShells.default = pkgs.mkShell {
          name = "flutter-android-env";

          shellHook = ''
            export ANDROID_HOME="${androidSdk}/libexec/android-sdk"
            export ANDROID_SDK_ROOT="${androidSdk}/libexec/android-sdk"
            export ANDROID_AVD_HOME="$HOME/.android/avd"
            export JAVA_HOME="${pkgs.jdk17.home}"
            export PATH="$PATH:$ANDROID_HOME/emulator"
            export PATH="$PATH:$ANDROID_HOME/platform-tools"
            export PATH="$PATH:$ANDROID_HOME/cmdline-tools/latest/bin"
            export PATH="$PATH:$HOME/.pub-cache/bin"
            export GRADLE_OPTS="-Dorg.gradle.project.android.aapt2FromMavenOverride=$ANDROID_HOME/build-tools/34.0.0/aapt2"

            # Create emulator if it doesn't exist
            if ! avdmanager list avd | grep -q "flutter_emulator"; then
              echo "Creating new emulator..."
              avdmanager create avd \
                -n flutter_emulator \
                -k 'system-images;android-34;google_apis;x86_64' \
                -d pixel_6
            else
              echo "Emulator 'flutter_emulator' already exists"
            fi

            echo "Flutter environment ready!"
            echo "Commands available:"
            echo "  start-emulator [gpu_mode] - Start the Android emulator (default: swiftshader_indirect)"
            echo "  start-scrcpy - Start scrcpy to display and control the emulator"
          '';

          buildInputs = with pkgs;
            [
              flutter
              androidSdk
              gradle
              jdk17
              scrcpy
            ]
            ++ (with emulatorScripts; [
              startEmulator
            ]);
        };
      };
    };
}
```

Eso te da el SDK de Flutter, el SDK de Android, un dispositivo virtual preconfigurado, el emulador con soporte de GPU y scrcpy para duplicar la pantalla.

Godot es la misma idea:

```nix title="flake.nix"
{
  description = "Godot game development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    systems.url = "github:nix-systems/default-linux";
    flake-parts.url = "github:hercules-ci/flake-parts";
    flake-parts.inputs.nixpkgs-lib.follows = "nixpkgs";
  };

  outputs = {flake-parts, ...} @ inputs:
    flake-parts.lib.mkFlake {inherit inputs;} {
      systems = import inputs.systems;
      perSystem = {
        pkgs,
        system,
        ...
      }: let
        godotEnv = pkgs.mkShell {
          name = "godot-dev-env";

          shellHook = ''
            echo "Godot development environment ready!"
            echo "Available tools:"
            echo "  godot - Launch the Godot editor"
            echo "  godot --headless -e <script> - Run scripts in headless mode"
          '';

          buildInputs = with pkgs; [
            godot
            godot-mono # For C# development
            git
            make
            gcc
          ];
        };
      in {
        devShells.default = godotEnv;
      };
    };
}
```

Incluye Godot, Godot Mono para C#, git, make y gcc. El modo headless también funciona, así que el mismo entorno puede correr en CI.

El punto no es Flutter o Godot en concreto. Es que un flake puede describir cualquier toolchain, y todo el que ejecute `nix develop` obtiene exactamente esa toolchain.

## ¿Vale la pena?

Nix te pide que aprendas su lenguaje. A cambio obtienes entornos que no se desvían, actualizaciones que puedes deshacer y máquinas nuevas que se montan con un solo comando.

Si solo trabajas en un proyecto en una máquina, puede que no valga la pena. Si alguna vez has perdido un día por una dependencia que ayer funcionaba, probablemente sí.
