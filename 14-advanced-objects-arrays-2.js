// Вправа 14. (*) Продвинутая задача на работу с объектами и массивами
// Тема: sort, push, join, розподіл елементів масиву за групами
// Завдання: відсортувати учнів за алфавітом, розбити на 3 команди по 3 людини,
// а тих, хто залишився, записати в рядок четвертим елементом

const students = ['Peter', 'Andrew', 'Ann', 'Mark', 'Josh', 'Sandra', 'Cris', 'Bernard', 'Takesi', 'Sam'];

function sortStudentsByGroups(arr) {
    // slice() робить копію, щоб sort() не змінив вихідний масив
    const sorted = arr.slice().sort(); // sort() без аргументів сортує рядки за алфавітом

    const a = [], b = [], c = [], rest = [];

    for (let i = 0; i < sorted.length; i++) {
        if (i < 3) {
            a.push(sorted[i]);      // перші троє — перша команда
        } else if (i < 6) {
            b.push(sorted[i]);      // з 4-го по 6-й — друга
        } else if (i < 9) {
            c.push(sorted[i]);      // з 7-го по 9-й — третя
        } else {
            rest.push(sorted[i]);   // усі інші — залишок
        }
    }

    // Якщо нікого не залишилось — ставимо '-', інакше перелічуємо через кому
    const restString = `Оставшиеся студенты: ${rest.length === 0 ? '-' : rest.join(', ')}`;

    return [a, b, c, restString];
}

sortStudentsByGroups(students);
// [ ['Andrew', 'Ann', 'Bernard'], ['Cris', 'Josh', 'Mark'],
//   ['Peter', 'Sam', 'Sandra'], 'Оставшиеся студенты: Takesi' ]
