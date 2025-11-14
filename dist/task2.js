"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myCar = {
    make: "Toyota",
    model: "Camry",
    engine: {
        type: "V6",
        horsepower: 301,
    },
    year: 2020,
};
function printCarInfo(car) {
    console.log(`Make: ${car.make}`);
    console.log(`Model: ${car.model}`);
    console.log(`Engine: ${car.engine.type}, ${car.engine.horsepower} HP`);
    console.log(`Year: ${car.year ?? "Not specified"}`);
}
printCarInfo(myCar);
//# sourceMappingURL=task2.js.map