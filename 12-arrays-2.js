// Вправа 12. Задачи на работу с массивами, часть 2
// Тема: split, reverse, join, forEach, перевірка типу

// 1. Розвернути рядок задом наперед
//    reverse('This is some strange string') -> 'gnirts egnarts emos si sihT'
const someString = 'This is some strange string';

function reverse(str) {
    if (typeof(str) !== 'string') return 'Ошибка!';
    let arr = str.split('');        // рядок -> масив символів
    let reversed = arr.reverse();   // розвертаємо масив
    let newString = reversed.join(''); // масив -> рядок
    return newString;
}

// 2. Вивести список доступних валют, крім тієї, якої немає (missingCurr)
//    availableCurr([...baseCurrencies, ...additionalCurrencies], 'CNY')
//    -> 'Доступные валюты:\nUSD\nEUR\nUAH\nRUB\n'
const baseCurrencies = ['USD', 'EUR'];
const additionalCurrencies = ['UAH', 'RUB', 'CNY'];

function availableCurr(arr, missingCurr) {
    if (arr.length === 0) return 'Нет доступных валют';

    let result = 'Доступные валюты:\n';

    arr.forEach(item => {
        if (item !== missingCurr) {   // пропускаємо валюту, якої немає
            result += `${item}\n`;
        }
    });

    return result;
}
