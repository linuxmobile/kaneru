---
translationKey: "adventjs-2023"
lang: en
title: "Solutions for AdventJS 2023 by @Midudev"
description: "I explain how to apply JavaScript logic to solve Katas. Solving AdventJS 2023."
tags: [Javascript]
draft: false
published: 2023-12-13
---

For the third year in a row I'm doing [AdventJS](https://adventjs.dev/), the December challenge from @midudev. This is a record of how I solved each one. I'm not an expert, so the explanations are the ones I'd want to read.

## 1: First repeated gift

### Task:

In the North Pole toy factory, each toy has a unique identification number.

However, due to an error in the toy machine, some numbers have been assigned to more than one toy.

Find the first identification number that has been repeated, **where the second occurrence has the smallest index**!

In other words, if there is more than one repeated number, you must return the number whose second occurrence appears first in the list. If there are no repeated numbers, return -1.

```javascript
const giftIds = [2, 1, 3, 5, 3, 2];
const firstRepeatedId = findFirstRepeated(giftIds);
console.log(firstRepeatedId); // 3
// Although both 2 and 3 are repeated
// 3 appears second first

const giftIds2 = [1, 2, 3, 4];
const firstRepeatedId2 = findFirstRepeated(giftIds2);
console.log(firstRepeatedId2); // -1
// It's -1 since no number is repeated

const giftIds3 = [5, 1, 5, 1];
const firstRepeatedId3 = findFirstRepeated(giftIds3);
console.log(firstRepeatedId3); // 5
```

**Note!** The elves say this is a Google technical interview question.

### Solution:

```javascript
// 360 pts
function findFirstRepeated(gifts) {
  return gifts.find((gift, index) => gifts.indexOf(gift) !== index) ?? -1;
}
```

- `findFirstRepeated`: the function name says what it does. It finds the first repeated gift.
- `gifts`: the list of gifts.
- `return`: `find` walks the list until it finds an element that matches the condition.
- `(gift, index) => gifts.indexOf(gift) !== index`: for each gift and its index, check whether the first position of that gift in the list is different from the current index. If it is, the gift has appeared before.
- `?? -1`: nullish coalescing. If `find` returns `undefined`, return -1 instead.

Why this way? It's easy to read, but `find` plus `indexOf` walks the list more than once. On a long list that's slow. A `Set` removes duplicates in one pass, but it only tells you whether something repeated, not which one came second first.

There are several ways to do it. It depends on how big the input is and whether the extra speed matters.

## 2: Starting up the Factory

### Task:

In Santa's workshop, the elves have a **gift list** they want to make and a limited set of materials.

The gifts are strings and the materials are characters. Your task is to write a function that, given a list of gifts and the available materials, returns a **list of gifts that can be made**.

A gift can be made if we have all the necessary materials to make it.

```javascript
const gifts = ["tren", "oso", "pelota"];
const materials = "tronesa";

manufacture(gifts, materials); // ["tren", "oso"]
// 'tren' YES because its letters are in 'tronesa'
// 'oso' YES because its letters are in 'tronesa'
// 'pelota' NO because its letters are NOT in 'tronesa'

const gifts = ["juego", "puzzle"];
const materials = "jlepuz";

manufacture(gifts, materials); // ["puzzle"]

const gifts = ["libro", "ps5"];
const materials = "psli";

manufacture(gifts, materials); // []
```

### Solution:

```javascript
function manufacture(gifts, materials) {
  const regex = new RegExp(`^[${materials}]+${"$"}`);
  return gifts.filter(regex.test.bind(regex));
}
```

- `manufacture` takes the gift list and the available materials.
- `new RegExp("^[" + materials + "]+$")`: a regex that matches a string made only of the available letters, from start to end. `^` is the start, `+` is one or more of those characters, and `$` is the end.
- `gifts.filter(regex.test.bind(regex))`: keep the gifts that match.

Without regex, the same idea:

```javascript
function manufacture(gifts, materials) {
  return gifts.filter((gift) => materials.split("").every((material) => gift.includes(material)));
}
```

That version checks every letter of the gift against the materials, which is easier to read if you don't like regex.

## 3: The Naughty Elf

### Task:

In Santa's workshop, **a naughty elf** has been playing with the toy production line, adding or removing an unplanned step.

You have the original sequence of steps in the original manufacturing and the modified sequence that can include an extra step or be missing a step.

Your task is to **write a function that identifies and returns the first extra step that was added or removed in the manufacturing chain**. If there is no difference between the sequences, return an empty string.

```javascript
const original = "abcd";
const modified = "abcde";
findNaughtyStep(original, modified); // 'e'

const original = "stepfor";
const modified = "stepor";
findNaughtyStep(original, modified); // 'f'

const original = "abcde";
const modified = "abcde";
findNaughtyStep(original, modified); // ''
```

Keep in mind:

- There will always be one step difference or none.
- The modification can occur anywhere in the string.
- The original sequence can be empty

### Solution:

```javascript
function findNaughtyStep(original, modified) {
  const [lessWords, mostWords] = [original, modified].sort((a, b) => a.length - b.length);
  return [...mostWords].find((x, i) => lessWords[i] != x) ?? "";
}
```

- `[lessWords, mostWords] = [original, modified].sort((a, b) => a.length - b.length)`: put both sequences in an array and sort by length. The short one is `lessWords`, the long one is `mostWords`.
- `[...mostWords].find((x, i) => lessWords[i] != x) ?? ""`: turn the longer string into an array of characters and find the first one that doesn't match the shorter string at the same index. That's the extra or missing step. If nothing differs, return an empty string.

## 4: Reverse the Parentheses

### Task:

In Santa's workshop 🎅, some Christmas messages have been written in a peculiar way: **the letters inside parentheses should be read backwards**

**Santa needs these messages to be properly formatted.** Your task is to write a function that takes a text string and reverses the characters inside each pair of parentheses, removing the parentheses in the final message.

However, keep in mind that there can be nested parentheses, so you should reverse the characters in the correct order.

```javascript
const a = decode('hola (odnum)') console.log(a) // hola mundo

const b = decode('(olleh) (dlrow)!') console.log(b) // hello world!

const c = decode('sa(u(cla)atn)s') console.log(c) // santaclaus

// Step by step:
// 1. Reverse the nested -> sa(ualcatn)s
// 2. Reverse what's left -> santaclaus
```

Notes:

- The input strings will always be well formed with properly matched parentheses, you don't need to validate them.
- There shouldn't be any parentheses in the final message.
- The maximum nesting level is 2.

### Solution:

```javascript
function decode(message) {
  while (message.includes("(")) {
    const startIndex = message.lastIndexOf("(");
    const endIndex = message.indexOf(")", startIndex);

    const start = message.slice(0, startIndex);
    const middle = [...message.slice(startIndex + 1, endIndex)].reverse();
    const end = message.slice(endIndex + 1, message.length);
    message = start + middle.join("") + end;
  }
  return message;
}
```

- `while (message.includes("("))`: keep going while there are parentheses. With nested pairs, this handles the inner ones first.
- `startIndex` and `endIndex`: the last opening parenthesis and the first closing parenthesis after it.
- `start`: everything before that pair.
- `middle`: everything between them, reversed with `reverse()`. The spread turns the string into an array so `reverse` can work.
- `end`: everything after the pair.
- `message = start + middle.join("") + end`: rebuild the string and repeat.
- `return message`: with no parentheses left, return the result.

## 5: Santa's Cybertruck

### Task:

Santa 🎅 is testing his new electric sleigh, the _CyberReindeer_, on a North Pole road. The road is represented by a string of characters, where:

- `.` = Road
- `S` = Santa's Sleigh
- `*` = Open barrier
- `|` = Closed barrier

Example road: `S...|....|.....`

Each unit of time, **the sleigh advances one position to the right.** If it encounters a closed barrier, it stops until the barrier opens. If it's open, it goes straight through.

**All barriers start closed**, but after 5 units of time, they all open **forever**.

**Create a function that simulates the sleigh's movement** for a given time and **returns an array** of strings representing the state of the road at each unit of time:

```javascript
const road = 'S..|...|..' const time = 10 // time units const result =
cyberReindeer(road, time)

/* -> result: [ 'S..|...|..',
// initial state '.S.|...|..',
// sleigh advances on the road '..S|...|..',
// sleigh advances on the road '..S|...|..',
// sleigh stops at the barrier '..S|...|..',
// sleigh stops at the barrier '...S..._..',
// barrier opens, sleigh advances '..._S.._..',
// sleigh advances on the road '..._.S._..',
// sleigh advances on the road '..._..S*..',
// sleigh advances on the road '...*...S..',
// advances through the open barrier] */
```

The result is an **array where each element shows the road at each unit of time.**

Keep in mind that **if the sleigh is in the same position as a barrier**, then it takes its place in the array.

_The elves were inspired by this Code Wars challenge._

### Solution:

```javascript
function cyberReindeer(road, time) {
  let s = 0;
  const result = [road];
  road = road.replace("S", ".");

  const roadString = {
    5: road.replaceAll("|", "*"),
  };

  const roadDelay = {
    ".": 1,
    "*": 1,
    "|": 0,
  };

  for (let i = 1; i < time; i++) {
    road = roadString[i] ?? road;
    s += roadDelay[road[s + 1]];
    result.push(`${road.substring(0, s)}S${road.substring(s + 1)}`);
  }
  return result;
}
```

- `let s = 0`: the sleigh's current position.
- `const result = [road]`: the output starts with the first road state.
- `road = road.replace("S", ".")`: replace the sleigh with road, so it can move.
- `const roadString = { 5: road.replaceAll("|", "*") }`: after 5 time units, every closed barrier becomes open. Store that version once.
- `roadDelay`: how far the sleigh moves on each type of road.
- `for (let i = 1; i < time; i++)`: simulate each unit of time.
- `road = roadString[i] ?? road`: switch to the open-barrier version at step 5.
- `s += roadDelay[road[s + 1]]`: look at the next position and add its delay. Road and open barrier move the sleigh forward; a closed barrier adds 0.
- `result.push(...)`: write the road with the sleigh at its new position.
