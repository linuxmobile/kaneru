---
translationKey: "adventjs-2023"
title: "Soluciones para AdventJS 2023 de @Midudev"
description: "Explico cómo aplicar lógica de JavaScript para resolver las katas. Resolviendo AdventJS 2023."
tags: [Javascript]
draft: false
published: 2023-12-13
lang: es
---

Por tercer año consecutivo estoy haciendo [AdventJS](https://adventjs.dev/), el reto de diciembre de @midudev. Esto es un registro de cómo resolví cada uno. No soy experto, así que las explicaciones son las que a mí me gustaría leer.

## 1: Primer regalo repetido

### Tarea:

En la fábrica de juguetes del Polo Norte, cada juguete tiene un número de identificación único.

Sin embargo, por un error en la máquina de juguetes, algunos números se han asignado a más de un juguete.

¡Encuentra el primer número de identificación que se ha repetido, **donde la segunda ocurrencia tenga el índice más pequeño**!

En otras palabras, si hay más de un número repetido, debes devolver el número cuya segunda aparición sea la primera de la lista. Si no hay números repetidos, devuelve -1.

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

**¡Ojo!** Los elfos dicen que esta es una pregunta de entrevista técnica de Google.

### Solución:

```javascript
// 360 pts
function findFirstRepeated(gifts) {
  return gifts.find((gift, index) => gifts.indexOf(gift) !== index) ?? -1;
}
```

- `findFirstRepeated`: el nombre de la función dice lo que hace. Encuentra el primer regalo repetido.
- `gifts`: la lista de regalos.
- `return`: `find` recorre la lista hasta encontrar un elemento que cumpla la condición.
- `(gift, index) => gifts.indexOf(gift) !== index`: para cada regalo y su índice, comprueba si la primera posición de ese regalo en la lista es distinta del índice actual. Si lo es, el regalo ya había aparecido antes.
- `?? -1`: encadenamiento nulo. Si `find` devuelve `undefined`, devuelve -1 en su lugar.

¿Por qué así? Es fácil de leer, pero `find` más `indexOf` recorre la lista más de una vez. En una lista larga eso es lento. Un `Set` elimina duplicados en una sola pasada, pero solo te dice si algo se repitió, no cuál apareció segundo primero.

Hay varias formas de hacerlo. Depende de lo grande que sea la entrada y de si la velocidad extra importa.

## 2: Poniendo en marcha la fábrica

### Tarea:

En el taller de Santa, los elfos tienen una **lista de regalos** que quieren fabricar y un conjunto limitado de materiales.

Los regalos son cadenas de texto y los materiales son caracteres. Tu tarea es escribir una función que, dada una lista de regalos y los materiales disponibles, devuelva una **lista de los regalos que se pueden fabricar**.

Un regalo se puede fabricar si tenemos todos los materiales necesarios para hacerlo.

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

### Solución:

```javascript
function manufacture(gifts, materials) {
  const regex = new RegExp(`^[${materials}]+${"$"}`);
  return gifts.filter(regex.test.bind(regex));
}
```

- `manufacture` recibe la lista de regalos y los materiales disponibles.
- `new RegExp("^[" + materials + "]+$")`: una regex que coincide con una cadena formada solo por las letras disponibles, de principio a fin. `^` es el inicio, `+` es uno o más de esos caracteres y `$` es el final.
- `gifts.filter(regex.test.bind(regex))`: se queda con los regalos que coinciden.

Sin regex, la misma idea:

```javascript
function manufacture(gifts, materials) {
  return gifts.filter((gift) => materials.split("").every((material) => gift.includes(material)));
}
```

Esa versión comprueba cada letra del regalo contra los materiales, lo que es más fácil de leer si no te gustan las regex.

## 3: El elfo travieso

### Tarea:

En el taller de Santa, **un elfo travieso** ha estado jugando con la línea de producción de juguetes, añadiendo o quitando un paso no previsto.

Tienes la secuencia original de pasos de la fabricación original y la secuencia modificada, que puede incluir un paso extra o faltarle uno.

Tu tarea es **escribir una función que identifique y devuelva el primer paso extra que se añadió o se quitó en la cadena de fabricación**. Si no hay diferencia entre las secuencias, devuelve una cadena vacía.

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

Ten en cuenta:

- Siempre habrá un paso de diferencia o ninguno.
- La modificación puede ocurrir en cualquier parte de la cadena.
- La secuencia original puede estar vacía

### Solución:

```javascript
function findNaughtyStep(original, modified) {
  const [lessWords, mostWords] = [original, modified].sort((a, b) => a.length - b.length);
  return [...mostWords].find((x, i) => lessWords[i] != x) ?? "";
}
```

- `[lessWords, mostWords] = [original, modified].sort((a, b) => a.length - b.length)`: mete las dos secuencias en un array y las ordena por longitud. La corta es `lessWords`, la larga es `mostWords`.
- `[...mostWords].find((x, i) => lessWords[i] != x) ?? ""`: convierte la cadena más larga en un array de caracteres y encuentra el primero que no coincide con la cadena más corta en el mismo índice. Ese es el paso extra o el que falta. Si nada difiere, devuelve una cadena vacía.

## 4: Invierte los paréntesis

### Tarea:

En el taller de Santa 🎅, algunos mensajes navideños se han escrito de una forma peculiar: **las letras dentro de los paréntesis deben leerse al revés**

**Santa necesita que estos mensajes estén bien formateados.** Tu tarea es escribir una función que reciba una cadena de texto y invierta los caracteres dentro de cada par de paréntesis, eliminando los paréntesis del mensaje final.

Eso sí, ten en cuenta que puede haber paréntesis anidados, así que debes invertir los caracteres en el orden correcto.

```javascript
const a = decode('hola (odnum)') console.log(a) // hola mundo

const b = decode('(olleh) (dlrow)!') console.log(b) // hello world!

const c = decode('sa(u(cla)atn)s') console.log(c) // santaclaus

// Step by step:
// 1. Reverse the nested -> sa(ualcatn)s
// 2. Reverse what's left -> santaclaus
```

Notas:

- Las cadenas de entrada siempre estarán bien formadas, con los paréntesis correctamente emparejados; no necesitas validarlas.
- No debería quedar ningún paréntesis en el mensaje final.
- El nivel máximo de anidamiento es 2.

### Solución:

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

- `while (message.includes("("))`: sigue mientras haya paréntesis. Con pares anidados, esto resuelve primero los de dentro.
- `startIndex` y `endIndex`: el último paréntesis de apertura y el primer paréntesis de cierre que hay después.
- `start`: todo lo que va antes de ese par.
- `middle`: todo lo que va entre ellos, invertido con `reverse()`. El spread convierte la cadena en un array para que `reverse` pueda funcionar.
- `end`: todo lo que va después del par.
- `message = start + middle.join("") + end`: reconstruye la cadena y repite.
- `return message`: sin paréntesis pendientes, devuelve el resultado.

## 5: El Cybertruck de Santa

### Tarea:

Santa 🎅 está probando su nuevo trineo eléctrico, el _CyberReindeer_, en una carretera del Polo Norte. La carretera se representa con una cadena de caracteres, donde:

- `.` = Carretera
- `S` = Trineo de Santa
- `*` = Barrera abierta
- `|` = Barrera cerrada

Ejemplo de carretera: `S...|....|.....`

Cada unidad de tiempo, **el trineo avanza una posición a la derecha.** Si se encuentra con una barrera cerrada, se detiene hasta que la barrera se abra. Si está abierta, pasa de largo.

**Todas las barreras empiezan cerradas**, pero después de 5 unidades de tiempo, todas se abren **para siempre**.

**Crea una función que simule el movimiento del trineo** durante un tiempo dado y **devuelva un array** de cadenas que representen el estado de la carretera en cada unidad de tiempo:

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

El resultado es un **array donde cada elemento muestra la carretera en cada unidad de tiempo.**

Ten en cuenta que **si el trineo está en la misma posición que una barrera**, entonces ocupa su lugar en el array.

_Los elfos se inspiraron en este reto de Code Wars._

### Solución:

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

- `let s = 0`: la posición actual del trineo.
- `const result = [road]`: la salida empieza con el primer estado de la carretera.
- `road = road.replace("S", ".")`: sustituye el trineo por carretera, para que pueda moverse.
- `const roadString = { 5: road.replaceAll("|", "*") }`: después de 5 unidades de tiempo, todas las barreras cerradas pasan a abiertas. Guarda esa versión una sola vez.
- `roadDelay`: cuánto avanza el trineo en cada tipo de carretera.
- `for (let i = 1; i < time; i++)`: simula cada unidad de tiempo.
- `road = roadString[i] ?? road`: cambia a la versión con las barreras abiertas en el paso 5.
- `s += roadDelay[road[s + 1]]`: mira la siguiente posición y suma su retardo. La carretera y la barrera abierta hacen avanzar al trineo; una barrera cerrada suma 0.
- `result.push(...)`: escribe la carretera con el trineo en su nueva posición.
