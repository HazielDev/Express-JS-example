const Category = require('../models/Category');

class CategoryService {
    async create(data) {
        const category = new Category(data);
        return await category.save();
    }

    async getAll() {
        return await Category.find();
    }

    async getById(id) {
        return await Category.findById(id);
    }

    async update(id, data) {
        return await Category.findByIdAndUpdate(id, data, { new: true });
    }

    async patch(id, data) {
        return await Category.findByIdAndUpdate(id, { $set: data }, { new: true });
    }

    async delete(id) {
        return await Category.findByIdAndDelete(id);
    }
}

module.exports = CategoryService;
