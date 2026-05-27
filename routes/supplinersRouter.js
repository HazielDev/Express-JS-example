const express = require('express');
const router = express.Router();
const { suppliersService } = require('../services');

/**
 * @swagger
 * tags:
 *   name: Suppliers
 *   description: Gestión de proveedores
 */

/**
 * @swagger
 * /suppliers:
 *   get:
 *     summary: Obtener todos los proveedores
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: Lista de proveedores
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Supplier'
 */
router.get('/', async (req, res) => {
    try {
        res.json(await suppliersService.getAll());
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /suppliers/{id}:
 *   get:
 *     summary: Obtener un proveedor por ID
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Proveedor encontrado
 *       404:
 *         description: Proveedor no encontrado
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const supplier = await suppliersService.getById(id);
        if (!supplier) {
            return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
        }
        res.json(supplier);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /suppliers:
 *   post:
 *     summary: Crear un nuevo proveedor
 *     tags: [Suppliers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SupplierInput'
 *     responses:
 *       201:
 *         description: Proveedor creado
 *       400:
 *         description: Faltan datos obligatorios
 */
router.post('/', async (req, res) => {
    try {
        const { supplierName, contactName, phone, email, active, address } = req.body;
        if (!supplierName || !contactName || !email) {
            return res.status(400).json({ message: 'supplierName, contactName y email son obligatorios' });
        }
        const newSupplier = await suppliersService.create({ supplierName, contactName, phone, email, active, address });
        res.status(201).json(newSupplier);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /suppliers/{id}:
 *   put:
 *     summary: Actualizar un proveedor completo
 *     tags: [Suppliers]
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
 *             $ref: '#/components/schemas/SupplierInput'
 *     responses:
 *       200:
 *         description: Proveedor actualizado
 *       400:
 *         description: Faltan datos obligatorios
 *       404:
 *         description: Proveedor no encontrado
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { supplierName, contactName, phone, email, active, address } = req.body;
        if (!supplierName || !contactName || !email) {
            return res.status(400).json({ message: 'supplierName, contactName y email son obligatorios' });
        }
        const updated = await suppliersService.update(id, { supplierName, contactName, phone, email, active, address });
        if (!updated) {
            return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
        }
        res.json(updated);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /suppliers/{id}:
 *   patch:
 *     summary: Actualizar parcialmente un proveedor
 *     tags: [Suppliers]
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
 *               supplierName:
 *                 type: string
 *               contactName:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               active:
 *                 type: boolean
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Proveedor actualizado parcialmente
 *       404:
 *         description: Proveedor no encontrado
 */
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const patched = await suppliersService.patch(id, updates);
        if (!patched) {
            return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
        }
        res.json(patched);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /suppliers/{id}:
 *   delete:
 *     summary: Eliminar un proveedor
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Proveedor eliminado
 *       404:
 *         description: Proveedor no encontrado
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await suppliersService.delete(id);
        if (!deleted) {
            return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
        }
        res.json({ message: `Proveedor con id ${id} eliminado exitosamente`, supplier: deleted });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

module.exports = router;
