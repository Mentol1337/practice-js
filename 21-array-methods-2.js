// Вправа 21. Задания на работу с методами массивов
// Тема: filter, reduce, some, стрілочні функції

const funds = [
    {amount: -1400},
    {amount: 2400},
    {amount: -1000},
    {amount: 500},
    {amount: 10400},
    {amount: -11400}
];

// 1. Сума тільки додатних значень -> 13300
const getPositiveIncomeAmount = (data) => {
    // filter залишає додатні, reduce складає їх (0 — початкове значення суми)
    return data
        .filter(item => item.amount > 0)
        .reduce((sum, item) => sum + item.amount, 0);
};

// 2. Якщо є хоча б одне від'ємне значення — сума всіх значень (-500),
//    інакше — результат getPositiveIncomeAmount
const getTotalIncomeAmount = (data) => {
    // some повертає true, якщо умова виконується хоча б для одного елемента
    return data.some(item => item.amount < 0)
        ? data.reduce((sum, item) => sum + item.amount, 0)
        : getPositiveIncomeAmount(data);
};
