// Вправа 22. (**) Сложная задача на понятие композиции функций
// Тема: функції вищого порядку, rest-оператор (...), reduceRight, замикання
// Композиція: compose(f, g, h)(x) === f(g(h(x))) — функції виконуються справа наліво

// 1. Композиція функцій з одним початковим аргументом
//    const discount = compose(normalizePrice, divide100, multiply20);
//    discount(200.0) -> '40.00'
const compose = (...fns) => (x) => fns.reduceRight((res, fn) => fn(res), x);
// ...fns збирає всі передані функції в масив.
// compose повертає нову функцію, яка чекає на x (замикання).
// reduceRight проходить масив з кінця: результат кожної функції
// передається як аргумент наступній (лівішій) функції.

// 2. Те саме, але перша функція може приймати скільки завгодно аргументів
//    composeWithArgs(add1, addAll3)(1, 2, 3) -> 7
const composeWithArgs = (...fns) => (...args) =>
    fns.reduceRight((res, fn) => [fn(...res)], args)[0];
// args — масив усіх початкових аргументів.
// На кожному кроці результат загортаємо в масив [ ... ], щоб наступна
// функція могла отримати його через ...res. В кінці беремо [0].

// Перевірка:
const multiply20 = (price) => price * 20;
const divide100 = (price) => price / 100;
const normalizePrice = (price) => price.toFixed(2);
const add1 = function(a) { return a + 1; };
const addAll3 = function(a, b, c) { return a + b + c; };

console.log(compose(normalizePrice, divide100, multiply20)(200.0)); // '40.00'
console.log(composeWithArgs(add1, addAll3)(1, 2, 3));               // 7
