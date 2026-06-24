import { Schema, model } from 'mongoose';

const productsqueleton = new Schema({
    id: Number,
    name: String,
    price: Number,
    description: String,
    category: String,
});

export const producttable = new model("ProductTable", productsqueleton);