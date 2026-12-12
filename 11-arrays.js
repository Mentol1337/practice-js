// Вправа 11. Задачі на роботу з масивами
// Тема: масиви, length, join, forEach, стрілочні функції, методи рядків

// 1. Повернути рядок зі складом сім'ї
//    showFamily(family) -> 'Сім’я складається з: Peter Ann Alex Linda'
const family = ['Peter', 'Ann', 'Alex', 'Linda'];

function showFamily(arr) {
    if (arr.length === 0) {           // порожній масив
        return 'Сім’я порожня';
    }
    let newArray = arr.join(' ');     // join з'єднує елементи масиву в рядок через пробіл
    let str = `Сім’я складається з: ${newArray}`;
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
