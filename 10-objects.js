// Вправа 10. Задачі на роботу з об’єктами
// Тема: об'єкти, методи об'єкта, деструктуризація, цикл for...in, forEach

const personalPlanPeter = {
    name: "Peter",
    age: "29",
    skills: {
        languages: ['uk', 'eng'],
        programmingLangs: {
            js: '20%',
            php: '10%'
        },
        exp: '1 month'
    },
    // 3. Метод об'єкта: повертає вік і мови великими літерами
    //    'Мені 29 і я володію мовами: UK ENG '
    showAgeAndLangs: function(plan) {
        const {age} = plan;               // деструктуризація: беремо age з об'єкта
        const {languages} = plan.skills;  // беремо languages з вкладеного об'єкта
        let str = `Мені ${age} і я володію мовами: `;

        languages.forEach(function(lang) {
            str += `${lang.toUpperCase()} `; // toUpperCase — у верхній регістр
        });

        return str;
    }
};

personalPlanPeter.showAgeAndLangs(personalPlanPeter);

// 1. Функція повертає досвід із вкладеного об'єкта skills -> '1 month'
function showExperience(plan) {
    const {exp} = plan.skills;
    return exp;
}

showExperience(personalPlanPeter);

// 2. Функція перебирає всі мови програмування і повертає рядок:
//    'Мову js вивчено на 20%\nМову php вивчено на 10%\n'
function showProgrammingLangs(plan) {
    let str = '';
    const {programmingLangs} = plan.skills;
    // for...in перебирає ключі об'єкта (js, php)
    for (let key in programmingLangs) {
        str += `Мову ${key} вивчено на ${programmingLangs[key]}\n`;
    }

    return str;
}

showProgrammingLangs(personalPlanPeter);
