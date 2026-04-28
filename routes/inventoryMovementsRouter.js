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
router.get('/', (req, res) => {
    res.json(inventoryMovementsService.getAll());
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
 *           type: integer
 *     responses:
 *       200:
 *         description: Movimientos del producto
 *       404:
 *         description: No se encontraron movimientos
 */
router.get('/product/:productId', (req, res) => {
    const { productId } = req.params;
    const movements = inventoryMovementsService.getByProductId(productId);
    if (movements.length === 0) {
        return res.status(404).json({ message: `No se encontraron movimientos para el productId ${productId}` });
    }
    res.json(movements);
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
 *           type: integer
 *     responses:
 *       200:
 *         description: Movimiento encontrado
 *       404:
 *         description: Movimiento no encontrado
 */
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const movement = inventoryMovementsService.getById(id);
    if (!movement) {
        return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
    }
    res.json(movement);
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
router.post('/', (req, res) => {
    const { productId, quantity, movementType, date, description } = req.body;
    if (!productId || !quantity || !movementType) {
        return res.status(400).json({ message: 'productId, quantity y movementType son obligatorios' });
    }
    if (!inventoryMovementsService.isValidMovementType(movementType)) {
        return res.status(400).json({ message: `movementType debe ser uno de: ${inventoryMovementsService.getMovementTypes().join(', ')}` });
    }
    // Validar que el producto exista
    if (!productsService.getById(productId)) {
        return res.status(400).json({ message: `Producto con id ${productId} no encontrado` });
    }
    const newMovement = inventoryMovementsService.create({ productId, quantity, movementType, date, description });
    res.status(201).json(newMovement);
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
 *           type: integer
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
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { productId, quantity, movementType, date, description } = req.body;
    if (!productId || !quantity || !movementType) {
        return res.status(400).json({ message: 'productId, quantity y movementType son obligatorios' });
    }
    if (!inventoryMovementsService.isValidMovementType(movementType)) {
        return res.status(400).json({ message: `movementType debe ser uno de: ${inventoryMovementsService.getMovementTypes().join(', ')}` });
    }
    const updated = inventoryMovementsService.update(id, { productId, quantity, movementType, date, description });
    if (!updated) {
        return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
    }
    res.json(updated);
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
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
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
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    if (updates.movementType && !inventoryMovementsService.isValidMovementType(updates.movementType)) {
        return res.status(400).json({ message: `movementType debe ser uno de: ${inventoryMovementsService.getMovementTypes().join(', ')}` });
    }
    const patched = inventoryMovementsService.patch(id, updates);
    if (!patched) {
        return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
    }
    res.json(patched);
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
 *           type: integer
 *     responses:
 *       200:
 *         description: Movimiento eliminado
 *       404:
 *         description: Movimiento no encontrado
 */
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const deleted = inventoryMovementsService.delete(id);
    if (!deleted) {
        return res.status(404).json({ message: `Movimiento con id ${id} no encontrado` });
    }
    res.json({ message: `Movimiento con id ${id} eliminado exitosamente`, movement: deleted });
});

module.exports = router;