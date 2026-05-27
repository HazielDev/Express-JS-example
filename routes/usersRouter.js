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
router.get('/', async (req, res) => {
    try {
        res.json(await usersService.getAll());
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const user = await usersService.getById(id);
        if (!user) {
            return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
        }
        res.json(user);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
router.post('/', async (req, res) => {
    try {
        const { Name, Username, pass } = req.body;
        if (!Name || !Username || !pass) {
            return res.status(400).json({ message: 'Name, Username y pass son obligatorios' });
        }
        const newUser = await usersService.create({ Name, Username, pass });
        res.status(201).json(newUser);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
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
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { Name, Username, pass } = req.body;
        if (!Name || !Username || !pass) {
            return res.status(400).json({ message: 'Name, Username y pass son obligatorios' });
        }
        const updated = await usersService.update(id, { Name, Username, pass });
        if (!updated) {
            return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
        }
        res.json(updated);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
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
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const patched = await usersService.patch(id, updates);
        if (!patched) {
            return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
        }
        res.json(patched);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *       404:
 *         description: Usuario no encontrado
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await usersService.delete(id);
        if (!deleted) {
            return res.status(404).json({ message: `Usuario con id ${id} no encontrado` });
        }
        res.json({ message: `Usuario con id ${id} eliminado exitosamente`, user: deleted });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

module.exports = router;
