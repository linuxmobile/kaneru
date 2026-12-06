---
translationKey: "github"
title: "Configurar Git: tokens y claves SSH"
description: "Cómo configuré Git con un token de acceso personal y una clave SSH."
tags: [Git]
published: 2022-08-16
lang: es
---

## Clonar con un token de acceso personal

Ve a [la configuración de tokens](https://github.com/settings/tokens) y genera un _token_ nuevo. Lo usarás como contraseña a partir de ahora.

```bash
$ git clone https://github.com/yourusername/your-repo.git
#Username: <yourusername>
#Password: <your_personal_token>
```

## Clonar por SSH

👉 Más referencias: [este gist](https://gist.github.com/jexchan/2351996) y [este otro](https://gist.github.com/oanhnn/80a89405ab9023894df7).

```bash
# Windows // Linux
ssh-keygen -t ed25519 -C "youremail@gmail.com"
# (-C to add a comment)
# Assign a file:
# Linux: $HOME/linuxmobile/.ssh/id_ed25519
# Windows: C:\Users\linuxin\.ssh\id_ed25519
# Set a password :3
eval $(ssh-agent -s)   # Start
ssh-add ~/.ssh/ed25519 # Add the key
```

```bash
# This tells Git who we are. Global config, so once per machine.
git config --global user.name "First Last"
git config --global user.email "email@gmail.com"
```

Si tenemos más de una cuenta, tendremos que configurarla en cada
repositorio.

```bash
git config user.name "Name"
git config user.email "email@gmail.com"
```
