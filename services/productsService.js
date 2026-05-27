const Product = require('../models/Product');

class ProductsService {
    async create(data) {
        const product = new Product(data);
        return await product.save();
    }

    async getAll() {
        return await Product.find();
    }

    async getById(id) {
        return await Product.findById(id);
    }

    async getByPrice(price) {
        return await Product.find({ Price: Number(price) });
    }

    async getByCategory(categoryId) {
        return await Product.find({ categoryId });
    }

    async getByBrand(brandId) {
        return await Product.find({ brandId });
    }

    async hasCategoryProducts(categoryId) {
        const count = await Product.countDocuments({ categoryId });
        return count > 0;
    }

    async hasBrandProducts(brandId) {
        const count = await Product.countDocuments({ brandId });
        return count > 0;
    }

    async update(id, data) {
        return await Product.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
        return await Product.findByIdAndDelete(id);
    }
}

module.exports = ProductsService;
