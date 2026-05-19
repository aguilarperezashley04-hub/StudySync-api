// src/routes/sesiones.js 
// Define qué función del controlador se ejecuta para cada verbo + ruta 
import express from 'express';
const router = express.Router();

// Importamos todas las funciones del controlador
// ¡OJO! Asegúrate de que el nombre del archivo coincida exactamente (si lo renombraste a singular o plural)

import { listar, obtenerUna, crear, actualizar, eliminar } from '../controllers/sesionesController.js';


router.get('/', listar); 
router.get('/:id', obtenerUna); 
router.post('/', crear); 
router.put('/:id', actualizar); 
router.delete('/:id', eliminar); 

export default router;