---
translationKey: "todolist-js-nucba"
title: "Master JavaScript with this Todolist"
description: "How we built a Todolist with HTML, CSS and JavaScript at Nucba, step by step."
tags: [Javascript]
published: 2022-10-19
lang: en
---

**This week we started applying the basics of JavaScript in the NUCBA
bootcamp. We're making a ToDoList with HTML + CSS + JS.**

![Ejemplo](https://i.imgur.com/lba4Wfq.png)

**Nucba gave us an example, and I'd like to write down the process we followed.
It also stays with me as a reminder and helps me learn and process what I
learned!**

## This is the HTML:

![html](https://i.imgur.com/1wrxWVS.png)

## Analyzing the HTML:

**To start, the best thing is to analyze the HTML they gave us and go
"taking it apart" piece by piece.**

- We have a `<form></form>`.
- An `<input>`.
- The `<button>Agregar</button>`.
- A `<ul></ul>`. For the task list.
- And a `<button>Borrar Tareas</button>`.

## Starting with the main.js

🔅 Now that we have the HTML split into parts, we create the variables. (In this
case we're going to use **const**, since the content of these variables isn't
going to change.)

```js
// Seleccionamos los elementos del DOM
// y lo añadimos a una variable.
const input = document.querySelector(".input-text");
const addForm = document.querySelector(".add-form");
const tasksList = document.querySelector(".tasks-list");
const deleteBtn = document.querySelector(".deleteAll-btn");
```

🔅 Once the variables are created, we use **JSON.parse ** to grab the items from
the list.

```js
// Del LocalStorage obtenemos las listas,
// y si no hay nada creamos un array vacío.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Creamos una funcionan para "crear" los elementos en el LS.
// Utilizamos stringify para convertirlo a 'strings'.
const saveLocalStorage = (tasksList) => {
  localStorage.setItem("tasks", JSON.stringify(tasksList));
};
```

🔅 We create the **'createTask'** function, where we'll be able to add the tasks
with innerHTML.

```js
// Creamos una función que recibe la tarea y la renderiza
// en HTML de manera individual.
const createTask = (task) =>
  `<li>${task.name}<img class="delete-btn" src="./img/delete.svg" alt="boton de borrar" data-name="${task.name}"></li>`;
}
```

🔅 We create a function using **innerHTML **, **map **, and **join ** to render
the list as HTML in the DOM.

```js
// La función renderTaskList crea los elementos en el html,
// .map recorre y devuelve un nuevo <li></li> en cada caso.
// .join, utilizamos join para evitar la "coma" entre cada elemento del array.
const renderTasksList = (todoList) => {
  tasksList.innerHTML = todoList.map((task) => createTask(task)).join("");
};
```

🔅 We create a function so the button to delete the lists shows up or
disappears depending on whether there's content or not, using **length**.

```js
// .length recorre taskList y si no hay nada
// oculta el botón, utilizando la clase hidden.
const hideDeleteAll = (tasksList) => {
  if (!tasksList.length) {
    deleteBtn.classList.add("hidden");
    return; /*Para que no se siga ejecutando*/
  }
  deleteBtn.classList.remove("hidden");
};
```

🔅 The addTask function:

**The **addTask** function has several steps.**

1. With preventDefault, we stop the default submit behaviour.
2. With **trim**, we save the constant in **taskName**, removing the spaces at
   the start and at the end.
3. With **length**, we check if we entered an empty task or if there's a task in
   the array with that same name.
4. With the **spread operator **, we assign the tasks the same task array but
   adding one more task. taskId + 1.
5. With **input.value**, we reset the input's value.
6. We render the tasks.
7. We save them to LocalStorage.
8. And we check whether the "delete tasks" button has to be hidden or not.

```js
const addTask = (e) => {
  e.preventDefault();
  const taskName = input.value.trim().replace(/\s+/g, " ");
  if (!taskName.length) {
    alert("Por favor, ingrese una tarea");
    return; /*Para que no se siga ejecutando*/
  } else if (tasks.some((task) => task.name.toLowerCase() === taskName.toLowerCase())) {
    alert("Ya existe una tarea con ese nombre");
    return; /*Para que no se siga ejecutando*/
  }

  tasks = [...tasks, { name: taskName }];
  input.value = "";
  renderTasksList(tasks);
  saveLocalStorage(tasks);
  hideDeleteAll(tasks);
};
```

🔅 We create a function that deletes tasks using **filter **.

```js
// si la lista (<li>) no contiene la clase delete-btn
// no hace nada (return),
// si no: filtra el ID por data-id= (del html)
// pasamos a número el id del elemento (<li>).
// el array "tasks" usamos filter para borrar
// el que tenga un id distinto.
const removeTask = (e) => {
  if (!e.target.classList.contains("delete-btn")) return;
  const filterName = e.target.dataset.name;
  tasks = tasks.filter((task) => task.name !== filterName);
  renderTasksList(tasks);
  saveLocalStorage(tasks);
  hideDeleteAll(tasks);
};
```

🔅 We set up the "delete tasks" button.

```js
// La función removeAll. Vacía el array de tareas.
const removeAll = () => {
  tasks = [];
  renderTasksList(tasks);
  saveLocalStorage(tasks);
  hideDeleteAll(tasks);
};
```

🔅 With the **init** function we organize all the tasks in one single place.

```js
const init = () => {
  renderTasksList(tasks);
  addForm.addEventListener("submit", addTask);
  tasksList.addEventListener("click", removeTask);
  deleteBtn.addEventListener("click", removeAll);
  hideDeleteAll(tasks);
};

// Ejecutamos init.
init();
```

## Conclusion and tips

**Info**: To understand this a bit better, this isn't exactly a tutorial. It's
more of a TIL (today I learned).

**To remember a few things about this *todo*: "tasks" is an array with the
tasks we add.**
