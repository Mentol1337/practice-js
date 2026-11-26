// Вправа 11. Задачи на работу с массивами
// Тема: масиви, length, join, forEach, стрілочні функції, методи рядків

// 1. Повернути рядок зі складом сім'ї
//    showFamily(family) -> 'Семья состоит из: Peter Ann Alex Linda'
const family = ['Peter', 'Ann', 'Alex', 'Linda'];

function showFamily(arr) {
    if (arr.length === 0) {           // порожній масив
        return 'Семья пуста';
    }
    let newArray = arr.join(' ');     // join з'єднує елементи масиву в рядок через пробіл
    let str = `Семья состоит из: ${newArray}`;
    return str;
}

// 2. Вивести кожне місто в консоль маленькими літерами
const favoriteCities = ['liSBon', 'ROME', 'miLan', 'Dublin'];

function standardizeStrings(arr) {
    // forEach викликає функцію для кожного елемента масиву
    arr.forEach(item => {
        console.log(item.toLowerCase()); // toLowerCase — у нижній регістр
    });
}
