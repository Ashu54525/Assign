const Task = require('../models/task.model');


exports.list = async (req, res, next) => {
const items = await Task.findAll({ ownerId: req.user.id });
res.json(items);
};
exports.create = async (req, res, next) => {
const { title, description } = req.body;
const created = await Task.create({ title, description, ownerId: req.user.id });
res.status(201).json(created);
};
// ... get, update, delete with ownership checks or admin bypass