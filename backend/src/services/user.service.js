// Mongoose service wrapper around src/models/user.model.js (Mongoose model)
const User = require('../models/user.model');

const UserService = {
  async createUser({ name, email, password, role = 'user' }) {
    const user = new User({ name, email, password, role });
    await user.save();
    // return sanitized object
    return { id: user._id, email: user.email, role: user.role };
  },

  async findByEmail(email) {
    return await User.findOne({ email }).lean();
  },

  async findById(id) {
    return await User.findById(id).lean();
  }
};

module.exports = UserService;
