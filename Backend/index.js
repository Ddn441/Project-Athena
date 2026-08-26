import express from 'express';
import connectionToDB from './src/config/database.js';

const app = express();
await connectionToDB()

const serverPORT = process.env.PORT

app.listen(serverPORT, () => {
    console.log(`Server running at PORT ${serverPORT}`)
})
