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
router.get('/', (req, res) => {
    res.json(categoryService.getAll());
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
 *           type: integer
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
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const category = categoryService.getById(id);

    if (!category) {
        return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
    }

    res.json(category);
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
router.post('/', (req, res) => {
    const { categoryName, description } = req.body;

    if (!categoryName || !description) {
        return res.status(400).json({ message: 'categoryName y description son obligatorios' });
    }

    const newCategory = categoryService.create({ categoryName, description });
    res.status(201).json(newCategory);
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
 *           type: integer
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
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { categoryName, description } = req.body;

    if (!categoryName || !description) {
        return res.status(400).json({ message: 'categoryName y description son obligatorios' });
    }

    const updated = categoryService.update(id, { categoryName, description });

    if (!updated) {
        return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
    }

    res.json(updated);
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
 *           type: integer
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
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    const patched = categoryService.patch(id, updates);

    if (!patched) {
        return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
    }

    res.json(patched);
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
 *           type: integer
 *         description: ID de la categoría
 *     responses:
 *       200:
 *         description: Categoría eliminada
 *       400:
 *         description: La categoría tiene productos asociados
 *       404:
 *         description: Categoría no encontrada
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    // Verificar si hay productos asociados a esta categoría
    if (productsService.hasCategoryProducts(id)) {
        return res.status(400).json({ message: `No se puede eliminar la categoría con id ${id} porque tiene productos asociados` });
    }

    const deleted = categoryService.delete(id);

    if (!deleted) {
        return res.status(404).json({ message: `Categoría con id ${id} no encontrada` });
    }

    res.status(200).json({ message: `Categoría con id ${id} se borró 👍`, category: deleted });
});

module.exports = router;