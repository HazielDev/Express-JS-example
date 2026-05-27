const express = require('express');
const router = express.Router();
const { productsService, categoryService, brandService } = require('../services');

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Gestión de productos
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Lista de productos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get('/', async (req, res) => {
    try {
        res.json(await productsService.getAll());
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /products/precio/{price}:
 *   get:
 *     summary: Obtener productos por precio
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: price
 *         required: true
 *         schema:
 *           type: integer
 *         description: Precio a filtrar
 *     responses:
 *       200:
 *         description: Productos con ese precio
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get('/precio/:price', async (req, res) => {
    try {
        const { price } = req.params;
        res.status(200).json(await productsService.getByPrice(price));
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Obtener un producto por ID (incluye categoría y marca)
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Product'
 *                 - type: object
 *                   properties:
 *                     category:
 *                       $ref: '#/components/schemas/Category'
 *                     brand:
 *                       $ref: '#/components/schemas/Brand'
 *       404:
 *         description: Producto no encontrado
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productsService.getById(id);
        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }
        const [category, brand] = await Promise.all([
            categoryService.getById(product.categoryId),
            brandService.getById(product.brandId)
        ]);
        res.status(200).json({
            ...product.toObject(),
            category: category || null,
            brand: brand || null
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *       400:
 *         description: Faltan datos obligatorios o categoría/marca no encontrada
 */
router.post('/', async (req, res) => {
    try {
        const { productName, Price, description, categoryId, brandId } = req.body;
        if (!productName || !Price || !description || !categoryId || !brandId) {
            return res.status(400).json({ message: "Faltan datos obligatorios" });
        }
        if (!await categoryService.getById(categoryId)) {
            return res.status(400).json({ message: `Categoría con id ${categoryId} no encontrada` });
        }
        if (!await brandService.getById(brandId)) {
            return res.status(400).json({ message: `Marca con id ${brandId} no encontrada` });
        }
        const newProduct = await productsService.create({
            productName, Price, description, active: true, Stock: 0, categoryId, brandId
        });
        res.status(201).json({ message: "Producto creado exitosamente", product: newProduct });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Actualizar un producto completo
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Producto actualizado
 *       400:
 *         description: Faltan datos obligatorios
 *       404:
 *         description: Producto no encontrado
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { productName, Price, description, categoryId, brandId } = req.body;
        if (!productName || !Price || !description || !categoryId || !brandId) {
            return res.status(400).json({ message: "Faltan datos obligatorios" });
        }
        const updated = await productsService.update(id, { productName, Price, description, categoryId, brandId });
        if (!updated) {
            return res.status(404).json({ message: `Producto con id ${id} no encontrado` });
        }
        res.json({ message: `Producto con ID: ${id} se actualizo de manera exitosa`, product: updated });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Eliminar un producto
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto eliminado
 *       404:
 *         description: Producto no encontrado
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await productsService.delete(id);
        if (!deleted) {
            return res.status(404).json({ message: `Producto con id ${id} no encontrado` });
        }
        res.json({ message: `Producto con ID: ${id} se borro de manera exitosa`, product: deleted });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

module.exports = router;
