const InventoryMovement = require('../models/InventoryMovement');

const MOVEMENT_TYPES = ['IN', 'OUT'];

class InventoryMovementsService {
    isValidMovementType(type) {
        return MOVEMENT_TYPES.includes(type);
    }

    getMovementTypes() {
        return MOVEMENT_TYPES;
    }

    async create(data) {
        const movement = new InventoryMovement({
            date: new Date().toISOString().split('T')[0],
            description: '',
            ...data
        });
        return await movement.save();
    }

    async getAll() {
        return await InventoryMovement.find();
    }

    async getById(id) {
        return await InventoryMovement.findById(id);
    }

    async getByProductId(productId) {
        return await InventoryMovement.find({ productId });
    }

    async update(id, data) {
        return await InventoryMovement.findByIdAndUpdate(id, data, { new: true });
    }

    async patch(id, data) {
        return await InventoryMovement.findByIdAndUpdate(id, { $set: data }, { new: true });
    }

    async delete(id) {
        return await InventoryMovement.findByIdAndDelete(id);
    }
}

module.exports = InventoryMovementsService;
