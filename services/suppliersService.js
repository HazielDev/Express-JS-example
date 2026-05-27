const Supplier = require('../models/Supplier');

class SuppliersService {
    async create(data) {
        const supplier = new Supplier({
            phone: '',
            active: true,
            address: '',
            ...data
        });
        return await supplier.save();
    }

    async getAll() {
        return await Supplier.find();
    }

    async getById(id) {
        return await Supplier.findById(id);
    }

    async update(id, data) {
        return await Supplier.findByIdAndUpdate(id, data, { new: true });
    }

    async patch(id, data) {
        return await Supplier.findByIdAndUpdate(id, { $set: data }, { new: true });
    }

    async delete(id) {
        return await Supplier.findByIdAndDelete(id);
    }
}

module.exports = SuppliersService;
