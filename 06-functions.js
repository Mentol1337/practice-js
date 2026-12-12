// Вправа 6. Завдання на роботу з функціями
// Тема: оголошення функцій, параметри, return, шаблонні рядки

// 1. Функція повертає привітання з переданим ім'ям
function sayHello(name) {
    // Шаблонний рядок (зворотні лапки) підставляє значення через ${}
    return `Привіт, ${name}!`;
}

sayHello('Alex'); // 'Привіт, Alex!'

// 2. Функція повертає масив із сусідніх чисел: попереднє, саме число, наступне
function returnNeighboringNumbers(num) {
    return [num - 1, num, num + 1];
}

returnNeighboringNumbers(5); // [4, 5, 6]

// 3. Функція повертає рядок із кратних чисел через "---"
//    getMathResult(10, 5) -> '10---20---30---40---50'
function getMathResult(num, times) {
    // Якщо times не число або <= 0 — повертаємо саме число
    if (typeof(times) !== 'number' || times <= 0) {
        return num;
    }

    let str = '';

    for (let i = 1; i <= times; i++) {
        if (i === times) {
            str += `${num * i}`;     // останнє число — без "---" в кінці
        } else {
            str += `${num * i}---`;  // те саме, що str = str + num * i + "---"
        }
    }

    return str;
}

getMathResult(10, 5);
