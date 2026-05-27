const mongoose = require('mongoose');

const inventoryMovementSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    movementType: { type: String, enum: ['IN', 'OUT'], required: true },
    date: { type: String, default: () => new Date().toISOString().split('T')[0] },
    description: { type: String, default: '' }
});

module.exports = mongoose.model('InventoryMovement', inventoryMovementSchema);
