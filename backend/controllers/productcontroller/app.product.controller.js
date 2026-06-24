import { producttable } from '../../models/productmodel/app.product.model.js';

producttable.create({
    id: 1,
    name: "Coca-cola",
    price: 21,
    description: "Refreshing soda for survive in the world",
    category: "drink",
})

const test_product = () => console.log("Product controller is working");

export { test_product }