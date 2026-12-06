---
translationKey: "github"
lang: en
title: "Setting up Git: tokens and SSH keys"
description: "How I set up Git with a personal access token and an SSH key."
tags: [Git]
published: 2022-08-16
---

## Cloning with a personal access token

Go to [the token settings](https://github.com/settings/tokens) and generate a new _token_. You'll use it as your password from now on.

```bash
$ git clone https://github.com/yourusername/your-repo.git
#Username: <yourusername>
#Password: <your_personal_token>
```

## Cloning over SSH

👉 More references: [this gist](https://gist.github.com/jexchan/2351996) and [this one](https://gist.github.com/oanhnn/80a89405ab9023894df7).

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

If we have more than one account, we'll need to configure it in each
repository.

```bash
git config user.name "Name"
git config user.email "email@gmail.com"
```
