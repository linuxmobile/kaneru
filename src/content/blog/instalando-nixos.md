---
translationKey: "instalando-nixos"
lang: en
title: "My NixOS config: Kaku"
description: "How my NixOS flake is organised, and how to install it from scratch."
draft: false
tags: [Linux]
published: 2024-01-26
---

![NixOS Configuration Banner](https://i.imgur.com/FmGUopQ.png)

This is how my NixOS configuration, [Kaku](https://github.com/linuxmobile/kaku), is put together. You can see the flake structure without cloning anything:


```bash
› nix flake show github:linuxmobile/kaku
github:linuxmobile/kaku/8394cdcfd946c9620d202fec46f5eb625812c826
├───devShells
│   └───x86_64-linux
│       └───default: development environment 'nixland'
├───formatter
│   └───x86_64-linux: package 'alejandra-3.0.0'
├───homeConfiguration: unknown
├───nixosConfigurations
│   └───aesthetic: NixOS configuration
├───nixosModules
│   └───theme: NixOS module
└───packages
    └───x86_64-linux
        ├───biome: package 'biome-1.5.3'
        ├───repl: package 'repl'
        └───wezterm: package 'wezterm-unstable-e3cd2e93d0ee5f3af7f3fe0af86ffad0cf8c7ea8'
```

## How the config is organised

Six directories, each with one job:

### Directory layout

```bash filename="Directory Structure"
├── home
│   ├── editors
│   ├── profiles
│   ├── services
│   ├── software
│   ├── terminal
│   ├── default.nix
│   └── specialization.nix
├── hosts
│   ├── aesthetic
│   └── default.nix
├── lib
│   ├── theme
│   ├── default.nix
│   └── repl.nix
├── modules
│   ├── theme
│   └── default.nix
├── pkgs
│   ├── biome
│   ├── repl
│   ├── wezterm
│   └── default.nix
├── system
│   ├── core
│   ├── hardware
│   ├── network
│   ├── nix
│   ├── programs
│   ├── services
│   └── default.nix
├── .envrc
├── flake.lock
└── flake.nix
```

### Home (`home/`)

Everything for your user goes here, managed by Home Manager:

```text filename="home/"
| Name                | Description                                             |
| ------------------- | ------------------------------------------------------- |
| default.nix         | Special Home-Manager configuration                      |
| editors             | Helix & VSCode                                          |
| profiles            | Device profiles, configuration entry point              |
| programs            | Programs, media, etc.                                   |
| services            | Services like ags, etc                                  |
| terminal            | Terminal programs, shells, etc                          |
| specialisations.nix | Special Light/Dark configuration                        |
```

- **Editors**: the text editors I use.
- **Profiles**: create your own profile, add it to `default.nix`, and link it to a host.
- **Programs/Software**: general software.
- **Services**: services and programs that run as services.
- **Terminal**: Zsh and the CLI tools.

👉 **Tip**: create your profile in `profiles/` and link it to your host configuration.

### Hosts (`hosts/`)

Each machine gets its own configuration:

```text filename="hosts/"
| Name      | Description                    |
| --------- | ------------------------------ |
| aesthetic | LinuDev's Main Computer        |
```

All hosts share `modules/core.nix`. Machine-specific settings stay in their own directory.

### Libraries (`lib/`)

Utility functions and theme handling:

```text filename="lib/"
| Name        | Description                                  |
| ----------- | -------------------------------------------- |
| colors      | Function to handle system colors             |
| default.nix | Module for flake-parts                       |
| repl.nix    | Cool Nix REPL wrapper                        |
| theme       | Program that I reference later               |
```

### Packages (`pkgs/`)

Packages I maintain myself:

```text filename="pkgs/"
| Name    | Description                                          |
| ------- | ---------------------------------------------------- |
| biome   | Biome.js, nixpkgs updates too slowly                 |
| repl    | auto-loads system flake in current dir               |
| wezterm | There was a Wayland issue, I fix it here             |
```

### System (`system/`)

Core system settings:

```text filename="system/"
| Name     | Description              |
| -------- | ------------------------ |
| Core     | Shared configuration     |
| Hardware | Hardware config          |
| Network  | Network config           |
| Nix      | Nix-related              |
| Programs | System software          |
| Services | System services          |
```

- `core` has the user and boot configuration, shared by every PC
- `hardware` is where the GPU drivers go
- `network` has the network settings
- `nix` configures nh, nixpkgs and the rest
- `programs` has system fonts, home-manager, xdg
- `services` has system services, localization, pipewire

Go through each folder and remove what you don't need.

## Installing from scratch

### You need

- A USB drive with NixOS
- UEFI-capable system
- Basic command line knowledge

### Steps

1. **Partition the disk**

   Create three partitions using `gdisk`:
   - EFI (512MB)
   - Root (50GB+)
   - Home (remaining space)

   ```bash
   gdisk /dev/nvme0n1
   # 'o' - create new partition table
   # 'n' - new partition (EFI: type ef00)
   ```

2. **Format the partitions**

   ```bash
   # Format EFI partition
   mkfs.fat -F 32 /dev/nvme0n1p1

   # Format root partition (XFS)
   mkfs.xfs /dev/nvme0n1p2

   # Format home partition
   mkfs.xfs /dev/nvme0n1p3
   ```

3. **Mount them**

   ```bash
   mount /dev/disk/by-label/NIXOS /mnt
   mkdir -p /mnt/boot
   mount /dev/disk/by-label/EFI /mnt/boot
   ```

4. **Enable the tools**

   ```bash
   nix-shell -p nixFlakes git
   ```

5. **Clone the config**

   ```bash
   git clone --depth 1 https://github.com/linuxmobile/kaku /mnt/etc/nixos
   ```

6. **Generate the hardware config**

   ```bash
   sudo nixos-generate-config --dir --force /mnt/etc/nixos/hosts/aesthetic
   ```

7. **Install**

   ```bash
   cd /mnt/etc/nixos
   nixos-install --flake .#aesthetic
   ```

### After the install

Review the config, change your user settings, and rebuild.

## If it breaks

- Check that every partition is mounted.
- Check the hardware config.
- Check `flake.nix`.
