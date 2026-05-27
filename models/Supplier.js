const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    supplierName: { type: String, required: true },
    contactName: { type: String, required: true },
    phone: { type: String, default: '' },
    email: { type: String, required: true },
    active: { type: Boolean, default: true },
    address: { type: String, default: '' }
});

module.exports = mongoose.model('Supplier', supplierSchema);
