"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calculateDiscount = (product, discount) => {
    return product.price - product.price * (discount / 100);
};
const product = {
    name: "Laptop",
    price: 1200,
};
console.log(calculateDiscount(product, 10));
//# sourceMappingURL=task3.js.map