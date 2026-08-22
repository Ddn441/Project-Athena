import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();
dotenv.config()
app.use(cors())
app.use(express.json())

app.get("/",(request, response) => {
    response.json({message: 'Server Online'})
})

app.get('/api/product', (request, response) => {
    response.json([
        {id: 1, name:'Ayam potong'},
        {id: 2, name: 'Kulit ayam'}
    ])
})

const serverPORT = process.env.PORT || 5000;

app.listen(serverPORT, () => {
    console.log(`Server running at PORT ${serverPORT}`)
})