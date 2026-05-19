// src/server.js
import app from './app.js'; // <- IMPORTANTE: Traemos la app configurada de app.js
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});