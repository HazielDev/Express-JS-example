const express = require('express');
const router = express.Router();
const { usersService } = require('../services');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gestión de usuarios
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
router.get('/', (req, res) => {
    res.json(usersService.getAll());
});

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 */
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const user = usersService.getById(id);
    if (!user) {
        return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
    }
    res.json(user);
});

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Faltan datos obligatorios
 */
router.post('/', (req, res) => {
    const { Name, Username, pass } = req.body;
    if (!Name || !Username || !pass) {
        return res.status(400).json({ message: 'Name, Username y pass son obligatorios' });
    }
    const newUser = usersService.create({ Name, Username, pass });
    res.status(201).json(newUser);
});

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Actualizar un usuario completo
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *       400:
 *         description: Faltan datos obligatorios
 *       404:
 *         description: Usuario no encontrado
 */
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { Name, Username, pass } = req.body;
    if (!Name || !Username || !pass) {
        return res.status(400).json({ message: 'Name, Username y pass son obligatorios' });
    }
    const updated = usersService.update(id, { Name, Username, pass });
    if (!updated) {
        return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
    }
    res.json(updated);
});

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Actualizar parcialmente un usuario
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Name:
 *                 type: string
 *               Username:
 *                 type: string
 *               pass:
 *                 type: string
 *     responses:
 *       200:
 *         description: Usuario actualizado parcialmente
 *       404:
 *         description: Usuario no encontrado
 */
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const patched = usersService.patch(id, updates);
    if (!patched) {
        return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
    }
    res.json(patched);
});

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Eliminar un usuario
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *       404:
 *         description: Usuario no encontrado
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const deleted = usersService.delete(id);
    if (!deleted) {
        return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
    }
    res.json({ message: `Usuario con id ${id} eliminado exitosamente`, user: deleted });
});

module.exports = router;