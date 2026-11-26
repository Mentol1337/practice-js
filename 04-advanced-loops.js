// Вправа 4. (*) Продвинутые задания на использование циклов и условий
// Тема: перебір масиву циклом, arr.length, typeof

// 1. Заповнити новий масив result числами зі старого масиву arr
function firstTask() {
    // Значення масиву змінювати не можна, тест перевіряє саме їх
    const arr = [3, 5, 8, 16, 20, 23, 50];
    const result = [];

    // arr.length — кількість елементів (7), індекси йдуть від 0 до 6
    for (let i = 0; i < arr.length; i++) {
        const number = arr[i];
        result[i] = number; // копіюємо елемент на ту саму позицію
    }

    console.log(result);

    return result;
}

// 2. Числа збільшити вдвічі, до рядків додати " - done"
function secondTask() {
    const data = [5, 10, 'Shopping', 20, 'Homework'];

    for (let i = 0; i < data.length; i++) {
        // typeof повертає тип значення у вигляді рядка: 'number', 'string'...
        if (typeof(data[i]) == 'number') {
            const greaterNumber = data[i] * 2;
            data[i] = greaterNumber;
        } else if (typeof(data[i]) == 'string') {
            const modString = data[i] + ' - done'; // + з'єднує рядки
            data[i] = modString;
        }
    }
    // Результат: [10, 20, 'Shopping - done', 40, 'Homework - done']

    return data;
}

// 3. Розвернути масив data навпаки і записати в result
function thirdTask() {
    const data = [5, 10, 'Shopping', 20, 'Homework'];
    const result = [];

    // Беремо елементи з кінця: data[data.length - 1] — останній,
    // data[data.length - 2] — передостанній і т. д.
    // і кладемо їх у result з початку (індекс i - 1)
    for (let i = 1; i <= data.length; i++) {
        result[i - 1] = data[data.length - i];
    }
    // Результат: ['Homework', 20, 'Shopping', 10, 5]

    return result;
}
