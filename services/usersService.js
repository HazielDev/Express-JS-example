const User = require('../models/User');

class UsersService {
    async create(data) {
        const user = new User(data);
        return await user.save();
    }

    async getAll() {
        return await User.find();
    }

    async getById(id) {
        return await User.findById(id);
    }

    async update(id, data) {
        return await User.findByIdAndUpdate(id, data, { new: true, overwrite: true });
    }

    async patch(id, data) {
        return await User.findByIdAndUpdate(id, { $set: data }, { new: true });
    }

    async delete(id) {
        return await User.findByIdAndDelete(id);
    }
}

module.exports = UsersService;
