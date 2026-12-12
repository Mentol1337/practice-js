// Вправа 16. (*) Задача на рекурсію
// Тема: рекурсія — функція викликає сама себе
// Факторіал: n! = n * (n-1) * ... * 1, наприклад 5! = 120

function factorial(n) {
    // Перевірка: аргумент має бути цілим числом
    if (typeof(n) !== 'number' || !Number.isInteger(n)) {
        return "Please enter the number";
    }

    if (n >= 1) {
        // рекурсивний крок: n! = n * (n - 1)!
        return n * factorial(n - 1);
    } else {
        // база рекурсії: зупиняємося, коли n дійшло до 0 (і для від'ємних)
        return 1;
    }
}

factorial(5); // 120
