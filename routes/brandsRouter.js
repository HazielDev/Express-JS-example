const express = require("express");
const router = express.Router();
const { brandService, productsService } = require('../services');

/**
 * @swagger
 * tags:
 *   name: Brands
 *   description: Gestión de marcas
 */

/**
 * @swagger
 * /brands:
 *   get:
 *     summary: Obtener todas las marcas
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Lista de marcas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Brand'
 */
router.get('/', (req, res) => {
    res.json(brandService.getAll());
});

/**
 * @swagger
 * /brands/{id}:
 *   get:
 *     summary: Obtener una marca por ID
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la marca
 *     responses:
 *       200:
 *         description: Marca encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Brand'
 *       404:
 *         description: Marca no encontrada
 */
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const brand = brandService.getById(id);

    if (!brand) {
        return res.status(404).json({ message: `Marca con id ${id} no encontrada` });
    }

    res.json(brand);
});

/**
 * @swagger
 * /brands:
 *   post:
 *     summary: Crear una nueva marca
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BrandInput'
 *     responses:
 *       201:
 *         description: Marca creada
 *       400:
 *         description: Faltan datos obligatorios
 */
router.post('/', (req, res) => {
    const { brandName, description } = req.body;

    if (!brandName || !description) {
        return res.status(400).json({ message: 'brandName y description son obligatorios' });
    }

    const newBrand = brandService.create({ brandName, description });
    res.status(201).json(newBrand);
});

/**
 * @swagger
 * /brands/{id}:
 *   put:
 *     summary: Actualizar una marca completa
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la marca
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BrandInput'
 *     responses:
 *       200:
 *         description: Marca actualizada
 *       400:
 *         description: Faltan datos obligatorios
 *       404:
 *         description: Marca no encontrada
 */
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { brandName, description } = req.body;

    if (!brandName || !description) {
        return res.status(400).json({ message: 'brandName y description son obligatorios' });
    }

    const updatedBrand = brandService.update(id, { brandName, description });

    if (!updatedBrand) {
        return res.status(404).json({ message: `Marca con id ${id} no encontrada` });
    }

    res.json(updatedBrand);
});

/**
 * @swagger
 * /brands/{id}:
 *   delete:
 *     summary: Eliminar una marca
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la marca
 *     responses:
 *       200:
 *         description: Marca eliminada
 *       400:
 *         description: La marca tiene productos asociados
 *       404:
 *         description: Marca no encontrada
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    // Verificar si hay productos asociados a esta marca
    if (productsService.hasBrandProducts(id)) {
        return res.status(400).json({ message: `No se puede borrar la marca con id: ${id} porque tiene productos asociados` });
    }

    const deletedBrand = brandService.delete(id);

    if (!deletedBrand) {
        return res.status(404).json({ message: `Marca con id ${id} no encontrada` });
    }

    res.json({ message: `Marca con id ${id} borrada con éxito.`, brand: deletedBrand });
});

module.exports = router;