// Вправа 18. (**) Сложная задача на работу со строками
// Тема: методи рядків (toLowerCase, indexOf), перебір символів
// Панграма — речення, в якому є кожна літера англійського алфавіту хоча б раз.
// isPangram('The quick brown fox jumps over the lazy dog') -> true

function isPangram(string) {
    const lower = string.toLowerCase(); // регістр не має значення
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';

    // Перевіряємо кожну літеру алфавіту
    for (let i = 0; i < alphabet.length; i++) {
        // indexOf повертає -1, якщо символу в рядку немає
        if (lower.indexOf(alphabet[i]) === -1) {
            return false; // бракує хоча б однієї літери — не панграма
        }
    }

    return true;
}
