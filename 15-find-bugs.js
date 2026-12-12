// Вправа 15. Завдання на пошук помилок у коді
// Тема: пошук і виправлення помилок, тернарний оператор,
//       перетворення рядка в число, копіювання об'єктів

const restorantData = {
    menu: [
        { name: 'Salad Caesar', price: '14$' },
        { name: 'Pizza Diavola', price: '9$' },
        { name: 'Beefsteak', price: '17$' },
        { name: 'Napoleon', price: '7$' }
    ],
    waitors: [
        {name: 'Alice', age: 22}, {name: 'John', age: 24}
    ],
    averageLunchPrice: '20$',
    openNow: true
};

// 1. Чи відкритий ресторан
function isOpen(prop) {
    let answer = '';
    // тернарний оператор: умова ? якщо true : якщо false
    prop ? answer = 'Відкрито' : answer = 'Закрито';

    return answer;
}

console.log(isOpen(restorantData.openNow));

// 2. Чи сума двох страв дешевша за середню ціну обіду
function isAverageLunchPriceTrue(fDish, sDish, average) {
    // Ціни записані рядками на кшталт '14$':
    // slice(0, -1) відрізає останній символ '$', а унарний + перетворює рядок на число.
    // Без + рядки б склеїлися ('14' + '9' = '149') замість додавання
    if (+fDish.price.slice(0, -1) + +sDish.price.slice(0, -1) < +average.slice(0, -1)) {
        return 'Ціна нижча за середню';
    } else {
        return 'Ціна вища за середню';
    }
}

console.log(isAverageLunchPriceTrue(restorantData.menu[0], restorantData.menu[1], restorantData.averageLunchPrice));

// 3. Передати новий склад офіціантів, не змінюючи вихідний об'єкт
function transferWaitors(data) {
    // Object.assign створює копію об'єкта (поверхневу),
    // тому заміна copy.waiters не зачіпає restorantData.waitors
    const copy = Object.assign({}, data);

    copy.waitors = [{name: 'Mike', age: 32}];
    return copy;
}

transferWaitors(restorantData);
