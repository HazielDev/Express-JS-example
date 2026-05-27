const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    image: { type: String, default: '' },
    productName: { type: String, required: true },
    Price: { type: Number, required: true },
    description: { type: String, required: true },
    active: { type: Boolean, default: true },
    Stock: { type: Number, default: 0 },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brandId: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', required: true }
});

module.exports = mongoose.model('Product', productSchema);
