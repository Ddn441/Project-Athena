import Product from "../models/models.js"; // impor struktur data dari models.js

export const getAllProducts = async (request, response) => {
    try {
        const products = await Product.find().select("name description");
        response.json(products); 
    } 
    
    catch (error) {
        console.log(error); 
        response.status(500).json({ error: "Internal server error" });
    }
}

/* 
LINE 6 :
[
    { 
      image: "CDN Cloudflare", (Planned)
      name: "Nama Produk",
      description: "Deskripsi Produk"
    }
]
*/

/* 
LINE 11 
status(500) karena user gak input apapun 
sehingga lebih logis kalo eror datang dari
server
*/