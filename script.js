// Готовим функции математических действий
function sum(a, b) {
  return a + b;
}

function diff(a, b) {
  return a - b;
}

function mult(a, b) {
  return a * b;
}

function div(a, b) {
  if (b === 0) {
    return "Ошибка: на ноль делить нельзя";
  }
  return a / b;
}

// Находим элементы на странице
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

const operations = {
  sum: sum,
  diff: diff,
  mult: mult,
  div: div
};

// Проверяем, что в полях именно числа
function parseNumber(value) {
  // заменяем запятую на точку, чтобы "2,5" тоже работало
  const normalized = value.trim().replace(",", ".");
  if (normalized === "" || isNaN(Number(normalized))) {
    return null;
  }
  return Number(normalized);
}

// Обработчик события клика по кнопкам
function onButtonClick(event) {
  const operationName = event.target.dataset.op; // сумма / разность / произведение / деление
  const operation = operations[operationName];

  const a = parseNumber(num1Input.value);
  const b = parseNumber(num2Input.value);

  // Если введены не цифры — показываем ошибку
  if (a === null || b === null) {
    resultBox.textContent = "Ошибка: введите корректные числа";
    resultBox.classList.add("error");
    return;
  }

  resultBox.classList.remove("error");
  resultBox.textContent = operation(a, b);
}

// Вешаем обработчик на все кнопки
document.querySelectorAll(".btn").forEach(function (button) {
  button.addEventListener("click", onButtonClick);
});
