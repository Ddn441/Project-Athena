import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    id: Number,
    name: String,
    description: String
});

const Product = mongoose.model("Product", productSchema, "products");

export default Product;