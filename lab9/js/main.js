// ============================================================
// Лабораторна робота №9
// Ініціалізація змінних. Робота з JavaScript в консолі браузера
// ============================================================

// Допоміжний код: console.log також дублюється на сторінку (в блок #output),
// щоб результат було видно без відкриття консолі.
(function () {
  const out = document.getElementById("output");
  const original = console.log.bind(console);
  console.log = function (...args) {
    original(...args);
    if (out) {
      out.textContent += args
        .map((a) => (typeof a === "object" && a !== null ? JSON.stringify(a) : String(a)))
        .join(" ") + "\n";
    }
  };
})();

// Допоміжна функція: безпечний запуск рядка коду, який може викликати помилку
function show(label, fn) {
  try {
    console.log(label, fn());
  } catch (e) {
    console.log(label, e.name + ": " + e.message);
  }
}

// ------------------------------------------------------------
// Завдання 1. Hoisting (підняття оголошень)
// ------------------------------------------------------------
function task1() {
  console.log("=== Завдання 1: hoisting ===");

  console.log(a); // undefined — var піднімається на початок функції і ініціалізується undefined
  var a = 10;

  try {
    console.log(b);
  } catch (e) {
    console.log(e.name + ": " + e.message);
    // ReferenceError: Cannot access 'b' before initialization
    // let теж піднімається, але до рядка з оголошенням змінна знаходиться в "тимчасовій мертвій зоні" (TDZ)
  }
  let b = 20;

  try {
    console.log(c);
  } catch (e) {
    console.log(e.name + ": " + e.message);
    // ReferenceError: Cannot access 'c' before initialization
    // const поводиться так само, як let (TDZ)
  }
  const c = 30;
}

// ------------------------------------------------------------
// Завдання 2. Область видимості (scope)
// ------------------------------------------------------------
function testScope() {
  if (true) {
    var x = 5;   // функціональна область видимості
    let y = 10;  // блокова область видимості (тільки в if)
    const z = 15; // блокова область видимості (тільки в if)
  }
  console.log(x); // 5 — var видно у всій функції
  try {
    console.log(y); // ReferenceError: y is not defined — let видно лише всередині {}
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
  try {
    console.log(z); // ReferenceError: z is not defined — const видно лише всередині {}
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
}

function task2() {
  console.log("=== Завдання 2: область видимості ===");
  testScope();
}

// ------------------------------------------------------------
// Завдання 3. Приведення типів
// ------------------------------------------------------------
function task3() {
  console.log("=== Завдання 3: приведення типів ===");
  console.log(5 + "5");        // "55"  — число перетворюється в рядок, відбувається конкатенація
  console.log("5" - 2);        // 3     — рядок перетворюється в число
  console.log(true + false);   // 1     — true = 1, false = 0, 1 + 0 = 1
  console.log(null + 1);       // 1     — null перетворюється в 0
  console.log(undefined + 1);  // NaN   — undefined перетворюється в NaN
  console.log(0 == false);     // true  — нестроге порівняння, false приводиться до 0
  console.log(0 === false);    // false — строге порівняння, типи різні (number і boolean)
}

// ------------------------------------------------------------
// Завдання 4. const, об'єкти та Object.freeze()
// ------------------------------------------------------------
function task4() {
  console.log("=== Завдання 4: const та Object.freeze() ===");

  // Частина 1: звичайний const-об'єкт
  const person = {
    name: "John",
    age: 30,
  };
  person.age = 31;          // можна: const забороняє перепризначення змінної, а не зміну вмісту об'єкта
  person.city = "New York"; // можна: додаємо нову властивість
  console.log(person);      // { name: "John", age: 31, city: "New York" }

  try {
    person = { name: "Alice", age: 25 }; // НЕ спрацює
  } catch (e) {
    console.log(e.name + ": " + e.message);
    // TypeError: Assignment to constant variable. — const не можна перепризначити
  }

  // Частина 2: Object.freeze() робить об'єкт незмінним
  const frozenPerson = Object.freeze({
    name: "John",
    age: 30,
  });
  frozenPerson.age = 31;          // ігнорується (у strict mode була б помилка TypeError)
  frozenPerson.city = "New York"; // ігнорується
  console.log(frozenPerson);      // { name: "John", age: 30 } — об'єкт не змінився
  console.log(Object.isFrozen(frozenPerson)); // true
}

// ------------------------------------------------------------
// Завдання 5. Функція checkType(value)
// ------------------------------------------------------------
function checkType(value) {
  return typeof value;
}

function task5() {
  console.log("=== Завдання 5: checkType ===");
  console.log(checkType(10));        // "number"
  console.log(checkType("Hello"));   // "string"
  console.log(checkType(null));      // "object" (особливість JavaScript)
  console.log(checkType(undefined)); // "undefined"
  console.log(checkType(true));      // "boolean"
  console.log(checkType({}));        // "object"
  console.log(checkType(function () {})); // "function"
}

// Запуск усіх завдань
task1();
task2();
task3();
task4();
task5();
