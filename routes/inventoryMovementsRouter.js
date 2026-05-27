const express = require('express');
const router = express.Router();
const { inventoryMovementsService, productsService } = require('../services');

/**
 * @swagger
 * tags:
 *   name: Inventory
 *   description: Gestión de movimientos de inventario
 */

/**
 * @swagger
 * /inventory:
 *   get:
 *     summary: Obtener todos los movimientos de inventario
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: Lista de movimientos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/InventoryMovement'
 */
router.get('/', async (req, res) => {
    try {
        res.json(await inventoryMovementsService.getAll());
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /inventory/product/{productId}:
 *   get:
 *     summary: Obtener movimientos por productId
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Movimientos del producto
 *       404:
 *         description: No se encontraron movimientos
 */
router.get('/product/:productId', async (req, res) => {
    try {
        const { productId } = req.params;
        const movements = await inventoryMovementsService.getByProductId(productId);
        if (movements.length === 0) {
            return res.status(404).json({ message: `No se encontraron movimientos para el productId ${productId}` });
        }
        res.json(movements);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /inventory/{id}:
 *   get:
 *     summary: Obtener un movimiento por ID
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Movimiento encontrado
 *       404:
 *         description: Movimiento no encontrado
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const movement = await inventoryMovementsService.getById(id);
        if (!movement) {
            return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
        }
        res.json(movement);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /inventory:
 *   post:
 *     summary: Crear un nuevo movimiento de inventario
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InventoryMovementInput'
 *     responses:
 *       201:
 *         description: Movimiento creado
 *       400:
 *         description: Datos inválidos
 */
router.post('/', async (req, res) => {
    try {
        const { productId, quantity, movementType, date, description } = req.body;
        if (!productId || !quantity || !movementType) {
            return res.status(400).json({ message: 'productId, quantity y movementType son obligatorios' });
        }
        if (!inventoryMovementsService.isValidMovementType(movementType)) {
            return res.status(400).json({ message: `movementType debe ser uno de: ${inventoryMovementsService.getMovementTypes().join(', ')}` });
        }
        if (!await productsService.getById(productId)) {
            return res.status(400).json({ message: `Producto con id ${productId} no encontrado` });
        }
        const newMovement = await inventoryMovementsService.create({ productId, quantity, movementType, date, description });
        res.status(201).json(newMovement);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /inventory/{id}:
 *   put:
 *     summary: Actualizar un movimiento completo
 *     tags: [Inventory]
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
 *             $ref: '#/components/schemas/InventoryMovementInput'
 *     responses:
 *       200:
 *         description: Movimiento actualizado
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Movimiento no encontrado
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { productId, quantity, movementType, date, description } = req.body;
        if (!productId || !quantity || !movementType) {
            return res.status(400).json({ message: 'productId, quantity y movementType son obligatorios' });
        }
        if (!inventoryMovementsService.isValidMovementType(movementType)) {
            return res.status(400).json({ message: `movementType debe ser uno de: ${inventoryMovementsService.getMovementTypes().join(', ')}` });
        }
        const updated = await inventoryMovementsService.update(id, { productId, quantity, movementType, date, description });
        if (!updated) {
            return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
        }
        res.json(updated);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /inventory/{id}:
 *   patch:
 *     summary: Actualizar parcialmente un movimiento
 *     tags: [Inventory]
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
 *               productId:
 *                 type: string
 *               quantity:
 *                 type: integer
 *               movementType:
 *                 type: string
 *                 enum: [IN, OUT]
 *               date:
 *                 type: string
 *                 format: date
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Movimiento actualizado parcialmente
 *       400:
 *         description: movementType inválido
 *       404:
 *         description: Movimiento no encontrado
 */
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        if (updates.movementType && !inventoryMovementsService.isValidMovementType(updates.movementType)) {
            return res.status(400).json({ message: `movementType debe ser uno de: ${inventoryMovementsService.getMovementTypes().join(', ')}` });
        }
        const patched = await inventoryMovementsService.patch(id, updates);
        if (!patched) {
            return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
        }
        res.json(patched);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

/**
 * @swagger
 * /inventory/{id}:
 *   delete:
 *     summary: Eliminar un movimiento de inventario
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Movimiento eliminado
 *       404:
 *         description: Movimiento no encontrado
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await inventoryMovementsService.delete(id);
        if (!deleted) {
            return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
        }
        res.json({ message: `Movimiento con id ${id} eliminado exitosamente`, movement: deleted });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

module.exports = router;
