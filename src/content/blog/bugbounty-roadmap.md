---
translationKey: "bugbounty-roadmap"
lang: en
title: "Bug bounty in 2025: what I'd tell a beginner"
description: "The expectations, tools, method and money side of bug bounty hunting, without the YouTube fantasy."
tags: [Programming]
published: 2025-03-30
draft: false
---

The bug bounty content on YouTube sold a story that doesn't match the job. You install Burp, run a scanner, and a $10K bug falls out. That's not how it works in 2025. Most of the money goes to people who picked one area and learned it properly, and the rest is reading documentation and testing business logic.

I've spent enough hours on dead-end programs to know which advice is worth repeating. This is the version I wish I'd had.

## Set expectations first

The $20K payout screenshots are the 0.1%. Between those, there are weeks of looking at code that won't break. The work is methodical: read the docs, understand the business logic, test the edge cases.

If you're starting from zero, expect 6 to 12 months before a meaningful payout. That's with 15 to 20 hours a week. The fastest route is learning one vulnerability class deeply, not skimming ten.

You'll also submit things you're sure are critical and get "duplicate". Or "intended behavior". That's the normal experience, not a sign you're bad at it. Build a rhythm you can keep, document what you learn, and find people who care about the work and not only the payouts.

And don't quit your job. Bounties shouldn't be your main income until you've had a year of consistent results. Keep six months of runway if you plan to go full-time. I've seen good hunters leave the field because they couldn't survive a dry spell, not because they couldn't find bugs.

## The basics you can't skip

You need to know HTML, CSS and JavaScript better than most frontend developers. Not the definitions. How the Same-Origin Policy actually behaves, where a Content Security Policy has holes, what DOM clobbering is, how modern frameworks leak data through state.

WebAssembly and Web Components are attack surfaces most people ignore. They're worth the time because the bounties are higher and the competition is thinner.

Networking matters too. You should be able to craft an HTTP request smuggling payload by hand. Running a scanner is not enough. Know how reverse proxies can be abused, how DNS rebinding works, where WebSockets break. HTTP/3 opened vectors that the tools haven't caught up with, which means manual testing still pays. Learn Wireshark. Raw traffic shows things scanners miss.

Then code. Rust, Go and Python are the useful ones. You need to read Rust well enough to see when memory safety has been broken, and Go well enough to spot a race condition. More importantly, you need to write your own tooling. Everyone runs the public scanners and finds the same bugs. The people earning consistently write scripts for the target in front of them.

For learning, skip most YouTube channels. Read conference papers from CCS and USENIX, GitHub security advisories, disclosed HackerOne and Bugcrowd reports. Study the methodology behind the bug. PortSwigger's Web Security Academy is still good. RealWorld CTF challenges are closer to real applications. Small Discord communities are better than large ones, because people talk about what they're using now instead of what worked three years ago.

## Tools

You don't need a $3000 setup. I've seen beginners buy everything before finding a single bug. Start with Burp Suite Community, Amass and Subfinder, and Nuclei. That's enough to test a web app.

Burp Professional is $399 a year. It's worth it after three to five months of serious hunting, not on day one. The best return isn't a subscription anyway. It's custom wordlists and payloads for the stack you're testing.

Recon changed. It's less "find every asset" and more "find the asset everyone forgot": old DNS records, supply chain links, CI/CD pipelines that nobody watches. The people finding good bugs aren't using better scanners. They're correlating data better.

Automate discovery, not exploitation. Put verification checkpoints in the workflow and review the output before you escalate anything. Five leads you understand beat 500 alerts you can't evaluate.

## Where to look

The high-value bugs in 2025 are chains, not single findings. SSRF that reaches cloud credentials, prototype pollution in serverless, GraphQL recursion. Bugs that cross a trust boundary pay several times more than an isolated XSS.

The crowded areas are public web apps. Authentication bypasses there are a lottery. Firmware analysis, supply chain dependency graphs, CI/CD integrity and ML model poisoning have far fewer duplicates. Ask what falls between two teams' responsibilities. That gap is usually unowned and untested.

Acquisitions are a good hunting ground for the same reason. When one company buys another, the integration seams stay rough: inconsistent permissions, orphaned endpoints, tenant isolation that was never designed for two products. Some companies pay multipliers for bugs in recently acquired systems because they know the blind spots are there.

## Method

The systematic-versus-intuitive debate is false. You need a repeatable process so your intuition has somewhere to work.

Mine is: map every entry point before testing any, group targets by stack and business function, then test the high-value assets first. The process has to be flexible enough for different targets and rigid enough that you don't skip a vector because you got excited about one endpoint.

Write reports properly. Most reports fail on communication, not validity. Say what the impact is, show it with a video, give the business context, and write reproduction steps a junior engineer can follow. Good hunters spend close to 30% of their time on documentation. A clear medium bug pays better than a confusing critical one.

Protect your time. If a path shows nothing after an hour, write it down and switch. Work in two or three hour blocks with a target. Keep a revisit queue. Track which parts of your method actually produce results.

And specialise. Pick a vulnerability class, a stack, or an industry, get deep, then expand. A T-shaped profile lets you see connections that a generalist and a pure specialist both miss.

## People

Bug bounty is a social field more than it looks. A small circle of people with complementary skills will find chains you'd never find alone. Share methods, keep targets private.

Mentors don't come from cold DMs asking "teach me". They come from specific questions that show you did the work: "I'm stuck on the DNS rebinding part of the SSRF bypass you described, can you explain how that step works?" Look for them among security engineers, program managers, and developers who know the system.

Reputation isn't bounty totals. It's how you handle disclosure, how you answer questions, and whether you're still around during remediation. Programs remember that.

Rejection hurts, and it's the main reason people quit. Document what you learned from every duplicate. Wait 24 hours before replying to a dismissive triager. A rejected report isn't a rejected person.

## Money

Bounty income arrives in bursts. Treat it like irregular freelance work, not a salary.

Keep six months of expenses saved. The 40/30/30 split is a common model: 40% living costs, 30% taxes, 30% back into tools and learning. Pay yourself a monthly "salary" from the lump sums. If three months in a row fall below your minimum, change the strategy.

Platforms take 10 to 25%, and payment terms run from 30 to 90 days. Report quality affects your access to private programs more than the number of submissions. Direct relationships with security teams are becoming more valuable than platform bounties for consistent earners.

Don't rely on one income. Consulting, tooling, approved writeups and teaching all use the same knowledge. The most stable hunters I know get 40 to 60% of their income from bounties and the rest from the work around it.

Set aside 25 to 35% for taxes and admin. Track expenses. Your lab, test devices and tools are deductible in many places. If you're doing this at scale, talk to an accountant before you need one.

## Ethics and law

Scope documents are never as complete as they claim. When something is ambiguous, write down your reasoning, respect the intent of the permission, and ask before testing. "Would a reasonable person think this is allowed?" is a good test.

Business logic bugs are the dangerous ones. A proof of concept that disrupts operations can end a career even if the bug is real.

Honour confidentiality. Give realistic remediation timelines. Escalate if public safety is genuinely at risk. Redact data from screenshots, even in private reports. Patience during remediation builds trust that turns into private invites later.

Get authorisation in writing. CFAA and its equivalents differ by country, and data protection law adds another layer. Heavy scanning without rate limits has caused legal problems inside authorised programs. If you're testing across borders, read the local law first.

## What comes next

AI is changing discovery, but not by finding the bugs for you. LLMs are good at reading a codebase, mapping API relationships and generating test cases. They're bad at the creative business logic abuse that pays the most. Use them to scale the boring parts and keep the exploitation thinking for yourself.

The half-life of security knowledge is short. Learn first principles, not tool buttons. Spend a quarter on whatever is about to become mainstream, before it's crowded.

Regulation is moving toward mandatory disclosure in critical sectors and standard researcher protections. That will probably split the market into regulated industries with structured programs and everyone else. Industry knowledge will matter more than another scanner.

The long game isn't finding more bugs. It's turning the skill into something broader: building tools, advising on architecture, teaching. Hunting, building and teaching reinforce each other. That's the part that lasts past 2030.
