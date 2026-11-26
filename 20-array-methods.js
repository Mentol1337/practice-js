// Вправа 20. Задания на работу с методами массивов
// Тема: filter, map, join, every

const films = [
    { name: 'Titanic', rating: 9 },
    { name: 'Die hard 5', rating: 5 },
    { name: 'Matrix', rating: 8 },
    { name: 'Some bad film', rating: 4 }
];

// 1. Повернути тільки фільми з рейтингом >= 8
function showGoodFilms(arr) {
    // filter залишає лише ті елементи, для яких умова повертає true
    return arr.filter(film => film.rating >= 8);
}

// 2. Повернути рядок з назвами фільмів через кому
//    -> 'Titanic, Die hard 5, Matrix, Some bad film'
function showListOfFilms(arr) {
    // map робить новий масив лише з назв, join з'єднує їх у рядок
    return arr.map(film => film.name).join(', ');
}

// 3. Повернути масив тих самих фільмів, але з полем id (нумерація з 0)
function setFilmsIds(arr) {
    // map проходить масив; другий аргумент i — індекс елемента.
    // Object.assign створює новий об'єкт: копія фільму + поле id
    return arr.map((film, i) => Object.assign({}, film, { id: i }));
}

const tranformedArray = setFilmsIds(films);

// 4. Перевірити, що в кожного фільму є поле id -> true / false
function checkFilms(arr) {
    // every повертає true, тільки якщо умова виконується для ВСІХ елементів.
    // Перевіряємо саме наявність поля ('id' in film), а не його значення,
    // бо id першого фільму = 0, а 0 в умові вважається false
    return arr.every(film => 'id' in film);
}
