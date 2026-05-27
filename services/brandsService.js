const Brand = require('../models/Brand');

class BrandService {
    async create(data) {
        const brand = new Brand(data);
        return await brand.save();
    }

    async getAll() {
        return await Brand.find();
    }

    async getById(id) {
        return await Brand.findById(id);
    }

    async update(id, data) {
        return await Brand.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
        return await Brand.findByIdAndDelete(id);
    }
}

module.exports = BrandService;
