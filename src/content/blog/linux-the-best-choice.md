---
translationKey: "linux-the-best-choice"
lang: en
title: "Why I use Linux"
description: "What Windows and macOS get wrong, and why I keep coming back to Linux."
draft: false
tags: [Linux]
published: 2025-03-19
---

I dual-boot an aging development laptop. On Windows it struggles to open a few Chrome tabs. On Linux the same machine runs my whole development environment without complaining. That isn't a benchmark, but it's the reason I stopped putting up with the other two.

## The licence is the point

Linux didn't come out of a corporate lab with a market projection. Linus Torvalds started it in 1991 as a hobby project and posted about it. The licence that came out of that has stayed more or less the same, and it gives you four things:

- You can use the software for anything.
- You can read how it works.
- You can change it.
- You can share your changes.

That's a different relationship with your computer than the one Microsoft and Apple sell you. Their model asks you to trust the binary. Linux lets you check it, or pay someone to check it for you.

## Windows

Windows dominates the desktop, but dominance and quality aren't the same thing.

Vista shipped with hardware requirements most people couldn't meet. Windows 8 pushed a tablet interface onto desktop users. Windows 11 demanded TPM 2.0 and dropped features people used. Millions of perfectly good computers were declared incompatible overnight, not because they couldn't run the software, but because Microsoft decided they shouldn't.

The interface is a mess too. Open Windows 11 and you get the modern Settings app next to the old Control Panel, Fluent Design next to Windows 7 dialogs, and four different right-click menus depending on where you click. None of that is cosmetic. You have to remember which version of Windows you're in to find a setting.

Then there's the software nobody asked for. Xbox Game Bar, News and Interests, extra browsers, Cortana, telemetry you can't fully turn off. It all runs whether you use it or not, and it eats the resources you paid for.

And NTFS. Windows is still on a filesystem designed in the early 90s, while Linux has ext4, Btrfs and XFS. File operations that take seconds on Linux can take minutes on Windows.

## The lock-in

Microsoft and Apple don't just sell you an operating system. They decide how you're allowed to use the device you bought.

On Apple's side it's iMessage, AirDrop, Continuity, and a watch that only works with an iPhone. Convenient features that quietly make leaving expensive. On Microsoft's side it's TPM 2.0, forced upgrades on their schedule, and features removed without a replacement.

Gaming is the worst of it. Kernel-level anti-cheat blocks Linux even when the game would run fine, and it normalises giving a game full access to your system. That's not a technical limitation. It's a choice.

## The distributions people don't try

Most people start with Ubuntu and stop there. That's fine, but the choice is wider than that.

NixOS treats your whole system as a declarative config. Upgrades and rollbacks are atomic, several versions of a package can coexist, and you can reproduce the same system on another machine. Fedora is Red Hat's upstream, so you get new technology with actual engineering behind it. Arch starts you with the essentials and lets you build the rest.

None of these are for everyone. But they exist, and that's the point. You're not stuck with one vendor's idea of a desktop.

## The myths

"Linux is too hard to install." Installing Windows used to mean hunting for driver discs. Most Linux installers detect your hardware and don't ask you for a driver disc.

"Linux gaming doesn't work." The Steam Deck runs Linux. That argument is over.

"Linux doesn't have software." In 2025 you have native versions of the big applications, web versions of almost everything else, and Wine or Bottles for what's left.

"Linux isn't for normal people." Linux Mint exists. It doesn't require a terminal.

## Security and privacy

Linux was multi-user from the start, so permissions between the system and your data were there from day one instead of bolted on later. Software comes from curated repositories instead of random download pages, and distributions don't ship an account tied to an online service or an advertising ID.

The open source model has its own advantage: when the code is public, vulnerabilities get found and patched in the open. Patches for critical bugs usually land in hours, not weeks.

## macOS

macOS deserves credit. It's visually consistent, it's fast on Apple hardware, and the integration works. But the polish comes with a price: you choose from Apple's options, and that's it. It's a nice cage. The walls are just higher than they look from outside.

## Community

Linux is one of the largest collaborative projects ever built, and it shows. Thousands of people work on it, and the ones who find a bug can fix it themselves. That's why the same kernel runs most of the world's servers, every Android phone, and 98% of the top supercomputers.

## What I actually want

I don't need my operating system to be exciting. I need it to do what I tell it to, on hardware I already own, without an account, an ad ID, or a feature being removed next year.

Linux is the only one of the three that gives me that.
