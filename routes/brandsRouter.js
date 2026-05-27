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
router.get('/', async (req, res) => {
    try {
        res.json(await brandService.getAll());
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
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
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const brand = await brandService.getById(id);
        if (!brand) {
            return res.status(404).json({ message: `Marca con id ${id} no encontrada` });
        }
        res.json(brand);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
router.post('/', async (req, res) => {
    try {
        const { brandName, description } = req.body;
        if (!brandName || !description) {
            return res.status(400).json({ message: 'brandName y description son obligatorios' });
        }
        const newBrand = await brandService.create({ brandName, description });
        res.status(201).json(newBrand);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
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
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { brandName, description } = req.body;
        if (!brandName || !description) {
            return res.status(400).json({ message: 'brandName y description son obligatorios' });
        }
        const updatedBrand = await brandService.update(id, { brandName, description });
        if (!updatedBrand) {
            return res.status(404).json({ message: `Marca con id ${id} no encontrada` });
        }
        res.json(updatedBrand);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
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
 *           type: string
 *         description: ID de la marca
 *     responses:
 *       200:
 *         description: Marca eliminada
 *       400:
 *         description: La marca tiene productos asociados
 *       404:
 *         description: Marca no encontrada
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (await productsService.hasBrandProducts(id)) {
            return res.status(400).json({ message: `No se puede borrar la marca con id: ${id} porque tiene productos asociados` });
        }
        const deletedBrand = await brandService.delete(id);
        if (!deletedBrand) {
            return res.status(404).json({ message: `Marca con id ${id} no encontrada` });
        }
        res.json({ message: `Marca con id ${id} borrada con éxito.`, brand: deletedBrand });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

module.exports = router;
