import { Router } from "express";
import { createPersona, getPersonaById, getPersonas } from "../controllers/persona.controller";

const router = Router();

/**
 * @openapi
 * /api/v1/personas:
 *   get:
 *     tags: [Personas]
 *     description: Listar todas las personas
 *     responses:
 *       200:
 *         description: Lista de personas
 */
router.get('/', getPersonas);

/**
 * @openapi
 * /api/v1/personas:
 *   post:
 *     tags: [Personas]
 *     description: Crear una nueva persona
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [numeroDocumento]
 *             properties:
 *               numeroDocumento:
 *                 type: string
 *                 example: "12345678"
 *     responses:
 *       200:
 *         description: Persona creada correctamente
 */
router.post('/', createPersona);


/**
 * @openapi
 * /api/v1/personas/{id}:
 *   get:
 *     tags: [Personas]
 *     description: Obtener una persona por ID
 *     parameters:
 *      - in: path
 *        name: id
 *        description: ID de la persona
 *        required: true
 *        schema:
 *          type: integer
 *          example: 1
 *     responses:
 *       200:
 *         description: Persona encontrada correctamente
 */
router.get('/:id', getPersonaById);

export default router;