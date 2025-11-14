"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const employees = [
    { name: "Anna", salary: 1500 },
    { name: "John", salary: 1800 },
    { name: "Kate", salary: 2000 },
];
function getSalaries(list) {
    return list.map((emp) => emp.salary);
}
console.log(getSalaries(employees));
//# sourceMappingURL=task4.js.map