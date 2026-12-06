---
translationKey: "aprendiendo-js"
title: "From beginner to fullstack at Nucba: my experience"
tags: [Javascript]
draft: false
published: 2022-10-13
description: "My JavaScript notes from the Nucba bootcamp, with examples and tips."
lang: en
---

Tips / Advice / Javascript

👉 Note: [Javascript documentation](https://es.javascript.info/)

## Intro to JS

🔅 What is JavaScript?

    As a short introduction, since this isn't a tutorial or documentation. __Javascript__ is
    what gives pages their __"life"__.

🔅 How do you include it in a website?

Included inside an html element:

```html
<!-- En este caso al hacer click sobre el texto "Hola Mundo,
   Vamos a ver una alerta que dice "hola".               -->
<h1 onClick="alert('hola')">Hola Mundo...</h1>
```

Included inside the script tag

```html
<!-- En esta situación nos saldría una alerta en el navegador que diría "hola". -->
<body>
  <script>
    alert("hola");
  </script>
</body>
```

Included in an external file <i>(The best way to include javascript).</i>

```html
<!-- De esta forma estamos linkeando al archivo index.js
     Dentro de la carpeta del proyecto               -->
<script src="./index.js"></script>
```

```js
/* index.js */
alert("hola");
```

## JavaScript basics

🔅 Variables:

<i>
	A variable is a "storage" with a name, where certain data is kept. In Javascript
	we use __let__ and __const__.
</i>

```js
let message; // Let define la variable "message"
message = "Hola mundo"; // la variable "message" muestra 'Hola mundo'

console.log(message); // Con console.log podemos ver en la consola 'Hola mundo'
```

**A better way to write the same code:**

```js
let message = "Hola mundo";

console.log(message); // Muestra un "Hola mundo"
```

- Declaring several variables:

<i>We can declare variables by separating them with a ',':</i>

```js
let user = "linuxin",
  age = 28,
  message = "Hola mundo";
```

🔅 Constants:

<i>Constants are immutable variables.</i>

```js
const myBirthday = "1994-09-08";

myBirthday = "1996-10-22"; // ¡error, no se puede reasignar la constante!
```

## Interactions

🔅 alert:

```js
alert("hola mundo"); // muestra una alerta "hola mundo" en el navegador
```

🔅 prompt:

```js
let age = prompt("¿Cuántos años tengo?"); // Pregunta en el navegador cuántos años tengo.

console.log(`¡Tengo ${age} años!`); // muestra la cantidad de años.
```

🔅 confirm:

```js
let isNucbaBoss = confirm("Es NUCBA el jefe?");

console.log(isNucbaBoss); // true si se pulsa OK
```

## Conditionals

🔅 if:

<i>
	In the following example, we declare two numbers. 420 as 'numberReal' and 520 as 'numberFalse'.
</i>

```js
let numberReal = 420;
let numberFalse = 520;

// Si numberFalse es mayor o igual a 420, devuelve 420 klk.
if (numberReal >= numberFalse) {
  console.log("420 klk");
}
// Si es mayor devuelve 'no es elegante este número'.
else {
  console.log("No es elegante este número");
}
```

🔅 Ternary operator '?'

```js
let accessAllowed;
let age = prompt("¿Qué edad tenés?", "");

if (age > 18) {
  accessAllowed = true;
} else {
  accessAllowed = false;
}

alert(accessAllowed);
```

<i>The **ternary operator** lets you run this same thing in a simpler way.</i>

```js
let accessAllowed = age > 18 ? true : false;
```

## Loops | For and While

<i>Loops are for repeating actions.</i>

🔅 While:

```js
let i = 0; // Declaramos una variable.
while (i < 3) {
  console.log(i); // muestra 0, luego 1, luego 2..
  i++;
}
```

🔅 For:

<i>For is more complex than While, but it's the most used one. </i>

```js
// Declaramos la variable personas...
let personas = ["Santiago", "Juan", "David", "Angel", "Franco", "Camila"];

// Y con for recorremos los nombres de personas
// hasta la última letra. (Santiago tiene 7 carácteres (0-7))
for (let index = 0; index < personas.length; index++) {
  personas[index] == "Santiago";
  "Santiago".length - 1 == 7;
  "Santiago"[7] == "o";

  // Si la última letra es la L. Entonces para de contar.
  if (personas[index][personas[index].length - 1] == "l") {
    break;
  }
  console.log("Hola " + personas[index]);
}
```

```

```
