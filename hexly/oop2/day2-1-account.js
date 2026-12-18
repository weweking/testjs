/*
 * День 2. Задание 1. Банковский счёт на функции-конструкторе
 *
 * Сделайте счёт с помощью функции-конструктора (как на лекции, без слова class).
 *
 * Вот как счёт должен работать:
 *
 *   const acc = new Account('Аня', 100);  // владелец Аня, на счёте 100 ₽
 *   acc.owner;          // 'Аня'
 *   acc.balance;        // 100
 *
 *   acc.deposit(50);    // пополнили на 50 — метод вернул новый баланс: 150
 *   acc.info();         // 'Аня: 150 ₽'
 *
 *   acc.deposit(-5);    // ошибка: 'Сумма должна быть положительной'
 *
 *   const empty = new Account('Борис');   // баланс не передали — значит 0
 *   empty.balance;      // 0
 *
 * Где что писать — заготовка уже ниже:
 *   - owner и balance сохраняем в функции Account через this;
 *   - методы deposit и info добавляем через Account.prototype.
 *
 * Запуск: node day2-1-account.js — все строки должны стать ✅
 */
'use strict';

function Account(owner, balance = 0) {
  // сохраните owner и balance в this
  this.owner = owner;
  this.balance = balance;
}

Account.prototype.deposit = function (amount) {
  // если amount <= 0 — выбросьте ошибку 'Сумма должна быть положительной'
  // иначе увеличьте баланс и верните новый баланс
  if (amount <= 0) {
    throw new Error('Сумма должна быть положительной');
  }
  this.balance += amount;
  return this.balance;
};

Account.prototype.info = function () {
  // верните строку вида 'Аня: 150 ₽'
  return `${this.owner}: ${this.balance} ₽`;
};

// ===== Проверки — не меняйте код ниже =====
const show = (value) => JSON.stringify(value, (key, v) => (v === undefined ? 'undefined' : v));

function check(title, fn, expected) {
  let actual;
  try {
    actual = fn();
  } catch (e) {
    actual = `ошибка: ${e.message}`;
  }
  if (show(actual) === show(expected)) {
    console.log(`✅ ${title}`);
  } else {
    console.log(`❌ ${title}`);
    console.log(`     ждали:    ${show(expected)}`);
    console.log(`     получили: ${show(actual)}`);
  }
}

check('owner и balance сохранились', () => {
  const acc = new Account('Аня', 100);
  return [acc.owner, acc.balance];
}, ['Аня', 100]);

check('баланс по умолчанию — 0', () => new Account('Борис').balance, 0);

check('deposit увеличивает баланс и возвращает его', () => {
  const acc = new Account('Аня', 100);
  return [acc.deposit(50), acc.balance];
}, [150, 150]);

check('info', () => {
  const acc = new Account('Аня', 100);
  acc.deposit(50);
  return acc.info();
}, 'Аня: 150 ₽');

check('отрицательная сумма — ошибка', () => new Account('Аня').deposit(-5), 'ошибка: Сумма должна быть положительной');
