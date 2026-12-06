---
translationKey: "dear-opensource"
lang: en
title: "Dear open source projects"
description: "Contributing is hard for reasons that have nothing to do with code."
tags: [Linux]
draft: false
published: 2025-02-06
---

You spend hours on a patch. You test it, you write the description, you check the diff twice, and then you hit "Submit pull request". After years of doing this, I still get nervous at that point.

Then the feedback comes. Sometimes it's useful. Sometimes it isn't.

I keep contributing anyway, because the good interactions are worth it. But there's a side of open source nobody puts in the conference talks.

## Big projects

Getting a patch merged into a major project takes patience. I've watched pull requests sit for months in nixpkgs, slowly buried under new ones. That's not a Nix problem. It happens in the Linux kernel, in React, in anything with a lot of contributors.

A large project isn't hard only because the code is hard. The docs are often outdated. Setting up the dev environment can take days. The codebase assumes knowledge you don't have yet. And even when your patch is good, it might not match where the maintainers want to take the project.

Then there's time. Most core maintainers have a full-time job. They review contributions around it, and security fixes come before your small improvement. That's reasonable, but it means a new contributor can wait a long time for a first reply.

## The emotional part

Before I hit submit, I read my own code more carefully than I read anyone else's. Not just for bugs. Because I know it's going to be public.

I've rehearsed explanations for design decisions before posting them. I've prepared for questions nobody ended up asking. It's a strange feeling, like every line is on a stage.

Impostor syndrome hits hard here. I've questioned whether I had the right to suggest changes to a project used by thousands of people. What if I'm missing something obvious? What if the maintainers think I'm an amateur? Maybe I should wait until I know more.

The thing is, experienced developers feel it too. When a maintainer questions your approach in front of everyone, it's hard not to take it personally. A code review is about the code, but it doesn't always feel that way.

I've seen people walk away from a contribution after a bad review. The work was fine. The tone wasn't.

Compare these two:

```diff
- "This implementation is completely wrong and shows a lack of understanding of basic principles."
+ "While this approach is creative, here's why a different pattern might work better in this context..."
```

The information is the same. The effect is very different. Kubernetes has contributor experience guidelines for exactly this reason. Sustainable projects have to think about the people, not only the code.

Learning to separate the criticism from your own worth takes time. It's fine to take a break. It's fine to ask for help. It's fine to pick projects where people are decent to each other.

Behind every pull request there's someone who chose to spend their free time making your software better. The projects that remember that are the ones that last.

## Small projects are better

After a big project, a small one feels like a different world.

When a project has fewer than a hundred stars, you're usually talking to the person who wrote it. I've had maintainers reply within hours, explain the design over Discord, and thank me for a fix. That doesn't happen often in a project with ten thousand open issues.

The codebase is small enough to understand in an afternoon. The docs are short but usually current. There are fewer dependencies, so setup doesn't eat your weekend. And your change matters: a bug fix can be a real percentage of the project.

You also get feedback in days instead of months. Discussions feel like conversations, not evaluations. The maintainer knows your name. There's room to try something and be wrong.

A typical reply:

```diff
+ Maintainer: "Hey, thanks for this PR! This is exactly what we needed.
+ I have a couple of small suggestions, but overall this is great work!
+ Would you be interested in helping maintain this feature going forward?"
```

That's how a contributor becomes a maintainer.

## How to find them

Look for projects with 50 to 500 stars. Check that they're active but not flooded. Read a few recent PRs and see how the maintainer talks to people. Start with something you actually use.

Some I'd point to: [tldr-pages](https://github.com/tldr-pages/tldr) for man pages, [carbon](https://github.com/carbon-app/carbon) for code screenshots, [zx](https://github.com/google/zx) for scripting.

A first contribution often turns into more. People become maintainers, start their own projects, or just make friends. Those small projects are the base of the whole ecosystem. They don't get the attention Linux or Kubernetes get, and they're often where contributing is actually fun.
