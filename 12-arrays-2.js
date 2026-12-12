// Вправа 12. Задачі на роботу з масивами, частина 2
// Тема: split, reverse, join, forEach, перевірка типу

// 1. Розвернути рядок задом наперед
//    reverse('This is some strange string') -> 'gnirts egnarts emos si sihT'
const someString = 'This is some strange string';

function reverse(str) {
    if (typeof(str) !== 'string') return 'Помилка!';
    let arr = str.split('');        // рядок -> масив символів
    let reversed = arr.reverse();   // розвертаємо масив
    let newString = reversed.join(''); // масив -> рядок
    return newString;
}

// 2. Вивести список доступних валют, крім тієї, якої немає (missingCurr)
//    availableCurr([...baseCurrencies, ...additionalCurrencies], 'CNY')
//    -> 'Доступні валюти:\nUSD\nEUR\nUAH\nPLN\n'
const baseCurrencies = ['USD', 'EUR'];
const additionalCurrencies = ['UAH', 'PLN', 'CNY'];

function availableCurr(arr, missingCurr) {
    if (arr.length === 0) return 'Немає доступних валют';

    let result = 'Доступні валюти:\n';

    arr.forEach(item => {
        if (item !== missingCurr) {   // пропускаємо валюту, якої немає
            result += `${item}\n`;
        }
    });

    return result;
}
