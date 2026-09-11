import express from 'express';
import connectionToDB from './src/config/database.js';
import productRoutes from './src/routes/productRoutes.js';
import requestLimiter from './src/middleware/RateLimiter.js';


const app = express();
await connectionToDB();
app.use(express.json());

// Limiter
app.use(requestLimiter);

// API
app.use("/company/api", productRoutes); // /company/api/products

const serverPORT = process.env.PORT || 5000;

app.listen(serverPORT, () => {
    console.log(`Server running at PORT ${serverPORT}`);
})

/*
Mekanisme :
(1) Impor semua modul yang diperlukan
(2) Bentuk koneksi ke MongoDB melalui (database.js)
(3) Model (Schema) dibentuk dan mendefisinikan bentuk data (models.js)
(4) Router (productRoutes.js) menangkap request dari client dan mengirimkannya ke 
    controller (productController.js)
*/