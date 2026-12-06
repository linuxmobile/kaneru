---
translationKey: "instalando-nixos"
title: "Mi configuración de NixOS: Kaku"
description: "Cómo está organizado mi flake de NixOS y cómo instalarlo desde cero."
draft: false
tags: [Linux]
published: 2024-01-26
lang: es
---

![Banner de la configuración de NixOS](https://i.imgur.com/FmGUopQ.png)

Así está montada mi configuración de NixOS, [Kaku](https://github.com/linuxmobile/kaku). Puedes ver la estructura del flake sin clonar nada:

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

## Cómo está organizada la config

Seis directorios, cada uno con una tarea:

### Estructura de directorios

```bash filename="Estructura de directorios"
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

Todo lo de tu usuario va aquí, gestionado por Home Manager:

```text filename="home/"
| Nombre              | Descripción                                            |
| ------------------- | ------------------------------------------------------ |
| default.nix         | Configuración especial de Home-Manager                 |
| editors             | Helix y VSCode                                         |
| profiles            | Perfiles de dispositivo, punto de entrada de la config |
| programs            | Programas, multimedia, etc.                            |
| services            | Servicios como ags, etc                                |
| terminal            | Programas de terminal, shells, etc                     |
| specialisations.nix | Configuración especial Light/Dark                      |
```

- **Editores**: los editores de texto que uso.
- **Perfiles**: crea tu propio perfil, añádelo a `default.nix` y enlázalo con un host.
- **Programas/Software**: software general.
- **Servicios**: servicios y programas que se ejecutan como servicios.
- **Terminal**: Zsh y las herramientas de CLI.

👉 **Consejo**: crea tu perfil en `profiles/` y enlázalo con la configuración de tu host.

### Hosts (`hosts/`)

Cada máquina tiene su propia configuración:

```text filename="hosts/"
| Nombre    | Descripción                    |
| --------- | ------------------------------ |
| aesthetic | Ordenador principal de LinuDev |
```

Todos los hosts comparten `modules/core.nix`. Los ajustes específicos de cada máquina se quedan en su propio directorio.

### Librerías (`lib/`)

Funciones de utilidad y manejo del tema:

```text filename="lib/"
| Nombre      | Descripción                                  |
| ----------- | -------------------------------------------- |
| colors      | Función para manejar los colores del sistema |
| default.nix | Módulo para flake-parts                      |
| repl.nix    | Envoltorio genial para el REPL de Nix        |
| theme       | Programa que referencio más adelante         |
```

### Paquetes (`pkgs/`)

Paquetes que mantengo yo mismo:

```text filename="pkgs/"
| Nombre  | Descripción                                        |
| ------- | -------------------------------------------------- |
| biome   | Biome.js, nixpkgs se actualiza demasiado lento     |
| repl    | carga el flake del sistema en el directorio actual |
| wezterm | Había un problema con Wayland, lo arreglo aquí     |
```

### Sistema (`system/`)

Ajustes centrales del sistema:

```text filename="system/"
| Nombre   | Descripción               |
| -------- | ------------------------- |
| Core     | Configuración compartida  |
| Hardware | Configuración de hardware |
| Network  | Configuración de red      |
| Nix      | Relacionado con Nix       |
| Programs | Software del sistema      |
| Services | Servicios del sistema     |
```

- `core` tiene la configuración de usuario y de arranque, compartida por todos los PC
- `hardware` es donde van los drivers de la GPU
- `network` tiene los ajustes de red
- `nix` configura nh, nixpkgs y el resto
- `programs` tiene las fuentes del sistema, home-manager, xdg
- `services` tiene los servicios del sistema, la localización, pipewire

Recorre cada carpeta y elimina lo que no necesites.

## Instalar desde cero

### Necesitas

- Un USB con NixOS
- Un sistema compatible con UEFI
- Conocimientos básicos de línea de comandos

### Pasos

1. **Particiona el disco**

   Crea tres particiones con `gdisk`:
   - EFI (512MB)
   - Root (50GB+)
   - Home (el espacio restante)

   ```bash
   gdisk /dev/nvme0n1
   # 'o' - crear una tabla de particiones nueva
   # 'n' - partición nueva (EFI: tipo ef00)
   ```

2. **Formatea las particiones**

   ```bash
   # Formatear la partición EFI
   mkfs.fat -F 32 /dev/nvme0n1p1

   # Formatear la partición root (XFS)
   mkfs.xfs /dev/nvme0n1p2

   # Formatear la partición home
   mkfs.xfs /dev/nvme0n1p3
   ```

3. **Móntalas**

   ```bash
   mount /dev/disk/by-label/NIXOS /mnt
   mkdir -p /mnt/boot
   mount /dev/disk/by-label/EFI /mnt/boot
   ```

4. **Habilita las herramientas**

   ```bash
   nix-shell -p nixFlakes git
   ```

5. **Clona la config**

   ```bash
   git clone --depth 1 https://github.com/linuxmobile/kaku /mnt/etc/nixos
   ```

6. **Genera la configuración de hardware**

   ```bash
   sudo nixos-generate-config --dir --force /mnt/etc/nixos/hosts/aesthetic
   ```

7. **Instala**

   ```bash
   cd /mnt/etc/nixos
   nixos-install --flake .#aesthetic
   ```

### Después de instalar

Revisa la config, cambia los ajustes de tu usuario y reconstruye.

## Si algo se rompe

- Comprueba que todas las particiones estén montadas.
- Revisa la configuración de hardware.
- Revisa `flake.nix`.
