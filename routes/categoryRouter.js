const express = require('express');
const router = express.Router();
const { categoryService, productsService } = require('../services');

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Gestión de categorías
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Obtener todas las categorías
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Lista de categorías
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 */
router.get('/', async (req, res) => {
    try {
        res.json(await categoryService.getAll());
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Obtener una categoría por ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la categoría
 *     responses:
 *       200:
 *         description: Categoría encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       404:
 *         description: Categoría no encontrada
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const category = await categoryService.getById(id);
        if (!category) {
            return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
        }
        res.json(category);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Crear una nueva categoría
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryInput'
 *     responses:
 *       201:
 *         description: Categoría creada
 *       400:
 *         description: Faltan datos obligatorios
 */
router.post('/', async (req, res) => {
    try {
        const { categoryName, description } = req.body;
        if (!categoryName || !description) {
            return res.status(400).json({ message: 'categoryName y description son obligatorios' });
        }
        const newCategory = await categoryService.create({ categoryName, description });
        res.status(201).json(newCategory);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Actualizar una categoría completa
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la categoría
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryInput'
 *     responses:
 *       200:
 *         description: Categoría actualizada
 *       400:
 *         description: Faltan datos obligatorios
 *       404:
 *         description: Categoría no encontrada
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { categoryName, description } = req.body;
        if (!categoryName || !description) {
            return res.status(400).json({ message: 'categoryName y description son obligatorios' });
        }
        const updated = await categoryService.update(id, { categoryName, description });
        if (!updated) {
            return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
        }
        res.json(updated);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   patch:
 *     summary: Actualizar parcialmente una categoría
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la categoría
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               categoryName:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Categoría actualizada parcialmente
 *       404:
 *         description: Categoría no encontrada
 */
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const patched = await categoryService.patch(id, updates);
        if (!patched) {
            return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
        }
        res.json(patched);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Eliminar una categoría
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la categoría
 *     responses:
 *       200:
 *         description: Categoría eliminada
 *       400:
 *         description: La categoría tiene productos asociados
 *       404:
 *         description: Categoría no encontrada
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (await productsService.hasCategoryProducts(id)) {
            return res.status(400).json({ message: `No se puede eliminar la categoría con id ${id} porque tiene productos asociados` });
        }
        const deleted = await categoryService.delete(id);
        if (!deleted) {
            return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
        }
        res.status(200).json({ message: `Categoría con id ${id} se borró 👍`, category: deleted });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

module.exports = router;
