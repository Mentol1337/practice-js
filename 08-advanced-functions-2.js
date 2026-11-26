// Вправа 8. (*) Продвинутые задания на использование функций
// Тема: функції, перевірка аргументів, switch, Math.floor, Math.max

// 1. Перевести хвилини в години і хвилини
//    getTimeFromMinutes(150) -> 'Это 2 часа и 30 минут'
function getTimeFromMinutes(arg) {
    // Аргумент має бути цілим невід'ємним числом
    if (arg < 0 || !Number.isInteger(arg) || typeof(arg) !== 'number') {
        return 'Ошибка, проверьте данные';
    }

    let hours = Math.floor(arg / 60); // цілі години, округлення вниз
    let minutes = arg % 60;           // залишок від ділення — хвилини

    let total = '';

    // switch підбирає правильне закінчення слова «час»
    switch (hours) {
        case 0:
            total = 'часов';
            break;
        case 1:
            total = 'час';
            break;
        case 2:
        case 3:
        case 4:
            total = 'часа'; // для 2, 3, 4 однакове закінчення
            break;
        default:
            total = 'часов';
    }

    return `Это ${hours} ${total} и ${minutes} минут`;
}

// 2. Знайти найбільше з чотирьох чисел
function findMaxNumber(a, b, c, d) {
    // Якщо хоча б один аргумент не число — повертаємо 0
    if (typeof(a) !== 'number' ||
        typeof(b) !== 'number' ||
        typeof(c) !== 'number' ||
        typeof(d) !== 'number') {
        return 0;
    } else {
        return Math.max(a, b, c, d); // вбудована функція: повертає найбільше число
    }
}
