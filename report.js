const grades = require("./data");
const calculateAverage = require("./average");
const findTopStudent = require("./topStudent");
const filterFailed = require("./filterFailed");
const addLetterGrade = require("./letterGrade");

console.log("===========================================");
console.log("    ОТЧЕТ ПО УСПЕВАЕМОСТИ СТУДЕНТОВ    ");
console.log("===========================================");

console.log("1. Средний балл по группе:", calculateAverage(grades));
console.log("2. Студент с максимальным баллом:", findTopStudent(grades));
console.log("3. Список должников (порог < 60):", filterFailed(grades, 60));
console.log("4. Итоговая ведомость с буквенными оценками:");
console.table(addLetterGrade(grades));

console.log("===========================================");
