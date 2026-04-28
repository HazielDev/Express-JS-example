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
router.get('/', (req, res) => {
    res.json(suppliersService.getAll());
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
 *           type: integer
 *     responses:
 *       200:
 *         description: Proveedor encontrado
 *       404:
 *         description: Proveedor no encontrado
 */
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const supplier = suppliersService.getById(id);
    if (!supplier) {
        return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
    }
    res.json(supplier);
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
router.post('/', (req, res) => {
    const { supplierName, contactName, phone, email, active, address } = req.body;
    if (!supplierName || !contactName || !email) {
        return res.status(400).json({ message: 'supplierName, contactName y email son obligatorios' });
    }
    const newSupplier = suppliersService.create({ supplierName, contactName, phone, email, active, address });
    res.status(201).json(newSupplier);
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
 *           type: integer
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
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { supplierName, contactName, phone, email, active, address } = req.body;
    if (!supplierName || !contactName || !email) {
        return res.status(400).json({ message: 'supplierName, contactName y email son obligatorios' });
    }
    const updated = suppliersService.update(id, { supplierName, contactName, phone, email, active, address });
    if (!updated) {
        return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
    }
    res.json(updated);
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
 *           type: integer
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
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const patched = suppliersService.patch(id, updates);
    if (!patched) {
        return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
    }
    res.json(patched);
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
 *           type: integer
 *     responses:
 *       200:
 *         description: Proveedor eliminado
 *       404:
 *         description: Proveedor no encontrado
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const deleted = suppliersService.delete(id);
    if (!deleted) {
        return res.status(404).json({ message: `Proveedor con id ${id} no encontrado` });
    }
    res.json({ message: `Proveedor con id ${id} eliminado exitosamente`, supplier: deleted });
});

module.exports = router;