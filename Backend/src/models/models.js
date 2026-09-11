import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    id: Number,
    name: String,
    description: String
});
// Nama modelnya Product dengan ketentuan productSchema dan collection Mongo-nya products
const Product = mongoose.model("Product", productSchema, "products");

export default Product;