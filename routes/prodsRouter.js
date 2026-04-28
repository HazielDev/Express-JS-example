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
router.get('/', (req, res) => {
    res.json(productsService.getAll());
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
router.get('/precio/:price', (req, res) => {
    const { price } = req.params;
    res.status(200).json(productsService.getByPrice(price));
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
 *           type: integer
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
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const product = productsService.getById(id);

    if (!product) {
        return res.status(404).json({ message: "Producto no encontrado" });
    }

    // Enriquecer con datos de categoría y marca
    const category = categoryService.getById(product.categoryId);
    const brand = brandService.getById(product.brandId);

    res.status(200).json({
        ...product,
        category: category || null,
        brand: brand || null
    });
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
router.post('/', (req, res) => {
    const { productName, Price, description, categoryId, brandId } = req.body;

    if (!productName || !Price || !description || !categoryId || !brandId) {
        return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    // Validar que la categoría y marca existan
    if (!categoryService.getById(categoryId)) {
        return res.status(400).json({ message: `Categoría con id ${categoryId} no encontrada` });
    }
    if (!brandService.getById(brandId)) {
        return res.status(400).json({ message: `Marca con id ${brandId} no encontrada` });
    }

    const newProduct = productsService.create({
        productName, Price, description, active: true, Stock: 0, categoryId, brandId
    });

    res.status(201).json({ message: "Producto creado exitosamente", product: newProduct });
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
 *           type: integer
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
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { productName, Price, description, categoryId, brandId } = req.body;

    if (!productName || !Price || !description || !categoryId || !brandId) {
        return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    const updated = productsService.update(id, { productName, Price, description, categoryId, brandId });

    if (!updated) {
        return res.status(404).json({ message: `Producto con id ${id} no encontrado` });
    }

    res.json({ message: `Producto con ID: ${id} se actualizo de manera exitosa`, product: updated });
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
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto eliminado
 *       404:
 *         description: Producto no encontrado
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const deleted = productsService.delete(id);

    if (!deleted) {
        return res.status(404).json({ message: `Producto con id ${id} no encontrado` });
    }

    res.json({ message: `Producto con ID: ${id} se borro de manera exitosa`, product: deleted });
});

module.exports = router;