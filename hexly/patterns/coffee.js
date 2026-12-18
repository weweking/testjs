// Задание: кофейня
// Делайте по частям, сверху вниз. Внизу файла есть проверки:
// запускайте node имя_файла.js и сравнивайте вывод с комментариями.

// ===== Часть 1. Напитки =====
// Есть общий класс Drink. Сделайте два напитка на его основе:
// Coffee с ценой 150 и Tea с ценой 100.
// Каждый переопределяет только price(), describe не трогаем.
class Drink {
  constructor(name) {
    this.name = name;
  }
  // у обычного напитка цены нет, наследники её переопределят
  price() {
    return 0;
  }
  // общий метод для всех напитков
  describe() {
    return `${this.name} — ${this.price()} руб.`;
  }
}
// ваш Coffee
class Coffee extends Drink {
  price() {
    return 150;
  }
}
// ваш Tea
class Tea extends Drink {
  price() {
    return 100;
  }
}

// ===== Часть 2. Латте =====
// Латте — это кофе с молоком, он дороже кофе на 50 рублей.
// Сделайте Latte на основе Coffee.
// Цену кофе руками не пишите, возьмите её через super.
// Проверка для себя: поменяйте цену кофе на 170, латте должен сам стать 220.
// ваш Latte
class Latte extends Coffee {
  price() {
    return super.price() + 50;
  }
}

// ===== Часть 3. Оплата =====
// Кофейня принимает оплату картой или наличными.
// Способ оплаты кофейня сама не создаёт, его передают в конструктор.
// Класс Cafe менять нельзя.
// Сделайте:
//   CardPayment: pay(sum) возвращает "Оплачено картой: <sum> руб."
//   CashPayment: pay(sum) возвращает "Оплачено наличными: <sum> руб."
class Cafe {
  constructor(payment) {
    this.payment = payment; // способ оплаты пришёл снаружи
  }
  order(drink) {
    return `${drink.describe()} ${this.payment.pay(drink.price())}`;
  }
}
// ваш CardPayment
class CardPayment {
  pay(sum) {
    return `Оплачено картой: ${sum} руб.`;
  }
}
// ваш CashPayment
class CashPayment {
  pay(sum) {
    return `Оплачено наличными: ${sum} руб.`;
  }
}

// ===== Проверки, не трогайте =====
console.log(new Coffee('Кофе').describe()); // Кофе — 150 руб.
console.log(new Tea('Чай').describe());     // Чай — 100 руб.
console.log(new Latte('Латте').describe()); // Латте — 200 руб.

const cafe1 = new Cafe(new CardPayment());
const cafe2 = new Cafe(new CashPayment());

console.log(cafe1.order(new Latte('Латте'))); // Латте — 200 руб. Оплачено картой: 200 руб.
console.log(cafe2.order(new Tea('Чай')));     // Чай — 100 руб. Оплачено наличными: 100 руб.
