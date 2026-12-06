---
translationKey: "the-art-of-nix"
lang: en
title: "NixOS for developers"
description: "Declarative config, rollbacks and reproducible dev environments, explained with the config I use."
draft: false
tags: [Linux]
published: 2024-01-26
---

**Nix** is a declarative package manager. You describe the state you want in a config file, and Nix builds it. Not "run these commands and hope", not "install this and then fix the broken dependency". You write what you want, and the result is the same every time.

**NixOS** is a Linux distribution built on that package manager. Declarative config, reproducible systems, and upgrades you can undo.

## How NixOS works

The whole system lives in version-controlled config files. Change the file, rebuild, and the system matches it. If the change is wrong, you boot the previous generation and you're back.

Flakes handle the reproducibility. If you've used `package-lock.json` in Node, `flake.lock` does the same job for your whole system: exact versions, sources, hashes, and the dependency graph. Two machines with the same lock file build the same thing.

Switching desktop environments is a good example. On most distributions you install GNOME over KDE and end up with both plus the leftovers. On NixOS it's one line:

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

Every rebuild creates a new generation. GRUB lists them all, so you can boot an older one if an update breaks something. No live USB, no rescue mode. Just pick the previous entry.

```bash title="GRUB Menu"
# GNU GRUB VERSION 2.02
*NixOS - Configuration 129 (2024-01-23)
*NixOS - Configuration 128 (2024-01-16)
*NixOS - Configuration 127 (2023-11-28)
```

## Dependencies

Package managers usually break when two packages want different versions of the same library. Nix avoids that because every package lives in its own path in the store, named after a hash of its inputs.

That means two versions of the same package can coexist. Upgrading one project doesn't touch another. Nothing is shared unless Nix says it is.

## Community

nixpkgs is the package repository, and it's maintained by contributions. People share their configs on GitHub, Discord and Telegram, so when you get stuck there's usually someone who already solved it.

## Development environments with Nix

Nix isn't only for the OS. You can define a development environment that pins every tool a project needs, and anyone with the flake gets the same one.

Flakes give you deterministic builds, a lock file, isolated dependencies, and a config you can share. This is a JavaScript environment:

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

Run it from the repo and you land in the shell:

```bash
# Initialize a JavaScript development environment from a GitHub repository
nix develop "github:linuxmobile/dotfiles#javascript"
```

```bash
(nix:linuxmobile-env) bash-5.1$
```

`type node` shows where it came from:

```bash
# Check Node.js installation path
type node

# Output shows isolated installation
node is /nix/store/i88kh2fd03f5fsd3a948s19gliggd2wd-nodejs-18.12.1/bin/node
```

The same pattern works for Rust, Go, Haskell, Python and anything else nixpkgs packages. You can also run Node 18 in one project and Node 22 in another without touching either.

## Flutter and Godot

Flakes work outside web stacks too. This is a Flutter environment with the Android SDK and an emulator:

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

That gives you the Flutter SDK, the Android SDK, a pre-configured virtual device, the emulator with GPU support, and scrcpy for screen mirroring.

Godot is the same idea:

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

It includes Godot, Godot Mono for C#, git, make and gcc. Headless mode works too, so the same environment can run in CI.

The point isn't Flutter or Godot specifically. It's that a flake can describe any toolchain, and everyone who runs `nix develop` gets that exact toolchain.

## Worth it?

Nix asks you to learn its language. In exchange you get environments that don't drift, upgrades you can undo, and new machines that take one command to set up.

If you only work on one project on one machine, that might not be worth it. If you've ever lost a day to a dependency that worked yesterday, it probably is.
