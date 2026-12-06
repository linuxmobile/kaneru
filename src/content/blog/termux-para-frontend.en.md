---
translationKey: "termux-para-frontend"
title: "A guide to coding on Android with Termux"
description: "How I set up Termux on a tablet to code, with the packages and tweaks I use."
tags: [Terminal]
published: 2022-06-24
lang: en
---

Tips / Install / Termux

👉 Note: To download it, we'll use the F-Droid version:
[Termux](https://f-droid.org/en/packages/com.termux/)

![rxfetch / neovim / lf](https://i.imgur.com/ckR0M3E.png)

**A few days ago I got a tablet so I could study Fullstack programming on it.
Today I'd like to show you how to set up Termux so you can code, along with some
apps I use.**

## Installing what you need:

🔅 To start, we update Termux and set a few options:

```bash
# Actualizamos los paquetes y termux.
pkg update && pkg upgrade

# Damos permisos de almacenamiento.
termux-setup-storage

# Instalamos algunos paquetes necesarios.
pkg i -y git bc wget
```

🔅 We install some packages:

::: hsbox (optional) **These packages are optional, but without them the
screenshot setup won't work for you** :::

```bash
pkg i -y zsh bat exa neofetch termux-api tmux awesomeshot lf inotify-tools neovim
```

## Installing the dotfiles:

🔅 We clone the repo of a genius:

```bash
# El genio: xShin
git clone https://github.com/mayTermux/myTermux
```

🔅 We copy the files we need:

```bash
cd ~/myTermux
cp -Rf {.autostart .aliases .config .colorscheme .fonts .local .scripts .termux .tmux.conf .zshrc .oh-my-zsh} ~/
```

## We install Oh-my-zsh and plugins:

🔅 Installing Oh-My-Zsh / fast-syntax-highlighting / zsh-autosuggestions:

```bash
git clone https://github.com/robbyrussell/oh-my-zsh $HOME/.oh-my-zsh/

git clone https://github.com/zdharma-continuum/fast-syntax-highlighting $HOME/.oh-my-zsh/custom/plugins/fast-syntax-highlighting

git clone https://github.com/zsh-users/zsh-autosuggestions $HOME/.oh-my-zsh/custom/plugins/zsh-autosuggestions

git clone https://github.com/zsh-users/zsh-completions $HOME/.oh-my-zsh/custom/plugins/zsh-completions
```

🔅 We clone the tmux config:

```bash
git clone https://github.com/jimeh/tmux-themepack $HOME/.tmux-themepack
```

🔅 We clone the neovim config:

```bash
git clone https://github.com/NvChad/NvChad $HOME/NvChad
```

## We switch the shell to zsh

```bash
chsh -s zsh
```

🔅 We reload Termux:

```bash
termux-reload-settings
```

---

![Archlinux](https://i.imgur.com/s7VpkKA.png)
