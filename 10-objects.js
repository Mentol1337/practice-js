// Вправа 10. Задачи на работу с объектами
// Тема: об'єкти, методи об'єкта, деструктуризація, цикл for...in, forEach

const personalPlanPeter = {
    name: "Peter",
    age: "29",
    skills: {
        languages: ['ru', 'eng'],
        programmingLangs: {
            js: '20%',
            php: '10%'
        },
        exp: '1 month'
    },
    // 3. Метод об'єкта: повертає вік і мови великими літерами
    //    'Мне 29 и я владею языками: RU ENG '
    showAgeAndLangs: function(plan) {
        const {age} = plan;               // деструктуризація: беремо age з об'єкта
        const {languages} = plan.skills;  // беремо languages з вкладеного об'єкта
        let str = `Мне ${age} и я владею языками: `;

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
//    'Язык js изучен на 20%\nЯзык php изучен на 10%\n'
function showProgrammingLangs(plan) {
    let str = '';
    const {programmingLangs} = plan.skills;
    // for...in перебирає ключі об'єкта (js, php)
    for (let key in programmingLangs) {
        str += `Язык ${key} изучен на ${programmingLangs[key]}\n`;
    }

    return str;
}

showProgrammingLangs(personalPlanPeter);
