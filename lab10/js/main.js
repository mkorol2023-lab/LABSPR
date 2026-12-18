// ============================================================
// Лабораторна робота №10 — Робота з циклами в JavaScript
// Варіант 1 і Варіант 2 (запуск кнопками на сторінці)
// ============================================================

// console.log дублюється на сторінку (блок #output)
(function () {
  const out = document.getElementById("output");
  const original = console.log.bind(console);
  console.log = function (...args) {
    original(...args);
    if (out) out.textContent += args.join(" ") + "\n";
  };
})();

// ---------- Допоміжні функції введення ----------

// Читає ціле число > 0. Повертає null, якщо користувач натиснув Cancel або ввів некоректне значення.
function readPositiveInt(message) {
  const value = prompt(message);
  if (value === null) return null;
  const n = Number(value);
  if (value.trim() === "" || !Number.isInteger(n) || n <= 0) {
    alert("Потрібно ввести ціле число більше 0!");
    return null;
  }
  return n;
}

// Читає будь-яке число. Повертає null при Cancel або некоректному значенні.
function readNumber(message) {
  const value = prompt(message);
  if (value === null) return null;
  const n = Number(value);
  if (value.trim() === "" || isNaN(n)) {
    alert("Потрібно ввести число!");
    return null;
  }
  return n;
}

// ============================================================
// ВАРІАНТ 1
// ============================================================

// Завдання 1: ромб із цифр розміру n (цикли for)
function v1task1() {
  const n = readPositiveInt("Введіть розмір ромба n:");
  if (n === null) return;

  console.log("--- Варіант 1, завдання 1: ромб, n = " + n + " ---");

  // верхня частина (включно з серединою)
  for (let i = 1; i <= n; i++) {
    console.log(diamondRow(i, n));
  }
  // нижня частина
  for (let i = n - 1; i >= 1; i--) {
    console.log(diamondRow(i, n));
  }
}

// Один рядок ромба: пробіли + 1..i + (i-1)..1
function diamondRow(i, n) {
  let row = "";
  for (let s = 0; s < n - i; s++) row += " ";
  for (let k = 1; k <= i; k++) row += k;
  for (let k = i - 1; k >= 1; k--) row += k;
  return row;
}

// Завдання 2: S = 1 + 1/2 + 1/3 + ... + 1/n
function v1task2() {
  const n = readPositiveInt("Введіть n для ряду S = 1 + 1/2 + 1/3 + ... + 1/n:");
  if (n === null) return;

  let sum = 0;
  let series = "";
  for (let i = 1; i <= n; i++) {
    sum += 1 / i;
    series += (i === 1 ? "" : " + ") + (i === 1 ? "1" : "1/" + i);
  }

  console.log("--- Варіант 1, завдання 2 ---");
  console.log("Ряд: " + series);
  console.log("S = " + sum);
  alert("S = " + sum);
}

// Завдання 3: гра «Вгадай число» від 1 до 20 (цикл while)
function v1task3() {
  const secret = Math.floor(Math.random() * 20) + 1; // випадкове ціле від 1 до 20
  let attempts = 0;

  console.log("--- Варіант 1, завдання 3: вгадай число від 1 до 20 ---");

  while (true) {
    const input = prompt("Вгадайте число від 1 до 20:");
    if (input === null) {
      console.log("Гру перервано. Загадане число: " + secret);
      return;
    }
    const guess = Number(input);
    if (input.trim() === "" || !Number.isInteger(guess) || guess < 1 || guess > 20) {
      alert("Введіть ціле число від 1 до 20!");
      continue;
    }

    attempts++;
    if (guess === secret) {
      console.log("Вгадали! Число " + secret + ". Спроб: " + attempts);
      alert("Вітаю! Ви вгадали число " + secret + " за " + attempts + " спроб(и).");
      break;
    } else if (guess < secret) {
      console.log(guess + " — більше");
      alert("Більше");
    } else {
      console.log(guess + " — менше");
      alert("Менше");
    }
  }
}

// ============================================================
// ВАРІАНТ 2
// ============================================================

// Завдання 1: матриця з 1 та 0 розміром n*n (вкладені цикли for)
function v2task1() {
  const n = readPositiveInt("Введіть розмір матриці n:");
  if (n === null) return;

  console.log("--- Варіант 2, завдання 1: матриця " + n + "x" + n + " ---");

  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      row += ((i + j) % 2 === 0 ? 1 : 0) + (j < n - 1 ? " " : "");
    }
    console.log(row);
  }
}

// Завдання 2: S = a + a*r + a*r^2 + ... + a*r^(n-1)
function v2task2() {
  const a = readNumber("Введіть перший елемент a:");
  if (a === null) return;
  const r = readNumber("Введіть співвідношення r:");
  if (r === null) return;
  const n = readPositiveInt("Введіть кількість членів n:");
  if (n === null) return;

  let term = a;
  let sum = 0;
  let series = "";
  for (let i = 0; i < n; i++) {
    sum += term;
    series += (i === 0 ? "" : " + ") + term;
    term *= r;
  }

  console.log("--- Варіант 2, завдання 2 ---");
  console.log("Ряд: " + series);
  console.log("S = " + sum);
  alert("S = " + sum);
}

// Завдання 3: калькулятор (switch + нескінченний цикл while(true))
function v2task3() {
  console.log("--- Варіант 2, завдання 3: калькулятор (для виходу введіть end) ---");

  while (true) {
    const op = prompt("Введіть операцію (+, -, *, /, %) або end для виходу:");
    if (op === null || op.trim().toLowerCase() === "end") {
      console.log("Вихід з калькулятора.");
      break;
    }
    const operation = op.trim();
    if (["+", "-", "*", "/", "%"].indexOf(operation) === -1) {
      alert("Невідома операція: " + operation);
      continue;
    }

    const x = readNumber("Введіть перше число:");
    if (x === null) continue;
    const y = readNumber("Введіть друге число:");
    if (y === null) continue;

    let result;
    switch (operation) {
      case "+":
        result = x + y;
        break;
      case "-":
        result = x - y;
        break;
      case "*":
        result = x * y;
        break;
      case "/":
        result = y === 0 ? "ділення на нуль неможливе" : x / y;
        break;
      case "%":
        result = y === 0 ? "ділення на нуль неможливе" : x % y;
        break;
    }

    const line = x + " " + operation + " " + y + " = " + result;
    console.log(line);
    alert(line);
  }
}

// ============================================================
// Прив'язка кнопок
// ============================================================
const tasks = { v1t1: v1task1, v1t2: v1task2, v1t3: v1task3, v2t1: v2task1, v2t2: v2task2, v2t3: v2task3 };

document.querySelectorAll("button[data-task]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    tasks[btn.dataset.task]();
  });
});

document.getElementById("clear").addEventListener("click", function () {
  document.getElementById("output").textContent = "";
});
