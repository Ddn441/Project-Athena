import Product from "./models/models.js";

export const getAllProducts = async (request, response) => {
    try {
        const products = await Product.find();
        response.json(products);
    }
    catch (error) {
        console.log(error);
        response.status(500).json({ error: "Internal server error" });
    }
}