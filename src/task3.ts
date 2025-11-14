interface Product {
  name: string;
  price: number;
}

interface CalculateDiscount {
  (product: Product, discount: number): number;
}

const calculateDiscount: CalculateDiscount = (product, discount) => {
  return product.price - product.price * (discount / 100);
};

const product: Product = {
  name: "Laptop",
  price: 1200,
};

console.log(calculateDiscount(product, 10));
