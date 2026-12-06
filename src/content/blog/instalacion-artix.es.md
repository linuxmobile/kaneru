---
translationKey: "instalacion-artix"
title: "Instala Artix Linux fácilmente: guía completa"
description: "Cómo instalo Artix Linux con dinit y UEFI, paso a paso."
tags: [Linux]
published: 2022-05-12
lang: es
---

Consejos / Instalación / Artix

👉 **Nota:**
[ISO de Artix / dinit](https://iso.artixlinux.org/iso/artix-base-dinit-20220123-x86_64.iso)

## Configuración del idioma

🔅 Para comprobar las distribuciones de teclado disponibles:

```bash
ls -R /usr/share/keymaps
```

🔅 Ahora escribe el nombre de la distribución sin la extensión. Por ejemplo, yo uso
la distribución latinoamericana.

```bash
loadkeys la-latin1
```

## Particionado

🔅 Veamos a qué disco vamos a instalar:

```bash
fdisk -l
```

🔅 Particiona el disco:

👉 **Nota:** **En mi caso mi disco es NVME, así que sustituye NVME por sda, sdb
o el que tengas.**

```bash
cfdisk /dev/nvme0n1
```

```
      Start                  Size
/dev/nvme0n1p1               512M         # 512M / 1GB recomendado

/dev/nvme0n1p2               60G          # 40/60GB

/dev/nvme0n1p3              405.3G        # Resto del espacio
```

👉 **Nota:** <i>Esta instalación es exclusivamente para UEFI, y
ten en cuenta también que no estoy usando arranque dual. Solo Artix.</i>

🔅 Formatea las particiones:

```bash
mkfs.ext4 -L ROOT /dev/nvme0n1p2        # Partición root
mkfs.ext4 -L HOME /dev/nvme0n1p3        # Partición home (opcional)
mkfs.fat -F 32 /dev/nvme0n1p1           # Partición EFI/boot
fatlabel /dev/nvme0n1p1 EFI
```

🔅 Monta las particiones:

```bash
mount /dev/disk/by-label/ROOT /mnt
mkdir -p /mnt/boot
mkdir -p /mnt/home
mount /dev/disk/by-lable/HOME /mnt/home
mount /dev/disk/by-label/EFI /mnt/boot
```

🔅 Conéctate a internet:

👉 **Nota:** <i>En mi caso uso cable, así que no hace falta mucha configuración.</i>

```bash
ping artixlinux.org
```

## Instala la base:

🔅 Instala la base con basestrap:

```bash
# En mi caso elijo DINIT.
basestrap /mnt base base-devel dinit elogind-dinit
```

🔅 Instala el kernel:

```bash
basestrap /mnt linux linux-firmware
```

🔅 Genera /etc/fstab. Para ello uso `-U` para los UUID y `-L` para
las particiones.

```bash
fstabgen -U /mnt >> /mnt/etc/fstab

# No olvides verificar que todo esté bien con:
cat /mnt/etc/fstab

# Dentro deberías tener las particiones Root, Home y boot
```

🔅 Ahora entra como root con:

```bash
artix-chroot /mnt
```

## Configurando el sistema

🔅 Configura el reloj:

```bash
ln -sf /usr/share/zoneinfo/America/Argentina/Buenos_aires /etc/localtime  # Aquí hay que poner región/ciudad.
```

👉 **Nota:** **Con hwclock generamos /etc/adjtime**

```bash
hwclock --systohc
```

🔅 Configura la localización:

```bash
pacman -s nano
nano /etc/locale.gen
```

👉 **Nota:** **En locale.gen elijo en_US. (Si quieres el sistema en español,
elige es_ES.**

```bash
# generar locales
locale-gen
```

🔅 Instala el gestor de arranque:

```bash
pacman -S grub efibootmgr
```

👉 **Nota:** **Mi configuración está pensada para sistemas UEFI. Presta atención...**

🔅 Instala grub:

```bash
# Si usas MBR y no UEFI:
# grub-install --recheck /dev/sda
grub-install --target=x86_64-efi --efi-directory=/boot --recheck

grub-mkconfig -o /boot/grub/grub.cfg
```

🔅 Establece la contraseña de ROOT:

```bash
passwd # al pulsar enter, escribe la contraseña.

useradd -m -G wheel -s /bin/bash yourusername # Obviamente, ¡escribe aquí tu nombre de usuario!

passwd yourusername
```

🔅 Añade WHEEL al archivo sudoers:

```bash
EDITOR=nano visudo
# descomenta: (quitando el #)
%wheel ALL=(ALL:ALL) ALL
```

🔅 Configura el nombre del host:

```bash
nano /etc/hostname
# el hostname es ponerle un nombre al host:
# A mí me gusta "aesthetic", así que puede ser como tu apodo.
```

🔅 Añádelo a hosts:

```bash
nano /etc/hosts
```

```bash
127.0.0.1               localhost
::1                     localhost
127.0.1.1               yourhostname.localdomain yourhostname

# sustituye "yourhostname" por el nombre de host que hayas elegido.
```

🔅 Instala DHCPCD (cliente de internet):

```bash
pacman -S dhcpcd dhcpcd-dinit
```

🔅 Desmonta y reinicia:

```bash
exit                    # Para salir de su
exit                    # Para salir del chroot
umount -R /mnt          # Para desmontar
reboot                  # Para reiniciar
```

🔅 Habilita DHCPCD para tener internet:

```bash
sudo dinitctl enable dhcpcd
sudo dinitctl start dhcpcd
```

🔅 Habilita los repositorios de Archlinux:

```bash
sudo pacman -S artix-archlinux-support

# Añade los repos a /etc/pacman.conf (con nano /etc/pacman.conf)

[extra]
Include = /etc/pacman.d/mirrorlist-arch

[community]
Include = /etc/pacman.d/mirrorlist-arch

[multilib]
Include = /etc/pacman.d/mirrorlist-arch
```

🔅 Habilita los repositorios y regenéralos:

```bash
sudo pacman-key --populate archlinux

# Actualizar repositorios
sudo pacman -Syy
```

🔅 Instala paru: **Si no tenemos git, hay que instalarlo con
`sudo pacman -S git wget`.**

```bash
git clone https://aur.archlinux.org/paru.git
cd paru
makepkg -si
```

🔅 Para terminar, algunos paquetes que te serán útiles:

```bash
# Manejar archivos zip y rar.
sudo pacman -S zip unzip unrar

# Alsa y pipewire para manejar el audio
sudo pacman -S pipewire pipewire-alsa pipewire-pulse alsa-utils

# Para poder ver discos externos
sudo pacman -S ntfs-3g dosfstools exfat-utils

# Drivers Intel / amd
paru -S xf86-video-amdgpu vulkan-radeon mesa-libgl mesa-vdpau libvdpau-va-gl libva-mesa-driver #AMD
paru -S xf86-video-intel mesa-libgl libvdpau-va-gl #Intel
```
