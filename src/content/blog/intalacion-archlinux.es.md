---
translationKey: "intalacion-archlinux"
title: "Guía de instalación de Archlinux: paso a paso"
description: "Cómo instalo Arch Linux desde la ISO hasta un sistema funcionando."
tags: [Linux]
published: 2022-05-06
lang: es
---

Consejos / Instalación / **Archlinux**

## ISOS

🔅 Primero descarga la ISO oficial desde [aquí](https://archlinux.org/download)

🔅 Escribe la ISO en un USB:

```bash
# Si estamos usando otra distro de Linux podemos hacer lo siguiente
fdisk -l # para encontrar la partición del USB
dd if=$HOME/Downloads/archlinux-version-xxx.iso of=/dev/sdX bs=1M # bs=1M es opcional
```

Si usamos **Windows** podemos usar [Rufus](https://rufus.ie)

## Arranca desde el USB e instala la BASE

🔅 Después tenemos que reiniciar desde el USB. Normalmente con `F2` o
`Del` deberíamos poder entrar en la BIOS y seleccionar el USB.

🔅 Arranca Archlinux y continúa

🔅 Configura la distribución del teclado con `loadkeys us` **Si no usas un teclado
US, puedes comprobar qué distribución usar con: `ls -R /usr/share/kbd/keymaps`**

🔅 Habilita las descargas en paralelo.

```bash
nano /etc/pacman.conf

# Descomenta la opción "ParallelDownloads" y especifica el número que queramos. En mi caso cinco me parece perfecto.
ParallelDownloads = 5
```

🔅 Guarda con:

`Ctrl` + `o` y `Ctrl` + `x`

🔅 Actualiza los repositorios

```bash
pacman -Syy
```

🔅 Particiones:

    **NOTA**: En mi caso, mantengo el disco sin arranque dual, solo tengo un sistema operativo que es
    Archlinux/Artix. Pero te muestro el método que uso si necesito conservar Windows (¡por algún motivo!)

```bash
# con fdisk compruebo los nombres de las particiones
fdisk -l

# Creo la carpeta /boot y elimino el boot anterior de la distro que suelo tener

mkdir -p /mnt/boot/
mount /dev/nvme0n1p1 /mnt/boot/
```

_Hago este paso para no tener que crear otra partición EFI, uso la
misma que Windows y no formateo esta partición_

```bash
# borrar las entradas de arranque de archlinux

rm {*.img}
rm vmlinuz-linux
rm -rf grub/
rm -rf EFI/arch/
```

_Dejando la carpeta EFI/Microsoft intacta_

🔅 Después formatea la partición donde irá el root `mkfs.btrfs -F /dev/nvme0n1p5/`
y continúa con la instalación.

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

/dev/nvme0n1p3              405.3G        # El resto del espacio
```

👉 **Nota:** <i>Esta instalación es exclusivamente para UEFI, y
ten en cuenta también que no estoy usando arranque dual. Solo arch/artix.</i>

🔅 Formatea las particiones:

```bash
# En este caso uso xfs para mi partición home y root. Puedes elegir btrfs o ext4...
mkfs.xfs -L ROOT /dev/nvme0n1p2        # Partición root
mkfs.xfs -L HOME /dev/nvme0n1p3        # Partición home (opcional)
mkfs.fat -F 32 /dev/nvme0n1p1          # Partición EFI/boot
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

### Instala la base:

```bash
pacstrap /mnt base base-devel linux linux-firmware nano dhcpcd
```

🔅 Genera el archivo fstab

```bash
genfstab -U /mnt >> /mnt/etc/fstab
```

### Configurando nuestro sistema

🔅 Cámbiate a root en nuestro sistema

```bash
arch-chroot /mnt
```

🔅 Configura el reloj

```bash
ln -sf /usr/share/zoneinfo/America/New_York /etc/localtime  # Aquí hay que poner la región/ciudad.
```

👉 **Nota:** **Con hwclock generamos /etc/adjtime**

```bash
hwclock --systohc
```

🔅 Genera los locales

```bash
# Descomenta el que prefieras. Yo prefiero el sistema en inglés
nano /etc/locale.gen
locale-gen

# Aquí podemos editar el archivo y seleccionar nuestro favorito
nano /etc/locale.conf
LANG=en_US.UTF=8 # en mi caso, prefiero en_US

nano /etc/vconsole.conf
KEYMAP=us
```

🔅 Instala el gestor de arranque:

```bash
pacman -S grub efibootmgr
```

👉 **Nota 3:** **Mi configuración está diseñada para sistemas UEFI. Presta atención...**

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

::: code-output-flex

```bash
nano /etc/hosts
```

```bash
127.0.0.1               localhost
::1                     localhost
127.0.1.1               yourhostname.localdomain yourhostname

# sustituye "yourhostname" por el nombre de host que hayas elegido.
```

:::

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

Llegados a este punto, si después de reiniciar no aparece ningún error ni
problema, significa que has terminado de instalar el sistema base de Archlinux.

Me gustaría dejarte algunos pasos adicionales (consejos) que me ayudaron cuando
no entendía nada.

🔅 Habilita DHCPCD para tener internet:

```bash
sudo systemctl enable dhcpcd
sudo systemctl start dhcpcd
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

# Alsa y pipewire para el audio
sudo pacman -S pipewire pipewire-alsa pipewire-pulse alsa-utils

# Para poder ver discos externos
sudo pacman -S ntfs-3g dosfstools exfat-utils

# Drivers Intel / AMD
paru -S xf86-video-amdgpu vulkan-radeon mesa-libgl mesa-vdpau libvdpau-va-gl libva-mesa-driver #AMD
paru -S xf86-video-intel mesa-libgl libvdpau-va-gl #Intel
```

    Bueno, eso es todo. Espero que te haya servido. Si llegaste hasta aquí, échale un vistazo a mis
    otros posts.

````` ``````
